@echo off
echo ========================================
echo    Mini RAG - Asistente de Compras
echo ========================================
echo.
echo Iniciando servicios con Docker Compose...
echo.

REM Verificar si Docker está ejecutándose
docker info >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Docker no está ejecutándose.
    echo Por favor, inicia Docker Desktop y vuelve a ejecutar este script.
    pause
    exit /b 1
)

echo Docker está ejecutándose. Continuando...
echo.

REM Construir y ejecutar los servicios
echo Construyendo y ejecutando servicios...
docker-compose up --build

echo.
echo ========================================
echo Servicios iniciados correctamente!
echo.
echo La aplicación estará disponible en:
echo http://localhost:3000
echo.
echo Para detener los servicios:
echo docker-compose down
echo ========================================
pause
