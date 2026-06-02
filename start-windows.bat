@echo off
REM Script de inicio automático para proyecto Full Stack
REM Para Windows

echo.
echo ========================================
echo  Fullstack Application Starter
echo ========================================
echo.

REM Verificar si Node.js está instalado
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js no está instalado
    echo Descárgalo desde: https://nodejs.org
    pause
    exit /b
)

echo Node.js versión:
node --version
echo.

REM Verificar si estamos en la carpeta correcta
if not exist backend (
    echo ERROR: Carpeta 'backend' no encontrada
    echo Asegúrate de estar en la carpeta 'proyecto-github'
    pause
    exit /b
)

if not exist frontend (
    echo ERROR: Carpeta 'frontend' no encontrada
    echo Asegúrate de estar en la carpeta 'proyecto-github'
    pause
    exit /b
)

echo ========================================
echo  INSTALANDO DEPENDENCIAS
echo ========================================
echo.

REM Backend
echo [1/4] Instalando dependencias del backend...
cd backend
if not exist node_modules (
    call npm install
) else (
    echo ✓ Backend ya tiene node_modules
)
cd ..
echo.

REM Frontend
echo [2/4] Instalando dependencias del frontend...
cd frontend
if not exist node_modules (
    call npm install
) else (
    echo ✓ Frontend ya tiene node_modules
)
cd ..
echo.

echo ========================================
echo  INICIANDO APLICACIÓN
echo ========================================
echo.

echo Necesitas 2 terminales para ejecutar la aplicación:
echo.
echo TERMINAL 1 (Backend):
echo   cd backend
echo   npm start
echo.
echo TERMINAL 2 (Frontend):
echo   cd frontend
echo   npm run dev
echo.
echo ========================================
echo.

pause
