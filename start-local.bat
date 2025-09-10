@echo off
echo Iniciando Mini-RAG localmente (sin Docker)...
echo.

echo Verificando Node.js...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js no esta instalado.
    pause
    exit /b 1
)

echo Node.js OK. Instalando dependencias...
npm install

echo.
echo Construyendo frontend...
npm run build

echo.
echo Configurando variables de entorno...
if not exist .env (
    copy env.example .env
    echo Archivo .env creado desde env.example
)

echo.
echo Iniciando servidor en modo desarrollo...
echo La aplicacion estara disponible en: http://localhost:3000
echo.
echo NOTA: Esta version usa datos en memoria (no requiere base de datos)
echo.
npm run dev

pause
