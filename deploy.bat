@echo off
echo ========================================
echo    Mini RAG - CI/CD Pipeline
echo ========================================
echo.

echo Selecciona el entorno:
echo 1. DEV (PostgreSQL + pgvector)
echo 2. STAGING (PostgreSQL + pgvector)
echo 3. PROD (Qdrant Vector DB Local)
echo 4. Todos los entornos
echo.

set /p choice="Elige una opción (1-4): "

if "%choice%"=="1" (
    echo.
    echo Iniciando entorno DEV...
    docker-compose up -d postgres-dev app-dev
    echo.
    echo DEV disponible en: http://localhost:3000
    echo Base de datos: localhost:5432
    echo.
    echo Para generar embeddings:
    echo Invoke-WebRequest -Uri "http://localhost:3000/setup" -Method POST
) else if "%choice%"=="2" (
    echo.
    echo Iniciando entorno STAGING...
    docker-compose up -d postgres-staging app-staging
    echo.
    echo STAGING disponible en: http://localhost:3001
    echo Base de datos: localhost:5433
    echo.
    echo Para generar embeddings:
    echo Invoke-WebRequest -Uri "http://localhost:3001/setup" -Method POST
) else if "%choice%"=="3" (
    echo.
    echo Iniciando entorno PROD con Qdrant...
    docker-compose up -d qdrant-prod app-prod
    echo.
    echo PROD disponible en: http://localhost:3002
    echo Qdrant Vector DB: http://localhost:6333
    echo.
    echo Para generar embeddings:
    echo Invoke-WebRequest -Uri "http://localhost:3002/setup" -Method POST
    echo.
    echo Para verificar salud:
    echo Invoke-WebRequest -Uri "http://localhost:3002/health" -Method GET
) else if "%choice%"=="4" (
    echo.
    echo Iniciando todos los entornos...
    docker-compose up -d
    echo.
    echo DEV: http://localhost:3000 (PostgreSQL)
    echo STAGING: http://localhost:3001 (PostgreSQL)
    echo PROD: http://localhost:3002 (Qdrant Vector DB)
    echo.
    echo Bases de datos:
    echo - DEV: localhost:5432
    echo - STAGING: localhost:5433
    echo - Qdrant: http://localhost:6333
) else (
    echo Opción inválida
    pause
    exit /b 1
)

echo.
echo ========================================
echo Entornos iniciados correctamente!
echo.
echo Para ver logs:
echo docker-compose logs -f
echo.
echo Para ver logs específicos:
echo docker-compose logs app-dev
echo docker-compose logs app-staging
echo docker-compose logs app-prod
echo docker-compose logs qdrant-prod
echo.
echo Para detener:
echo docker-compose down
echo ========================================
pause
