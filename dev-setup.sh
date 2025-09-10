#!/bin/bash

echo "🚀 Configurando entorno de desarrollo..."

# Hacer build inicial del frontend
echo "📦 Construyendo frontend..."
npm run build

# Iniciar servidor con hot-reload
echo "🔥 Iniciando servidor con hot-reload..."
npm run dev
