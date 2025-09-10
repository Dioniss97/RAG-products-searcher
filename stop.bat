@echo off
echo ========================================
echo    Deteniendo Mini RAG
echo ========================================
echo.

echo Deteniendo servicios de Docker Compose...
docker-compose down

echo.
echo Servicios detenidos correctamente.
echo.
echo Para volver a iniciar:
echo start.bat
echo ========================================
pause
