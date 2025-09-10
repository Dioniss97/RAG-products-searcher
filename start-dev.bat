@echo off
echo Iniciando Mini-RAG en modo desarrollo...
echo.

echo Verificando Docker...
docker version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Docker no esta funcionando. Por favor inicia Docker Desktop.
    pause
    exit /b 1
)

echo Docker OK. Construyendo imagenes...
docker-compose build app-dev postgres-dev

echo.
echo Iniciando servicios de desarrollo...
docker-compose up -d postgres-dev

echo Esperando a que PostgreSQL este listo...
timeout /t 10 /nobreak >nul

echo Iniciando aplicacion...
docker-compose up -d app-dev

echo.
echo Servicios iniciados:
echo - PostgreSQL: localhost:5432
echo - Aplicacion: http://localhost:3000
echo.
echo Para ver los logs: docker-compose logs -f app-dev
echo Para parar: docker-compose down
echo.
pause
