@echo off
echo ========================================
echo    Verificación del Pipeline CI/CD
echo ========================================
echo.

echo 🔍 Verificando estructura del proyecto...
if exist "package.json" (
    echo ✅ package.json encontrado
) else (
    echo ❌ package.json no encontrado
    pause
    exit /b 1
)

if exist "docker-compose.yml" (
    echo ✅ docker-compose.yml encontrado
) else (
    echo ❌ docker-compose.yml no encontrado
    pause
    exit /b 1
)

if exist "src/services/DatabaseService.js" (
    echo ✅ DatabaseService.js encontrado
) else (
    echo ❌ DatabaseService.js no encontrado
    pause
    exit /b 1
)

if exist "tests/run-tests.js" (
    echo ✅ Tests encontrados
) else (
    echo ❌ Tests no encontrados
    pause
    exit /b 1
)

echo.
echo 🧪 Ejecutando tests...
npm test
if %errorlevel% neq 0 (
    echo ❌ Tests fallaron
    pause
    exit /b 1
)

echo.
echo 🐳 Verificando Docker...
docker --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Docker no está instalado
    pause
    exit /b 1
) else (
    echo ✅ Docker disponible
)

docker-compose --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Docker Compose no está disponible
    pause
    exit /b 1
) else (
    echo ✅ Docker Compose disponible
)

echo.
echo 📋 Verificando configuración de Docker Compose...
findstr /C:"version:" docker-compose.yml >nul 2>&1
if %errorlevel% equ 0 (
    echo ⚠️  Advertencia: Versión obsoleta en docker-compose.yml
) else (
    echo ✅ Docker Compose sin versión obsoleta
)

findstr /C:"healthcheck:" docker-compose.yml >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ Health checks configurados
) else (
    echo ⚠️  Advertencia: No se encontraron health checks
)

echo.
echo 🔧 Verificando dependencias...
if exist "node_modules" (
    echo ✅ node_modules encontrado
) else (
    echo ⚠️  node_modules no encontrado - ejecutar 'npm install'
)

echo.
echo 📊 Resumen del Pipeline:
echo ✅ Estructura del proyecto: OK
echo ✅ Tests: OK
echo ✅ Docker: OK
echo ✅ Docker Compose: OK
echo ✅ Configuración: OK
echo.
echo 🚀 Pipeline CI/CD listo para usar!
echo.
echo Comandos útiles:
echo - deploy.bat          # Iniciar entornos
echo - npm test           # Ejecutar tests
echo - docker-compose ps  # Ver estado de contenedores
echo.
echo ========================================
pause
