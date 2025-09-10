# 🤖 Mini RAG - Sistema de Búsqueda Semántica

Un sistema RAG (Retrieval-Augmented Generation) completo que permite búsquedas semánticas inteligentes de productos usando embeddings y bases de datos vectoriales.

## 🎯 **Características Principales**

- **🔍 Búsqueda Semántica**: Encuentra productos usando lenguaje natural
- **🧠 Modelo de IA**: Xenova/all-MiniLM-L6-v2 para generación de embeddings
- **🗄️ Bases de Datos Vectoriales**: Soporte para PostgreSQL+pgvector y Qdrant
- **🐳 Docker**: Contenedores para desarrollo y producción
- **⚡ Hot Reload**: Desarrollo con recarga automática
- **📱 Interfaz Moderna**: React con diseño responsive
- **🔄 CI/CD**: Pipeline completo con múltiples entornos

## 🏗️ **Arquitectura del Sistema**

### **Frontend (Cliente)**
- **React 18** con Vite para desarrollo rápido
- **Interfaz de chat** para búsquedas conversacionales
- **Gestión de productos** con formularios intuitivos
- **Visualización de resultados** con scores de relevancia

### **Backend (Servidor)**
- **Node.js** con Express
- **Modelo de embeddings**: Xenova/all-MiniLM-L6-v2 (384 dimensiones)
- **Procesamiento de imágenes**: Sharp para optimización
- **API REST** para todas las operaciones

### **Base de Datos**
- **Desarrollo**: PostgreSQL + pgvector
- **Producción**: Qdrant Vector Database
- **Búsqueda vectorial**: Similaridad coseno
- **Filtrado semántico**: Por categorías inteligentes

## 🚀 **Inicio Rápido**

### **Prerrequisitos**
- Docker y Docker Compose
- Node.js 18+ (para desarrollo local)
- Git

### **1. Clonar el Repositorio**
```bash
git clone <tu-repo-url>
cd mini-rag-node
```

### **2. Configurar Variables de Entorno**
```bash
cp env.example .env
# Editar .env con tus configuraciones
```

### **3. Ejecutar con Docker (Recomendado)**
```bash
# Desarrollo completo
docker-compose up -d qdrant-dev app-dev

# O usar el script de despliegue
./deploy.bat  # Windows
./deploy.sh   # Linux/Mac
```

### **4. Acceder a la Aplicación**
- **Frontend**: http://localhost:3000
- **API Health**: http://localhost:3000/health
- **Qdrant**: http://localhost:6333

## 🛠️ **Scripts de Desarrollo**

```bash
# Desarrollo local (requiere Node.js)
npm run dev:setup    # Build + servidor con hot-reload
npm run build        # Solo build del frontend
npm run dev          # Servidor con nodemon
npm test             # Ejecutar tests

# Docker
docker-compose up -d                    # Todos los servicios
docker-compose up -d app-dev           # Solo desarrollo
docker-compose logs -f app-dev         # Ver logs
docker-compose down                     # Parar servicios
```

## 📊 **Entornos Disponibles**

| Entorno | Puerto | Base de Datos | Uso |
|---------|--------|---------------|-----|
| **DEV** | 3000 | PostgreSQL + pgvector | Desarrollo local |
| **STAGING** | 3001 | PostgreSQL + pgvector | Testing/QA |
| **PROD** | 3002 | Qdrant Vector DB | Producción |

## 🔧 **API Endpoints**

### **Búsqueda**
```bash
POST /search
{
  "q": "muebles para comedor",
  "k": 5
}
```

### **Añadir Producto**
```bash
POST /add
Content-Type: multipart/form-data
{
  "id": "123",
  "name": "Mesa de roble",
  "price": 199.99,
  "desc": "Mesa de comedor de roble europeo",
  "category": "MUEBLES",
  "image": <archivo>
}
```

### **Gestión**
```bash
GET /products          # Listar todos los productos
POST /rebuild         # Recalcular embeddings
POST /setup           # Configurar sistema
POST /seeds           # Cargar productos de ejemplo
GET /health           # Estado del sistema
```

## 🧠 **Cómo Funciona el RAG**

1. **Ingesta**: Los productos se procesan y se generan embeddings
2. **Almacenamiento**: Los vectores se guardan en la base de datos vectorial
3. **Consulta**: El usuario escribe una búsqueda en lenguaje natural
4. **Embedding**: La consulta se convierte en vector
5. **Búsqueda**: Se encuentran productos similares usando similaridad coseno
6. **Filtrado**: Se aplican filtros semánticos por categoría
7. **Respuesta**: Se devuelven los productos más relevantes

## 🎨 **Categorías Soportadas**

El sistema reconoce automáticamente estas categorías:
- **Vajilla**: tazas, copas, platos, cubiertos
- **Muebles**: mesas, sillas, sofás, estanterías
- **Iluminación**: lámparas, luces LED
- **Hogar**: sábanas, toallas, alfombras
- **Decoración**: macetas, cuadros, espejos
- **Electrónica**: cargadores, altavoces
- **Jardín**: regaderas, tijeras, guantes
- **Y más...**

## 🔄 **CI/CD y DevOps**

Este proyecto está diseñado como una **plataforma de aprendizaje** para asentar conceptos fundamentales de DevOps y CI/CD:

### **Pipeline Completo**
- **GitHub Actions** para automatización
- **Múltiples entornos** (DEV/STAGING/PROD)
- **Testing automatizado** en cada commit
- **Despliegue automático** con Docker
- **Monitoreo** y health checks

### **Buenas Prácticas Implementadas**
- **Infraestructura como Código** (Docker Compose)
- **Separación de entornos** con configuraciones específicas
- **Versionado semántico** y tags
- **Documentación completa** de procesos
- **Scripts de automatización** para todas las tareas

### **Conceptos DevOps Cubiertos**
- Containerización con Docker
- Orquestación con Docker Compose
- CI/CD con GitHub Actions
- Gestión de secretos y variables
- Testing automatizado
- Despliegue en múltiples entornos
- Monitoreo y observabilidad

## 📁 **Estructura del Proyecto**

```
mini-rag-node/
├── src/                    # Código fuente React
│   ├── components/         # Componentes reutilizables
│   ├── pages/             # Páginas de la aplicación
│   ├── services/          # Servicios API y base de datos
│   └── middleware/        # Middleware de procesamiento
├── init-db/               # Scripts de inicialización de BD
├── data/                  # Datos de ejemplo y embeddings
├── .github/workflows/     # CI/CD con GitHub Actions
├── docker-compose.yml     # Orquestación de servicios
├── Dockerfile*            # Imágenes Docker
└── scripts/               # Scripts de automatización
```

## 🧪 **Testing**

```bash
# Tests unitarios
npm test

# Tests con Docker
docker-compose run app-dev npm test

# Tests de integración
npm run test:integration
```

## 📈 **Monitoreo**

- **Health Check**: `/health` endpoint
- **Logs**: Docker logs con `docker-compose logs -f`
- **Métricas**: Estadísticas de Qdrant en `/health`
- **Performance**: Tiempo de respuesta de embeddings

## 🤝 **Contribución**

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 **Licencia**

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más detalles.

## 🆘 **Soporte**

Si tienes problemas o preguntas:

1. Revisa la documentación en `CI-CD-README.md`
2. Verifica los logs con `docker-compose logs -f`
3. Comprueba el estado con `curl http://localhost:3000/health`
4. Abre un issue en GitHub

## 🎓 **Objetivos de Aprendizaje**

Este proyecto está diseñado para aprender:

- **RAG Systems**: Implementación completa de sistemas de búsqueda semántica
- **Vector Databases**: Uso de bases de datos vectoriales (Qdrant, pgvector)
- **Docker**: Containerización y orquestación
- **CI/CD**: Pipelines automatizados con GitHub Actions
- **DevOps**: Mejores prácticas de desarrollo y despliegue
- **Node.js**: APIs REST y procesamiento de IA
- **React**: Interfaces modernas y responsive

---

**¡Construido con ❤️ para aprender y crecer en el mundo del desarrollo moderno!**