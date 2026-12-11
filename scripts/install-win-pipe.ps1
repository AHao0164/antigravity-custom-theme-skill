param(
    [switch]$KeepCurrentSession
)

$ErrorActionPreference = 'Stop'

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$RepoRoot = Split-Path -Parent $ScriptDir
$PipeLauncherJs = Join-Path $RepoRoot 'daemon\theme_pipe_launcher.js'
$PayloadJs = Join-Path $RepoRoot 'dist\theme_payload.js'
$BuildPy = Join-Path $RepoRoot 'scripts\build_payload.py'
$VbsPath = Join-Path $RepoRoot 'silent-pipe-launch.vbs'
$LegacyVbs = Join-Path $RepoRoot 'silent-start.vbs'
$LegacyPidFile = Join-Path $RepoRoot 'daemon.pid'

$NodeCmd = Get-Command node -ErrorAction SilentlyContinue
if (-not $NodeCmd) {
    Write-Error "Node.js not found in PATH. Install Node.js >= 22 first."
}
$NodeExe = $NodeCmd.Source
$NodeMajor = [int]((& $NodeExe -p "process.versions.node.split('.')[0]").Trim())
if ($NodeMajor -lt 22) {
    Write-Error "Node.js >= 22 is required (found v$NodeMajor at $NodeExe)."
}

if (-not (Test-Path $PayloadJs)) {
    $PyCmd = Get-Command python -ErrorAction SilentlyContinue
    if (-not $PyCmd) { $PyCmd = Get-Command python3 -ErrorAction SilentlyContinue }
    if (-not $PyCmd) { Write-Error "dist/theme_payload.js is missing and Python was not found to build it." }
    Write-Host "[install-win-pipe] Building dist/theme_payload.js..."
    & $PyCmd.Source $BuildPy
    if ($LASTEXITCODE -ne 0) { Write-Error "build_payload.py failed with exit code $LASTEXITCODE." }
}

# Locate Antigravity.exe
$AgyCandidates = @(
    (Join-Path $env:LOCALAPPDATA 'Programs\antigravity\Antigravity.exe'),
    (Join-Path $env:LOCALAPPDATA 'Programs\Antigravity\Antigravity.exe'),
    (Join-Path $env:ProgramFiles 'Antigravity\Antigravity.exe')
)
$AgyExe = $AgyCandidates | Where-Object { $_ -and (Test-Path $_) } | Select-Object -First 1
if (-not $AgyExe) {
    Write-Error "Could not locate Antigravity.exe in standard install locations."
}

# Generate silent-pipe-launch.vbs (forwards any shortcut/drag-drop arguments to theme_pipe_launcher.js)
$EscNode = $NodeExe.Replace('"', '""')
$EscLauncher = $PipeLauncherJs.Replace('"', '""')
$EscRoot = $RepoRoot.Replace('"', '""')
$VbsContent = @"
Set WshShell = CreateObject("WScript.Shell")
WshShell.CurrentDirectory = "$EscRoot"
Dim extraArgs, i
extraArgs = ""
For i = 0 To WScript.Arguments.Count - 1
    extraArgs = extraArgs & " """ & Replace(WScript.Arguments(i), """", """""") & """"
Next
WshShell.Run """$EscNode"" --optimize-for-size ""$EscLauncher""" & extraArgs, 0, False
"@
Set-Content -Path $VbsPath -Value $VbsContent -Encoding Unicode

# Remove legacy Windows Startup TCP daemon shortcut (pipe launcher starts on-demand with Antigravity)
$StartupLnk = Join-Path ([Environment]::GetFolderPath('Startup')) 'AntigravityCustomTheme.lnk'
if (Test-Path $StartupLnk) {
    Remove-Item $StartupLnk -Force -ErrorAction SilentlyContinue
    Write-Host "[install-win-pipe] Removed legacy Startup shortcut: $StartupLnk"
}
if (Test-Path $LegacyVbs) {
    Remove-Item $LegacyVbs -Force -ErrorAction SilentlyContinue
    Write-Host "[install-win-pipe] Removed legacy helper: $LegacyVbs"
}

if (-not $KeepCurrentSession -and (Test-Path $LegacyPidFile)) {
    $OldPidText = (Get-Content $LegacyPidFile -ErrorAction SilentlyContinue | Select-Object -First 1)
    $OldPid = 0
    if ([int]::TryParse(($OldPidText -as [string]), [ref]$OldPid) -and $OldPid -gt 0) {
        $Proc = Get-Process -Id $OldPid -ErrorAction SilentlyContinue
        if ($Proc -and $Proc.ProcessName -eq 'node') {
            Stop-Process -Id $OldPid -Force -ErrorAction SilentlyContinue
            Write-Host "[install-win-pipe] Stopped legacy TCP daemon (PID $OldPid)."
        }
    }
    Remove-Item $LegacyPidFile -Force -ErrorAction SilentlyContinue
}

# Rewire Antigravity.lnk shortcuts to Zero-TCP-Port pipe launcher & strip --remote-debugging-port
$WshShell = New-Object -ComObject WScript.Shell
$ShortcutSearchDirs = @(
    [Environment]::GetFolderPath('DesktopDirectory'),
    [Environment]::GetFolderPath('CommonDesktopDirectory'),
    [Environment]::GetFolderPath('Programs'),
    [Environment]::GetFolderPath('CommonPrograms'),
    [Environment]::GetFolderPath('Startup'),
    (Join-Path $env:APPDATA 'Microsoft\Internet Explorer\Quick Launch\User Pinned\TaskBar')
) | Where-Object { $_ -and (Test-Path $_) } | Select-Object -Unique

$PatchedCount = 0
foreach ($SearchDir in $ShortcutSearchDirs) {
    Get-ChildItem -Path $SearchDir -Recurse -Filter '*.lnk' -ErrorAction SilentlyContinue | ForEach-Object {
        try {
            $Sc = $WshShell.CreateShortcut($_.FullName)
            $isAgyDirect = $Sc.TargetPath -and ($Sc.TargetPath -imatch '\\Antigravity\.exe$')
            $isAlreadyPipe = ($Sc.TargetPath -imatch '\\wscript\.exe$' -or $Sc.TargetPath -ieq 'wscript.exe') -and ($Sc.Arguments -imatch 'silent-pipe-launch\.vbs')
            if ($isAgyDirect -or $isAlreadyPipe) {
                if ($_.IsReadOnly) { $_.IsReadOnly = $false }
                $Sc.TargetPath = (Join-Path $env:SystemRoot 'System32\wscript.exe')
                $Sc.Arguments = """$VbsPath"""
                $Sc.WorkingDirectory = $RepoRoot
                $Sc.IconLocation = "$AgyExe,0"
                $Sc.WindowStyle = 7
                $Sc.Description = 'Antigravity (Custom Theme - Zero-Port Pipe Mode)'
                $Sc.Save()
                # Lock shortcut read-only so Antigravity's startup AUMID check cannot overwrite it back to Antigravity.exe
                $_.IsReadOnly = $true
                $PatchedCount++
                Write-Host "[install-win-pipe] Switched shortcut to zero-port pipe mode (read-only protected): $($_.FullName)"
            }
        } catch {
            # Ignore protected shortcuts
        }
    }
}

Write-Host "[install-win-pipe] Done! Patched $PatchedCount Antigravity shortcut(s). Zero --remote-debugging-port flags remain."
Write-Host "[install-win-pipe] Next time you Quit Antigravity (System Tray -> Quit) and reopen from Start Menu/Desktop, it will run with 0 TCP debug ports."
