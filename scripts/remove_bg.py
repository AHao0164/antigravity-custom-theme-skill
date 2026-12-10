#!/usr/bin/env python3
"""
Local AI subject background removal for Antigravity Custom Theme Studio.
Uses lightweight U2-NetP ONNX (~4.5 MB, cached in models/u2netp.onnx on first use)
via onnxruntime + numpy + Pillow. Zero paid APIs, 100% local execution.

Protocol (stdin -> stdout JSON):
  Input JSON:  {"dataUrl": "data:image/...;base64,...", "maxDim": 512, "preferPng": false, "force": true}
  Output JSON: {"ok": true, "dataUrl": "data:image/...;base64,...", "width": 354, "height": 512, "engine": "u2netp"}
"""

import base64
import io
import json
import os
import sys
import urllib.request

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODEL_DIR = os.path.join(ROOT_DIR, "models")
MODEL_PATH = os.path.join(MODEL_DIR, "u2netp.onnx")
MODEL_URL = "https://github.com/danielgatis/rembg/releases/download/v0.0.0/u2netp.onnx"

_SESSION = None


def emit(obj):
    sys.stdout.write(json.dumps(obj, ensure_ascii=False))
    sys.stdout.flush()


def ensure_model():
    os.makedirs(MODEL_DIR, exist_ok=True)
    if os.path.exists(MODEL_PATH) and os.path.getsize(MODEL_PATH) > 1_000_000:
        return MODEL_PATH
    tmp_path = MODEL_PATH + ".part"
    req = urllib.request.Request(
        MODEL_URL,
        headers={"User-Agent": "Mozilla/5.0 AntigravityCustomTheme/1.0"},
    )
    with urllib.request.urlopen(req, timeout=60) as resp, open(tmp_path, "wb") as out:
        while True:
            chunk = resp.read(65536)
            if not chunk:
                break
            out.write(chunk)
    os.replace(tmp_path, MODEL_PATH)
    return MODEL_PATH


def decode_data_url(data_url):
    if not isinstance(data_url, str) or not data_url.startswith("data:image/"):
        raise ValueError("Invalid image data URL")
    marker = ";base64,"
    idx = data_url.find(marker)
    if idx == -1:
        raise ValueError("Only base64 image data URLs are supported")
    mime = data_url[5:idx].lower()
    raw = base64.b64decode(data_url[idx + len(marker):])
    return mime, raw


def border_already_transparent(rgba_img, np):
    alpha = np.array(rgba_img.getchannel("A"))
    h, w = alpha.shape
    if h < 4 or w < 4:
        return False
    border = np.concatenate([alpha[0, :], alpha[-1, :], alpha[:, 0], alpha[:, -1]])
    transparent_ratio = float(np.mean(border < 24))
    return transparent_ratio >= 0.45


def run_cutout(payload):
    data_url = payload.get("dataUrl", "")
    max_dim = int(payload.get("maxDim") or 512)
    max_dim = max(32, min(1024, max_dim))
    prefer_png = bool(payload.get("preferPng", False))
    force = bool(payload.get("force", True))
    pad = max(0, min(16, int(payload.get("pad", 2))))

    if data_url.startswith("data:image/gif") or data_url.startswith("data:image/svg+xml"):
        return {"ok": True, "dataUrl": data_url, "width": 0, "height": 0, "engine": "passthrough"}

    try:
        import numpy as np
        from PIL import Image
        import onnxruntime as ort
    except Exception as exc:
        return {
            "ok": False,
            "fallback": True,
            "error": f"Thiếu thư viện Python (onnxruntime/numpy/Pillow): {exc}",
        }

    _, raw = decode_data_url(data_url)
    src = Image.open(io.BytesIO(raw)).convert("RGBA")
    orig_w, orig_h = src.size

    used_ai = False
    if force or not border_already_transparent(src, np):
        model_path = ensure_model()
        global _SESSION
        if _SESSION is None:
            opts = ort.SessionOptions()
            opts.intra_op_num_threads = max(1, min(4, os.cpu_count() or 2))
            _SESSION = ort.InferenceSession(
                model_path, sess_options=opts, providers=["CPUExecutionProvider"]
            )
        inp_name = _SESSION.get_inputs()[0].name

        rgb = src.convert("RGB")
        im_resized = rgb.resize((320, 320), Image.Resampling.BILINEAR)
        arr = np.asarray(im_resized, dtype=np.float32) / 255.0
        mean = np.array([0.485, 0.456, 0.406], dtype=np.float32)
        std = np.array([0.229, 0.224, 0.225], dtype=np.float32)
        arr = (arr - mean) / std
        arr = arr.transpose((2, 0, 1))[None, ...]

        pred = _SESSION.run(None, {inp_name: arr})[0][0, 0]
        ma = float(pred.max())
        mi = float(pred.min())
        if ma - mi > 1e-6:
            mask = (pred - mi) / (ma - mi)
            # Clean alpha ramp: drops faint stadium/bokeh halos while preserving hair & edges
            mask = np.clip((mask - 0.24) / 0.54, 0.0, 1.0)
            mask_u8 = (mask * 255.0).astype(np.uint8)
            mask_img = Image.fromarray(mask_u8, mode="L").resize(
                (orig_w, orig_h), Image.Resampling.BILINEAR
            )
            # Combine with existing alpha if source already had transparency
            existing_a = np.asarray(src.getchannel("A"), dtype=np.float32) / 255.0
            new_a = (np.asarray(mask_img, dtype=np.float32) / 255.0) * existing_a
            src.putalpha(Image.fromarray((np.clip(new_a, 0.0, 1.0) * 255.0).astype(np.uint8), mode="L"))
            used_ai = True

    # Auto-trim transparent margins (alpha > 14)
    alpha_arr = np.asarray(src.getchannel("A"))
    ys, xs = np.where(alpha_arr > 14)
    if ys.size > 0 and xs.size > 0:
        src = src.crop((int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1))

    # Resize preserving aspect ratio
    cw, ch = src.size
    longest = max(cw, ch)
    if longest > max_dim:
        scale = max_dim / float(longest)
        nw = max(1, int(round(cw * scale)))
        nh = max(1, int(round(ch * scale)))
        src = src.resize((nw, nh), Image.Resampling.LANCZOS)

    if pad > 0:
        out_img = Image.new("RGBA", (src.width + pad * 2, src.height + pad * 2), (0, 0, 0, 0))
        out_img.paste(src, (pad, pad))
    else:
        out_img = src

    buf = io.BytesIO()
    if prefer_png:
        out_img.save(buf, format="PNG", optimize=True)
        out_mime = "image/png"
    else:
        out_img.save(buf, format="WEBP", quality=92, method=4)
        out_mime = "image/webp"

    out_b64 = base64.b64encode(buf.getvalue()).decode("ascii")
    return {
        "ok": True,
        "dataUrl": f"data:{out_mime};base64,{out_b64}",
        "width": out_img.width,
        "height": out_img.height,
        "engine": "u2netp" if used_ai else "trim",
    }


def main():
    try:
        raw_in = sys.stdin.read()
        payload = json.loads(raw_in or "{}")
        res = run_cutout(payload)
        emit(res)
    except Exception as exc:
        emit({"ok": False, "fallback": True, "error": str(exc)})


if __name__ == "__main__":
    main()
