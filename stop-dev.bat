@echo off
echo Parando servicios de Mini-RAG...
echo.

docker-compose down

echo.
echo Servicios parados.
echo Para limpiar completamente: docker-compose down -v
echo.
pause
