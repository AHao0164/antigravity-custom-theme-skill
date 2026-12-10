#!/usr/bin/env node
'use strict';

/**
 * Antigravity Custom Theme — Zero-TCP-Port Pipe Launcher (Windows / macOS / Linux)
 * Launches Antigravity with `--remote-debugging-pipe` over inherited anonymous OS pipes
 * (FD 3 / FD 4). Opens ZERO TCP ports, creates ZERO DevToolsActivePort files, performs
 * ZERO background polling, and exits cleanly as soon as Antigravity closes.
 */

const fs = require('fs');
const http = require('http');
const https = require('https');
const os = require('os');
const path = require('path');
const { spawn } = require('child_process');

const ROOT_DIR = path.resolve(__dirname, '..');
const PIPE_PID_FILE = path.join(ROOT_DIR, 'pipe_launcher.pid');
const LEGACY_PID_FILE = path.join(ROOT_DIR, 'daemon.pid');
const CONFIG_FILE = process.env.AGY_CONFIG_PATH || path.join(ROOT_DIR, 'theme_config.json');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PAYLOAD_PATH = path.join(DIST_DIR, 'theme_payload.js');
const USER_ASSETS_DIR = path.join(ROOT_DIR, 'user_assets');
const LOG_FILE = path.join(ROOT_DIR, 'pipe_launcher.log');
const DEFAULT_CONFIG = {};

const ASSET_REF_PREFIX = 'user-asset://';
const SAFE_ASSET_RE = /^[a-zA-Z0-9_-]{1,80}\.(webp|png|jpg|jpeg|gif|svg|avif)$/i;
const EXT_TO_MIME = {
    webp: 'image/webp',
    png: 'image/png',
    jpg: 'image/jpeg',
    jpeg: 'image/jpeg',
    gif: 'image/gif',
    svg: 'image/svg+xml',
    avif: 'image/avif',
};

function log(msg) {
    const line = `[${new Date().toISOString()}] ${msg}\n`;
    try {
        if (fs.existsSync(LOG_FILE) && fs.statSync(LOG_FILE).size > 512 * 1024) {
            fs.writeFileSync(LOG_FILE, '');
        }
        fs.appendFileSync(LOG_FILE, line);
    } catch (_) {}
    if (process.stdout.isTTY || process.env.AGY_DAEMON_STDOUT === '1') {
        process.stdout.write(line);
    }
}

function isPidAlive(pid) {
    if (!Number.isFinite(pid) || pid <= 0) return false;
    try {
        process.kill(pid, 0);
        return true;
    } catch (_) {
        return false;
    }
}

function resolveAntigravityExe() {
    if (process.env.AGY_EXE_PATH && fs.existsSync(process.env.AGY_EXE_PATH)) {
        return process.env.AGY_EXE_PATH;
    }
    const home = os.homedir();
    const candidates = [];
    if (process.platform === 'win32') {
        const localAppData = process.env.LOCALAPPDATA || path.join(home, 'AppData', 'Local');
        const progFiles = process.env.ProgramFiles || 'C:\\Program Files';
        candidates.push(
            path.join(localAppData, 'Programs', 'antigravity', 'Antigravity.exe'),
            path.join(localAppData, 'Programs', 'Antigravity', 'Antigravity.exe'),
            path.join(progFiles, 'Antigravity', 'Antigravity.exe'),
            path.join(progFiles, 'antigravity', 'Antigravity.exe')
        );
    } else if (process.platform === 'darwin') {
        candidates.push('/Applications/Antigravity.app/Contents/MacOS/Antigravity');
    } else {
        candidates.push('/usr/bin/antigravity', '/usr/local/bin/antigravity', '/opt/Antigravity/antigravity');
    }
    return candidates.find((p) => fs.existsSync(p)) || null;
}

function stopLegacyTcpDaemon() {
    try {
        if (!fs.existsSync(LEGACY_PID_FILE)) return;
        const oldPid = parseInt(fs.readFileSync(LEGACY_PID_FILE, 'utf8').trim(), 10);
        if (oldPid && oldPid !== process.pid && isPidAlive(oldPid)) {
            process.kill(oldPid, 'SIGTERM');
            log(`Stopped legacy TCP daemon (PID ${oldPid}).`);
        }
        fs.unlinkSync(LEGACY_PID_FILE);
    } catch (_) {}
}

function parseAssetRef(ref) {
    if (typeof ref !== 'string' || !ref.startsWith(ASSET_REF_PREFIX)) return null;
    const fileName = ref.slice(ASSET_REF_PREFIX.length);
    if (!SAFE_ASSET_RE.test(fileName)) return null;
    return fileName;
}

function saveUserAssetFile(ref, dataUrl) {
    const fileName = parseAssetRef(ref);
    if (!fileName || typeof dataUrl !== 'string') return false;
    try {
        if (!fs.existsSync(USER_ASSETS_DIR)) {
            fs.mkdirSync(USER_ASSETS_DIR, { recursive: true });
        }
        const outPath = path.join(USER_ASSETS_DIR, fileName);
        if (dataUrl.startsWith('data:image/svg+xml,')) {
            const rawSvg = decodeURIComponent(dataUrl.slice('data:image/svg+xml,'.length));
            fs.writeFileSync(outPath, rawSvg, 'utf8');
            return true;
        }
        const marker = ';base64,';
        const idx = dataUrl.indexOf(marker);
        if (idx === -1) return false;
        const buf = Buffer.from(dataUrl.slice(idx + marker.length), 'base64');
        fs.writeFileSync(outPath, buf);
        return true;
    } catch (err) {
        log(`Failed saving user asset ${fileName}: ${err.message}`);
        return false;
    }
}

function readUserAssetDataUrl(ref) {
    const fileName = parseAssetRef(ref);
    if (!fileName) return null;
    const fullPath = path.join(USER_ASSETS_DIR, fileName);
    if (!fs.existsSync(fullPath)) return null;
    try {
        const ext = path.extname(fileName).slice(1).toLowerCase();
        const mime = EXT_TO_MIME[ext] || 'image/webp';
        const buf = fs.readFileSync(fullPath);
        return `data:${mime};base64,${buf.toString('base64')}`;
    } catch (err) {
        log(`Failed reading user asset ${fileName}: ${err.message}`);
        return null;
    }
}

function collectActiveAssetRefs(cfg) {
    const refs = new Set();
    const add = (v) => {
        if (parseAssetRef(v)) refs.add(v);
    };
    if (!cfg || typeof cfg !== 'object') return refs;
    add(cfg.customWp);
    add(cfg.userAvatar);
    add(cfg.agentAvatar);
    if (cfg.customBubble && typeof cfg.customBubble === 'object') {
        add(cfg.customBubble.sticker);
    }
    if (cfg.petConfig && typeof cfg.petConfig === 'object') {
        add(cfg.petConfig.customImage);
    }
    if (cfg.roofPetConfig && typeof cfg.roofPetConfig === 'object') {
        add(cfg.roofPetConfig.customImage);
    }
    if (cfg.customPresets && typeof cfg.customPresets === 'object') {
        const activePreset = cfg.customPresets[cfg.themeName];
        if (activePreset && typeof activePreset === 'object') {
            add(activePreset.wallpaper);
            add(activePreset.userAvatar);
            add(activePreset.agentAvatar);
            add(activePreset.sticker);
            if (activePreset.customBubble) add(activePreset.customBubble.sticker);
        }
    }
    return refs;
}

function pruneUnusedUserAssets(cfg) {
    try {
        if (!fs.existsSync(USER_ASSETS_DIR)) return;
        const serialized = JSON.stringify(cfg || {});
        const now = Date.now();
        for (const f of fs.readdirSync(USER_ASSETS_DIR)) {
            if (!SAFE_ASSET_RE.test(f)) continue;
            const ref = ASSET_REF_PREFIX + f;
            if (serialized.includes(ref)) continue;
            const fullPath = path.join(USER_ASSETS_DIR, f);
            const stat = fs.statSync(fullPath);
            if (now - stat.mtimeMs > 60 * 1000) {
                fs.unlinkSync(fullPath);
            }
        }
    } catch (_) {}
}

function readConfig() {
    try {
        if (fs.existsSync(CONFIG_FILE)) {
            const parsed = JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8'));
            if (parsed && typeof parsed === 'object') {
                return { ...DEFAULT_CONFIG, ...parsed };
            }
        }
    } catch (err) {
        log(`Failed reading theme_config.json: ${err.message}`);
    }
    return { ...DEFAULT_CONFIG };
}

function saveConfig(next) {
    try {
        const merged = { ...readConfig(), ...next };
        fs.writeFileSync(CONFIG_FILE, JSON.stringify(merged, null, 2), 'utf8');
        pruneUnusedUserAssets(merged);
        return merged;
    } catch (err) {
        log(`Failed saving theme_config.json: ${err.message}`);
        return null;
    }
}

function isSafeRemoteImageHost(hostname) {
    const h = String(hostname || '').toLowerCase().replace(/^\[|\]$/g, '');
    if (!h || h === 'localhost' || h === '::1' || h === '0.0.0.0' || h.endsWith('.local')) return false;
    if (/^(127\.|10\.|192\.168\.|169\.254\.|0\.)/.test(h)) return false;
    if (/^172\.(1[6-9]|2\d|3[01])\./.test(h)) return false;
    if (/^(fc|fd|fe80)/i.test(h)) return false;
    return true;
}

function sniffImageMime(buf, headerMime) {
    const clean = String(headerMime || '').split(';')[0].trim().toLowerCase();
    if (buf.length >= 8 && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return 'image/png';
    if (buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'image/jpeg';
    if (buf.length >= 6 && buf.slice(0, 6).toString('ascii').startsWith('GIF8')) return 'image/gif';
    if (buf.length >= 12 && buf.slice(0, 4).toString('ascii') === 'RIFF' && buf.slice(8, 12).toString('ascii') === 'WEBP') return 'image/webp';
    const head = buf.slice(0, 256).toString('utf8').trim();
    if (head.startsWith('<svg') || (head.startsWith('<?xml') && head.includes('<svg'))) return 'image/svg+xml';
    if (clean.startsWith('image/')) return clean;
    return '';
}

function buildImageHeaderProfiles(parsed) {
    const chromeUa = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
    return [
        {
            'User-Agent': chromeUa,
            Accept: 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
            'Accept-Language': 'en-US,en;q=0.9,vi;q=0.8',
            Referer: `${parsed.origin}/`,
            'Sec-Fetch-Dest': 'image',
            'Sec-Fetch-Mode': 'no-cors',
            'Sec-Fetch-Site': 'same-origin',
        },
        {
            'User-Agent': chromeUa,
            Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
            'Accept-Language': 'en-US,en;q=0.9',
            'Sec-Fetch-Dest': 'document',
            'Sec-Fetch-Mode': 'navigate',
            'Sec-Fetch-Site': 'none',
        },
        {
            'User-Agent': 'AntigravityCustomTheme/1.0 (https://github.com/giakiet22102006/antigravity-custom-theme-skill)',
            Accept: 'image/avif,image/webp,image/png,image/jpeg,image/gif,*/*;q=0.8',
        },
    ];
}

function fetchRemoteImageDataUrl(rawUrl, redirectsLeft = 4, profileIdx = 0) {
    return new Promise((resolve) => {
        let parsed;
        try {
            parsed = new URL(String(rawUrl || '').trim());
        } catch (_) {
            resolve({ ok: false, error: 'URL không hợp lệ.' });
            return;
        }
        if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
            resolve({ ok: false, error: 'Chỉ hỗ trợ link http:// hoặc https://.' });
            return;
        }
        if (!isSafeRemoteImageHost(parsed.hostname)) {
            resolve({ ok: false, error: 'Không hỗ trợ tải ảnh từ địa chỉ nội bộ.' });
            return;
        }
        const profiles = buildImageHeaderProfiles(parsed);
        const headers = profiles[Math.min(profileIdx, profiles.length - 1)];
        const lib = parsed.protocol === 'https:' ? https : http;
        const req = lib.get(
            parsed.href,
            {
                timeout: 12000,
                headers,
            },
            (res) => {
                const code = res.statusCode || 0;
                if (code >= 300 && code < 400 && res.headers.location && redirectsLeft > 0) {
                    res.resume();
                    let nextUrl = res.headers.location;
                    try {
                        nextUrl = new URL(nextUrl, parsed.href).href;
                    } catch (_) {}
                    fetchRemoteImageDataUrl(nextUrl, redirectsLeft - 1, profileIdx).then(resolve);
                    return;
                }
                if ((code === 403 || code === 406) && profileIdx + 1 < profiles.length) {
                    res.resume();
                    fetchRemoteImageDataUrl(rawUrl, redirectsLeft, profileIdx + 1).then(resolve);
                    return;
                }
                if (code < 200 || code >= 300) {
                    res.resume();
                    resolve({
                        ok: false,
                        statusCode: code,
                        error: code === 403
                            ? 'Trang ảnh chặn tải trực tiếp (HTTP 403) — hãy lưu ảnh về máy rồi bấm Upload.'
                            : `Server trả về mã HTTP ${code}.`,
                    });
                    return;
                }
                const chunks = [];
                let total = 0;
                const maxBytes = 8 * 1024 * 1024;
                res.on('data', (chunk) => {
                    total += chunk.length;
                    if (total > maxBytes) {
                        req.destroy();
                        resolve({ ok: false, error: 'Ảnh vượt quá giới hạn 8 MB.' });
                        return;
                    }
                    chunks.push(chunk);
                });
                res.on('end', () => {
                    if (total > maxBytes) return;
                    const buf = Buffer.concat(chunks);
                    const mime = sniffImageMime(buf, res.headers['content-type']);
                    if (!mime) {
                        if (profileIdx + 1 < profiles.length) {
                            fetchRemoteImageDataUrl(rawUrl, redirectsLeft, profileIdx + 1).then(resolve);
                            return;
                        }
                        resolve({ ok: false, error: 'Link không phải file ảnh hợp lệ.' });
                        return;
                    }
                    const dataUrl = `data:${mime};base64,${buf.toString('base64')}`;
                    resolve({ ok: true, dataUrl, mime, byteLength: buf.length });
                });
            }
        );
        req.on('timeout', () => {
            req.destroy();
            resolve({ ok: false, error: 'Quá thời gian tải ảnh (12s).' });
        });
        req.on('error', (err) => {
            resolve({ ok: false, error: err && err.message ? err.message : 'Lỗi mạng khi tải ảnh.' });
        });
    });
}

async function runAiRemoveBg(opts) {
    let dataUrl = String((opts && opts.dataUrl) || '');
    const rawUrl = String((opts && opts.url) || '').trim();
    if (!dataUrl && rawUrl) {
        const fetched = await fetchRemoteImageDataUrl(rawUrl);
        if (!fetched.ok || !fetched.dataUrl) {
            return { ok: false, error: fetched.error || 'Không tải được ảnh từ link.' };
        }
        dataUrl = fetched.dataUrl;
    }
    if (!dataUrl || !dataUrl.startsWith('data:image/')) {
        return { ok: false, error: 'Thiếu dữ liệu ảnh để tách chủ thể.' };
    }
    const scriptPath = path.join(ROOT_DIR, 'scripts', 'remove_bg.py');
    if (!fs.existsSync(scriptPath)) {
        return { ok: false, fallback: true, dataUrl, error: 'Không tìm thấy scripts/remove_bg.py.' };
    }
    const pyBin = process.platform === 'win32' ? 'python' : 'python3';
    return new Promise((resolve) => {
        let settled = false;
        const done = (val) => {
            if (settled) return;
            settled = true;
            resolve(val);
        };
        const child = spawn(pyBin, [scriptPath], {
            cwd: ROOT_DIR,
            stdio: ['pipe', 'pipe', 'pipe'],
            windowsHide: true,
        });
        let stdout = '';
        let stderr = '';
        const timer = setTimeout(() => {
            try { child.kill(); } catch (_) {}
            done({ ok: false, fallback: true, dataUrl, error: 'Quá thời gian tách chủ thể AI (45s).' });
        }, 45000);
        child.stdout.on('data', (c) => { stdout += c.toString('utf8'); });
        child.stderr.on('data', (c) => { stderr += c.toString('utf8'); });
        child.on('error', (err) => {
            clearTimeout(timer);
            done({ ok: false, fallback: true, dataUrl, error: err && err.message ? err.message : 'Không chạy được Python.' });
        });
        child.on('close', () => {
            clearTimeout(timer);
            try {
                const parsed = JSON.parse(stdout.trim() || '{}');
                if (parsed && parsed.ok && parsed.dataUrl) {
                    done(parsed);
                } else {
                    done({ ok: false, fallback: true, dataUrl, error: (parsed && parsed.error) || stderr.trim() || 'Tách chủ thể thất bại.' });
                }
            } catch (_) {
                done({ ok: false, fallback: true, dataUrl, error: stderr.trim() || 'Lỗi đọc kết quả tách chủ thể.' });
            }
        });
        try {
            child.stdin.end(JSON.stringify({
                dataUrl,
                maxDim: Number(opts && opts.maxDim) || 512,
                preferPng: Boolean(opts && opts.preferPng),
                force: opts && opts.force !== undefined ? Boolean(opts.force) : true,
                pad: opts && opts.pad !== undefined ? Number(opts.pad) : 2,
            }));
        } catch (err) {
            clearTimeout(timer);
            done({ ok: false, fallback: true, dataUrl, error: err && err.message ? err.message : 'Lỗi gửi ảnh cho AI.' });
        }
    });
}

function buildInjectedSource() {
    if (!fs.existsSync(PAYLOAD_PATH)) {
        log(`Payload missing: ${PAYLOAD_PATH}`);
        return null;
    }
    const cfg = readConfig();
    const activeAssets = {};
    for (const ref of collectActiveAssetRefs(cfg)) {
        const dataUrl = readUserAssetDataUrl(ref);
        if (dataUrl) activeAssets[ref] = dataUrl;
    }
    const payloadCode = fs.readFileSync(PAYLOAD_PATH, 'utf8');
    return (
        `window.__AGY_DAEMON_CAPS__ = { userAssets: true, fetchImage: true, aiRemoveBg: true, transport: 'pipe' };\n` +
        `window.__AGY_USER_ASSET_DATA__ = Object.assign(window.__AGY_USER_ASSET_DATA__ || {}, ${JSON.stringify(activeAssets)});\n` +
        `window.__AGY_INITIAL_CONFIG__ = ${JSON.stringify(cfg)};\n` +
        payloadCode
    );
}

function isTargetThemeable(info) {
    if (!info || info.type !== 'page') return false;
    const url = String(info.url || '');
    if (!url || url.startsWith('devtools://') || url.startsWith('chrome-extension://') || url.startsWith('data:')) {
        return false;
    }
    return url.includes('127.0.0.1') || url.includes('workbench') || url.includes('launchpad');
}

function main() {
    const agyExe = resolveAntigravityExe();
    if (!agyExe) {
        log('Could not locate Antigravity executable.');
        process.exit(1);
    }

    const userArgs = process.argv.slice(2).filter((a) => !a.startsWith('--remote-debugging-port'));
    const isIsolatedTest = process.env.AGY_ISOLATED_TEST === '1';

    // If pipe launcher is already active (normal mode), just forward args to Antigravity to focus existing window
    if (!isIsolatedTest && fs.existsSync(PIPE_PID_FILE)) {
        const existingPid = parseInt(fs.readFileSync(PIPE_PID_FILE, 'utf8').trim(), 10);
        if (existingPid && existingPid !== process.pid && isPidAlive(existingPid)) {
            log(`Pipe launcher already active (PID ${existingPid}); forwarding launch to focus Antigravity.`);
            const focusChild = spawn(agyExe, userArgs, { detached: true, stdio: 'ignore' });
            focusChild.unref();
            process.exit(0);
        }
    }

    if (!isIsolatedTest) {
        stopLegacyTcpDaemon();
        fs.writeFileSync(PIPE_PID_FILE, String(process.pid), 'utf8');
    }

    const removePidLock = () => {
        if (isIsolatedTest) return;
        try {
            if (fs.existsSync(PIPE_PID_FILE)) {
                const pid = parseInt(fs.readFileSync(PIPE_PID_FILE, 'utf8').trim(), 10);
                if (pid === process.pid) fs.unlinkSync(PIPE_PID_FILE);
            }
        } catch (_) {}
    };

    const launchArgs = ['--remote-debugging-pipe', ...userArgs];
    log(`Launching ${agyExe} with --remote-debugging-pipe (zero TCP ports)...`);
    const child = spawn(agyExe, launchArgs, {
        stdio: ['ignore', 'ignore', 'ignore', 'pipe', 'pipe'],
        windowsHide: Boolean(isIsolatedTest),
    });

    const pipeWrite = child.stdio[3];
    const pipeRead = child.stdio[4];
    let nextId = 1;
    const pending = new Map();
    const attachedTargets = new Map(); // targetId -> { sessionId, preloadScriptId, url }
    const sessionToTarget = new Map(); // sessionId -> targetId
    const attachingTargets = new Set();
    let readBuf = Buffer.alloc(0);
    let reloadTimer = null;
    let watcher = null;

    function sendCdp(method, params = {}, sessionId) {
        return new Promise((resolve, reject) => {
            if (!pipeWrite || pipeWrite.destroyed || !pipeWrite.writable) {
                reject(new Error('CDP pipe not writable'));
                return;
            }
            const id = nextId++;
            const msg = { id, method, params };
            if (sessionId) msg.sessionId = sessionId;
            pending.set(id, { resolve, reject });
            try {
                pipeWrite.write(JSON.stringify(msg) + '\0');
            } catch (err) {
                pending.delete(id);
                reject(err);
            }
        });
    }

    async function syncPreloadScript(state, src) {
        try {
            if (state.preloadScriptId) {
                await sendCdp(
                    'Page.removeScriptToEvaluateOnNewDocument',
                    { identifier: state.preloadScriptId },
                    state.sessionId
                ).catch(() => {});
                state.preloadScriptId = null;
            }
            const res = await sendCdp('Page.addScriptToEvaluateOnNewDocument', { source: src }, state.sessionId);
            if (res && res.identifier) state.preloadScriptId = res.identifier;
        } catch (_) {}
    }

    async function reinjectState(state) {
        const src = buildInjectedSource();
        if (!src) return;
        await syncPreloadScript(state, src);
        try {
            await sendCdp('Runtime.evaluate', { expression: src, awaitPromise: false }, state.sessionId);
        } catch (_) {}
    }

    async function attachTarget(info) {
        const targetId = info.targetId;
        if (!targetId || attachedTargets.has(targetId) || attachingTargets.has(targetId)) return;
        attachingTargets.add(targetId);
        try {
            const res = await sendCdp('Target.attachToTarget', { targetId, flatten: true });
            const sessionId = res && res.sessionId;
            if (!sessionId) return;
            const state = { targetId, sessionId, preloadScriptId: null, url: info.url || '' };
            attachedTargets.set(targetId, state);
            sessionToTarget.set(sessionId, targetId);

            await sendCdp('Page.enable', {}, sessionId);
            await sendCdp('Runtime.enable', {}, sessionId);
            await sendCdp('Runtime.addBinding', { name: 'agySaveThemeConfig' }, sessionId).catch(() => {});
            await sendCdp('Runtime.addBinding', { name: 'agySaveUserAsset' }, sessionId).catch(() => {});
            await sendCdp('Runtime.addBinding', { name: 'agyLoadUserAssets' }, sessionId).catch(() => {});
            await sendCdp('Runtime.addBinding', { name: 'agyFetchImageUrl' }, sessionId).catch(() => {});
            await sendCdp('Runtime.addBinding', { name: 'agyRemoveBg' }, sessionId).catch(() => {});

            await reinjectState(state);
            const safeUrl = String(info.url || '').split('#')[0].split('?')[0];
            log(`Attached pipe target ${targetId} (${safeUrl})`);
        } catch (err) {
            log(`Pipe attach error for ${targetId}: ${err.message}`);
        } finally {
            attachingTargets.delete(targetId);
        }
    }

    async function handleCdpMessage(msg) {
        if (msg.id && pending.has(msg.id)) {
            const p = pending.get(msg.id);
            pending.delete(msg.id);
            if (msg.error) p.reject(new Error(msg.error.message || 'CDP error'));
            else p.resolve(msg.result);
            return;
        }

        if (msg.method === 'Target.targetCreated' || msg.method === 'Target.targetInfoChanged') {
            const info = msg.params && msg.params.targetInfo;
            if (isTargetThemeable(info)) {
                attachTarget(info);
            }
            return;
        }

        if (msg.method === 'Target.targetDestroyed') {
            const targetId = msg.params && msg.params.targetId;
            const st = attachedTargets.get(targetId);
            if (st) {
                sessionToTarget.delete(st.sessionId);
                attachedTargets.delete(targetId);
            }
            return;
        }

        if (msg.method === 'Target.detachedFromTarget') {
            const sid = msg.params && msg.params.sessionId;
            const tid = sessionToTarget.get(sid);
            if (tid) {
                attachedTargets.delete(tid);
                sessionToTarget.delete(sid);
            }
            return;
        }

        const sid = msg.sessionId;
        if (!sid) return;
        const tid = sessionToTarget.get(sid);
        const state = tid ? attachedTargets.get(tid) : null;
        if (!state) return;

        if (msg.method === 'Runtime.bindingCalled' && msg.params) {
            if (msg.params.name === 'agySaveThemeConfig') {
                try {
                    const payload = JSON.parse(msg.params.payload || '{}');
                    saveConfig(payload);
                    for (const other of attachedTargets.values()) {
                        if (other.sessionId !== sid) reinjectState(other);
                    }
                } catch (err) {
                    log(`Config binding error: ${err.message}`);
                }
                return;
            }
            if (msg.params.name === 'agySaveUserAsset') {
                try {
                    const payload = JSON.parse(msg.params.payload || '{}');
                    if (payload && payload.ref && payload.dataUrl) {
                        saveUserAssetFile(payload.ref, payload.dataUrl);
                    }
                } catch (err) {
                    log(`Save user asset error: ${err.message}`);
                }
                return;
            }
            if (msg.params.name === 'agyLoadUserAssets') {
                try {
                    const payload = JSON.parse(msg.params.payload || '{}');
                    const refs = Array.isArray(payload.refs) ? payload.refs : [];
                    const loaded = {};
                    for (const ref of refs) {
                        const dataUrl = readUserAssetDataUrl(ref);
                        if (dataUrl) loaded[ref] = dataUrl;
                    }
                    const expr = `window.__AGY_RECEIVE_USER_ASSETS__ && window.__AGY_RECEIVE_USER_ASSETS__(${JSON.stringify(loaded)});`;
                    await sendCdp('Runtime.evaluate', { expression: expr, awaitPromise: false }, sid).catch(() => {});
                } catch (err) {
                    log(`Load user assets error: ${err.message}`);
                }
                return;
            }
            if (msg.params.name === 'agyFetchImageUrl') {
                try {
                    const payload = JSON.parse(msg.params.payload || '{}');
                    const reqId = String(payload.reqId || '');
                    const url = String(payload.url || '');
                    const res = await fetchRemoteImageDataUrl(url);
                    const out = { reqId, ...res };
                    const expr = `window.__AGY_RECEIVE_FETCHED_IMAGE__ && window.__AGY_RECEIVE_FETCHED_IMAGE__(${JSON.stringify(out)});`;
                    await sendCdp('Runtime.evaluate', { expression: expr, awaitPromise: false }, sid).catch(() => {});
                } catch (err) {
                    log(`Fetch image URL error: ${err.message}`);
                }
                return;
            }
            if (msg.params.name === 'agyRemoveBg') {
                try {
                    const payload = JSON.parse(msg.params.payload || '{}');
                    const reqId = String(payload.reqId || '');
                    const res = await runAiRemoveBg(payload);
                    const out = { reqId, ...res };
                    const expr = `window.__AGY_RECEIVE_REMOVE_BG__ && window.__AGY_RECEIVE_REMOVE_BG__(${JSON.stringify(out)});`;
                    await sendCdp('Runtime.evaluate', { expression: expr, awaitPromise: false }, sid).catch(() => {});
                } catch (err) {
                    log(`AI remove background error: ${err.message}`);
                }
                return;
            }
        }

        if (msg.method === 'Page.frameNavigated' && msg.params && msg.params.frame && !msg.params.frame.parentId) {
            await reinjectState(state);
        }
    }

    pipeRead.on('data', (chunk) => {
        readBuf = Buffer.concat([readBuf, chunk]);
        let idx;
        while ((idx = readBuf.indexOf(0)) !== -1) {
            const raw = readBuf.slice(0, idx).toString('utf8');
            readBuf = readBuf.slice(idx + 1);
            if (!raw) continue;
            try {
                handleCdpMessage(JSON.parse(raw));
            } catch (_) {}
        }
    });

    pipeRead.on('error', () => {});
    pipeWrite.on('error', () => {});

    // Start event-driven target discovery immediately (zero polling!)
    sendCdp('Target.setDiscoverTargets', { discover: true }).catch((err) => {
        log(`Target.setDiscoverTargets failed: ${err.message}`);
    });
    // Also query existing targets once after startup in case any appeared before discovery enabled
    setTimeout(() => {
        sendCdp('Target.getTargets')
            .then((res) => {
                const infos = (res && res.targetInfos) || [];
                for (const info of infos) {
                    if (isTargetThemeable(info)) attachTarget(info);
                }
            })
            .catch(() => {});
    }, 800);

    try {
        if (!fs.existsSync(DIST_DIR)) fs.mkdirSync(DIST_DIR, { recursive: true });
        watcher = fs.watch(DIST_DIR, (_ev, filename) => {
            if (filename && filename !== 'theme_payload.js') return;
            clearTimeout(reloadTimer);
            reloadTimer = setTimeout(() => {
                log('Detected dist/theme_payload.js update; hot-reloading pipe targets.');
                for (const st of attachedTargets.values()) {
                    reinjectState(st);
                }
            }, 250);
        });
    } catch (_) {}

    const shutdown = (code) => {
        if (watcher) {
            try { watcher.close(); } catch (_) {}
        }
        for (const p of pending.values()) p.reject(new Error('Pipe closed'));
        pending.clear();
        removePidLock();
        process.exit(code || 0);
    };

    child.on('exit', (code) => {
        log(`Antigravity exited (code=${code}); pipe launcher exiting cleanly.`);
        shutdown(0);
    });
    child.on('error', (err) => {
        log(`Failed to spawn Antigravity: ${err.message}`);
        shutdown(1);
    });

    process.on('SIGINT', () => shutdown(0));
    process.on('SIGTERM', () => shutdown(0));
    process.on('exit', removePidLock);
}

main();
