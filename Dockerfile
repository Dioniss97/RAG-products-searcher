FROM node:18-slim

WORKDIR /app

# Instalar dependencias del sistema necesarias para onnxruntime
RUN apt-get update && apt-get install -y \
    libgomp1 \
    libc6 \
    && rm -rf /var/lib/apt/lists/*

# Copiar package.json y package-lock.json
COPY package*.json ./

# Instalar todas las dependencias (incluyendo devDependencies para build)
RUN npm ci

# Copiar el código fuente
COPY . .

# Construir el frontend
RUN npm run build

# Limpiar dependencias de desarrollo
RUN npm prune --omit=dev

# Exponer el puerto
EXPOSE 3000

# Comando para ejecutar la aplicación
CMD ["node", "index.mjs"]
