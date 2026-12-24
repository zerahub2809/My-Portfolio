@echo off
setlocal EnableExtensions
cd /d "%~dp0"
set "PROJECT_DIR=%CD%"
title Personal Portfolio Launcher

rem Prefer the active PATH, then check standard Windows installer locations.
set "NODE_EXE="
for /f "delims=" %%I in ('where.exe node.exe 2^>nul') do if not defined NODE_EXE set "NODE_EXE=%%I"
if not defined NODE_EXE if exist "%ProgramFiles%\nodejs\node.exe" set "NODE_EXE=%ProgramFiles%\nodejs\node.exe"
set "PF86=%ProgramFiles(x86)%"
if not defined NODE_EXE if defined PF86 if exist "%PF86%\nodejs\node.exe" set "NODE_EXE=%PF86%\nodejs\node.exe"
if not defined NODE_EXE if defined LOCALAPPDATA if exist "%LOCALAPPDATA%\Programs\nodejs\node.exe" set "NODE_EXE=%LOCALAPPDATA%\Programs\nodejs\node.exe"
if not defined NODE_EXE goto node_missing

for %%I in ("%NODE_EXE%") do set "NODE_HOME=%%~dpI"
set "PATH=%NODE_HOME%;%PATH%"

set "NPM_CMD="
if exist "%NODE_HOME%npm.cmd" set "NPM_CMD=%NODE_HOME%npm.cmd"
if not defined NPM_CMD for /f "delims=" %%I in ('where.exe npm.cmd 2^>nul') do if not defined NPM_CMD set "NPM_CMD=%%I"
if not defined NPM_CMD goto npm_missing

set "NODE_VERSION="
for /f "delims=" %%V in ('"%NODE_EXE%" --version 2^>nul') do set "NODE_VERSION=%%V"
if not defined NODE_VERSION goto node_invalid
powershell -NoProfile -ExecutionPolicy Bypass -Command "$raw='%NODE_VERSION%'; if($raw -match '^v?(\d+\.\d+\.\d+)'){if([version]$Matches[1] -ge [version]'18.18.0'){exit 0}else{exit 1}}else{exit 2}"
if errorlevel 2 goto node_invalid
if errorlevel 1 goto node_too_old

set "NPM_VERSION="
for /f "delims=" %%V in ('npm --version 2^>nul') do set "NPM_VERSION=%%V"
if not defined NPM_VERSION goto npm_broken

set "INSTALL_NEEDED="
if not exist "node_modules\next\package.json" set "INSTALL_NEEDED=1"
if not defined INSTALL_NEEDED (
  call "%NPM_CMD%" ls --depth=0 >nul 2>nul
  if errorlevel 1 set "INSTALL_NEEDED=1"
)
if defined INSTALL_NEEDED (
  if exist "package-lock.json" (
    echo Installing dependencies with npm ci using package-lock.json...
    call "%NPM_CMD%" ci
  ) else if exist "npm-shrinkwrap.json" (
    echo Installing dependencies with npm ci using npm-shrinkwrap.json...
    call "%NPM_CMD%" ci
  ) else (
    echo No npm lockfile is present. Installing dependencies with npm install...
    call "%NPM_CMD%" install
  )
  if errorlevel 1 goto install_failed
)

set "PORT="
for /f %%P in ('powershell -NoProfile -ExecutionPolicy Bypass -Command "$port=3000; while($port -lt 65535){$listener=[Net.Sockets.TcpListener]::new([Net.IPAddress]::Loopback,$port);try{$listener.Start();$listener.Stop();Write-Output $port;exit 0}catch{$port++}};exit 1"') do set "PORT=%%P"
if not defined PORT goto port_failed

echo.
echo Node.js %NODE_VERSION%, npm %NPM_VERSION%
echo Starting the portfolio server on 127.0.0.1:%PORT%...
start "" /b powershell.exe -NoProfile -WindowStyle Hidden -ExecutionPolicy Bypass -Command "$ProgressPreference='SilentlyContinue';$url='http://127.0.0.1:%PORT%';$until=(Get-Date).AddSeconds(60);while((Get-Date) -lt $until){try{$r=Invoke-WebRequest -UseBasicParsing -Uri $url -TimeoutSec 2 -ErrorAction Stop;if($r.StatusCode -ge 200 -and $r.StatusCode -lt 400){Start-Process $url;exit 0}}catch{};Start-Sleep -Milliseconds 500};exit 1" >nul 2>&1
call "%NPM_CMD%" run dev -- --hostname 127.0.0.1 --port %PORT%
if errorlevel 1 goto server_run_failed
echo The development server has stopped.
pause
exit /b 0

:node_missing
echo ERROR: Node.js 18.18.0 or newer was not found on PATH or in standard Windows install folders.
echo Install Node.js 22 LTS from https://nodejs.org/en/download/ using the Windows .msi installer.
echo Keep npm selected in the installer. Then close and reopen this terminal or VS Code and run start.bat again.
echo If Node.js is already installed elsewhere, add its folder (the one containing node.exe and npm.cmd) to your user PATH.
goto failed

:node_invalid
echo ERROR: Node.js was found at "%NODE_EXE%" but its version could not be read.
echo Repair or reinstall Node.js 22 LTS from https://nodejs.org/en/download/ with npm included.
goto failed

:node_too_old
echo ERROR: Node.js %NODE_VERSION% is too old. This project requires Node.js 18.18.0 or newer.
echo Install Node.js 22 LTS from https://nodejs.org/en/download/ using the Windows .msi installer, then reopen your terminal.
goto failed

:npm_missing
echo ERROR: Node.js was found at "%NODE_EXE%" but npm.cmd was not found on PATH or beside node.exe.
echo Repair the Node.js installation and ensure npm is selected, or install Node.js 22 LTS from https://nodejs.org/en/download/.
goto failed

:npm_broken
echo ERROR: npm was located at "%NPM_CMD%" but could not run.
echo Repair Node.js/npm, then reopen the terminal and try again.
goto failed

:install_failed
echo ERROR: npm could not install the project dependencies. Review the npm error above.
echo Check your network connection and permissions, then run start.bat again.
goto failed

:port_failed
echo ERROR: No available local TCP port was found starting at 3000.
echo Close an unused local server or restart Windows, then run start.bat again.
goto failed

:server_run_failed
echo ERROR: The Next.js development server exited with an error.
echo Review the npm or Next.js message above, fix the reported issue, and run start.bat again.
goto failed

:failed
echo.
pause
exit /b 1
