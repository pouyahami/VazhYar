# Vazhyar AI Agents - Windows setup
$ErrorActionPreference = "Stop"

Write-Host "Checking Python 3.11-3.13..." -ForegroundColor Cyan
$pythonOk = $false
foreach ($version in @("3.13", "3.12", "3.11")) {
    try {
        $null = & py "-$version" --version 2>$null
        if ($LASTEXITCODE -eq 0) { $pythonOk = $true; break }
    } catch {}
}
if (-not $pythonOk) {
    Write-Host "Python 3.11, 3.12, or 3.13 is required." -ForegroundColor Yellow
    Write-Host "Install Python from https://www.python.org/downloads/windows/ and enable the Python Launcher, then run this script again."
    exit 1
}

$uvCommand = Get-Command uv -ErrorAction SilentlyContinue
if (-not $uvCommand) {
    Write-Host "Installing uv..." -ForegroundColor Cyan
    powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"
    $uvPath = Join-Path $env:USERPROFILE ".local\bin\uv.exe"
    if (Test-Path $uvPath) { $uvCommand = Get-Item $uvPath }
}
if (-not $uvCommand) {
    Write-Host "uv was installed or updated. Close PowerShell, reopen it in this folder, and run .\setup-windows.ps1 again." -ForegroundColor Yellow
    exit 0
}

$uv = if ($uvCommand.Source) { $uvCommand.Source } else { "uv" }
Write-Host "Installing project dependencies..." -ForegroundColor Cyan
& $uv sync
if ($LASTEXITCODE -ne 0) { throw "uv sync failed. Review the error above." }

$envFile = Join-Path $PSScriptRoot ".env"
$exampleFile = Join-Path $PSScriptRoot ".env.example"
if (-not (Test-Path $envFile)) { Copy-Item $exampleFile $envFile }

Write-Host "Opening .env so you can add your Groq API key..." -ForegroundColor Cyan
Start-Process notepad.exe -ArgumentList $envFile
Write-Host ""
Write-Host "Setup completed. Save your key in .env, then run:" -ForegroundColor Green
Write-Host 'uv run vazhyar-agents --mode lesson --topic "معرفی خود و احوالپرسی" --level A0 --language Persian'
