# 🚀 Mini RAG - CI/CD Pipeline

Sistema de CI/CD completo con múltiples entornos y diferentes bases de datos.

## 📋 **Arquitectura de Entornos**

### **DEV (Desarrollo)**
- **Base de datos**: PostgreSQL + pgvector
- **Puerto**: 3000
- **BD Puerto**: 5432
- **Uso**: Desarrollo local, testing

### **STAGING (Pre-producción)**
- **Base de datos**: PostgreSQL + pgvector
- **Puerto**: 3001
- **BD Puerto**: 5433
- **Uso**: Testing de integración, QA

### **PROD (Producción)**
- **Base de datos**: Qdrant Vector DB (Local)
- **Puerto**: 3002
- **Qdrant Puerto**: 6333
- **Uso**: Producción real con Vector DB optimizada

## 🛠️ **Configuración Rápida**

### **1. Iniciar Entornos**
```bash
# Usar script interactivo
deploy.bat

# O comandos directos
docker-compose up -d postgres-dev app-dev      # Solo DEV
docker-compose up -d postgres-staging app-staging  # Solo STAGING
docker-compose up -d qdrant-prod app-prod     # Solo PROD
docker-compose up -d                           # Todos
```

### **2. Ejecutar Tests**
```bash
# Tests locales
npm test

# Tests con Docker
docker-compose run app-dev npm test
```

## 🔄 **Flujo CI/CD**

### **Desarrollo (develop branch)**
```mermaid
graph LR
    A[Push to develop] --> B[Tests]
    B --> C[Build DEV Image]
    C --> D[Deploy to DEV]
    D --> E[Manual Testing]
```

### **Producción (main branch)**
```mermaid
graph LR
    A[Push to main] --> B[Tests]
    B --> C[Build STAGING Image]
    C --> D[Deploy to STAGING]
    D --> E[Integration Tests]
    E --> F[Build PROD Image]
    F --> G[Deploy to PROD]
    G --> H[Migrate to Qdrant]
    H --> I[Integration Tests]
```

## 📊 **Comparación de Bases de Datos**

| Aspecto | PostgreSQL + pgvector | Qdrant Vector DB |
|---------|----------------------|------------------|
| **Rendimiento** | ✅ Bueno (HNSW) | ✅ Excelente |
| **Escalabilidad** | ✅ Hasta 1M vectores | ✅ Ilimitada |
| **Costo** | ✅ Gratis | ✅ Gratis (Local) |
| **Complejidad** | ✅ Simple | ✅ Simple |
| **Control** | ✅ Total | ✅ Total |
| **Optimización** | ⚠️ General | ✅ Específica para vectores |

## 🔧 **Comandos Útiles**

### **Gestión de Entornos**
```bash
# Ver logs de un entorno específico
docker-compose logs app-dev
docker-compose logs app-staging
docker-compose logs app-prod
docker-compose logs qdrant-prod

# Reiniciar un servicio
docker-compose restart app-dev

# Ver estado de contenedores
docker-compose ps

# Ver health checks
docker-compose ps --format "table {{.Name}}\t{{.Status}}\t{{.Health}}"
```

### **Base de Datos**
```bash
# Conectar a PostgreSQL DEV
docker exec -it mini-rag-postgres-dev psql -U postgres -d mini_rag_dev

# Conectar a PostgreSQL STAGING
docker exec -it mini-rag-postgres-staging psql -U postgres -d mini_rag_staging

# Verificar embeddings en PostgreSQL
docker exec mini-rag-postgres-dev psql -U postgres -d mini_rag_dev -c "SELECT COUNT(*) FROM products WHERE embedding IS NOT NULL;"

# Verificar Qdrant (PROD)
curl http://localhost:6333/collections/products
```

### **API Testing**
```bash
# Generar embeddings en DEV
Invoke-WebRequest -Uri "http://localhost:3000/setup" -Method POST

# Generar embeddings en STAGING
Invoke-WebRequest -Uri "http://localhost:3001/setup" -Method POST

# Generar embeddings en PROD (Qdrant)
Invoke-WebRequest -Uri "http://localhost:3002/setup" -Method POST

# Buscar productos en DEV
Invoke-WebRequest -Uri "http://localhost:3000/search" -Method POST -ContentType "application/json" -Body '{"q":"muebles comedor","k":5}'

# Buscar productos en STAGING
Invoke-WebRequest -Uri "http://localhost:3001/search" -Method POST -ContentType "application/json" -Body '{"q":"muebles comedor","k":5}'

# Buscar productos en PROD (Qdrant)
Invoke-WebRequest -Uri "http://localhost:3002/search" -Method POST -ContentType "application/json" -Body '{"q":"muebles comedor","k":5}'

# Verificar salud de PROD
Invoke-WebRequest -Uri "http://localhost:3002/health" -Method GET
```

## 🚀 **Ventajas de Qdrant Local**

### **✅ Beneficios:**
- **Rendimiento**: Optimizado específicamente para búsqueda de vectores
- **Escalabilidad**: Maneja millones de vectores eficientemente
- **Control Total**: Sin dependencias externas
- **Costo Cero**: Sin costos de API o servicios en la nube
- **Latencia Baja**: Sin latencia de red externa
- **Privacidad**: Datos completamente locales

### **🔧 Características Técnicas:**
- **Índices HNSW**: Búsqueda ultra-rápida
- **API REST**: Fácil integración
- **Persistencia**: Datos almacenados localmente
- **Colecciones**: Organización flexible de datos
- **Filtros**: Búsqueda con metadatos

## 📈 **Monitoreo**

### **Métricas a Seguir**
- **Latencia de búsqueda**: < 50ms (Qdrant)
- **Precisión de resultados**: > 90%
- **Disponibilidad**: > 99.9%
- **Uso de memoria**: < 2GB por contenedor

### **Logs Importantes**
```bash
# Ver logs de búsquedas
docker-compose logs app-prod | grep "search"

# Ver logs de errores
docker-compose logs app-prod | grep "ERROR"

# Ver logs de embeddings
docker-compose logs app-prod | grep "embedding"

# Ver logs de Qdrant
docker-compose logs qdrant-prod

# Ver health checks
docker-compose logs app-prod | grep "health"
```

## 🔒 **Seguridad**

### **Variables Sensibles**
- `DATABASE_URL`: Solo en .env
- `DOCKER_REGISTRY`: Configurar en GitHub Secrets
- `VECTOR_DB_API_KEY`: Clave local para desarrollo

### **Buenas Prácticas**
- ✅ Usar secrets en GitHub Actions
- ✅ Backup automático de datos
- ✅ Monitorear acceso a bases de datos
- ✅ Logs de auditoría
- ✅ Health checks en todos los servicios

## 🐛 **Troubleshooting**

### **Problemas Comunes**

1. **pgvector no funciona**
   ```bash
   # Verificar extensión
   docker exec mini-rag-postgres-dev psql -U postgres -d mini_rag_dev -c "SELECT * FROM pg_extension WHERE extname = 'vector';"
   ```

2. **Qdrant no conecta**
   ```bash
   # Verificar estado de Qdrant
   curl http://localhost:6333/collections
   
   # Ver logs de Qdrant
   docker-compose logs qdrant-prod
   ```

3. **Embeddings no se generan**
   ```bash
   # Verificar modelo
   docker-compose logs app-prod | grep "Modelo listo"
   
   # Verificar migración
   docker-compose logs app-prod | grep "Migración"
   ```

4. **Migración falla**
   ```bash
   # Verificar conexión entre servicios
   docker-compose exec app-prod ping qdrant-prod
   
   # Verificar variables de entorno
   docker-compose exec app-prod env | grep VECTOR_DB
   ```

5. **Health checks fallan**
   ```bash
   # Verificar estado de health checks
   docker-compose ps --format "table {{.Name}}\t{{.Status}}\t{{.Health}}"
   
   # Ver logs de health checks
   docker-compose logs app-prod | grep "health"
   ```

## 📚 **Recursos Adicionales**

- [Qdrant Documentation](https://qdrant.tech/documentation/)
- [pgvector Documentation](https://github.com/pgvector/pgvector)
- [Docker Compose Best Practices](https://docs.docker.com/compose/production/)
- [Vector Database Comparison](https://zilliz.com/comparison)

## 🎯 **Migración de Datos**

### **DEV/STAGING → PROD**
```bash
# Los datos se migran automáticamente al ejecutar /setup en PROD
Invoke-WebRequest -Uri "http://localhost:3002/setup" -Method POST
```

### **Verificar Migración**
```bash
# Verificar productos en PROD
Invoke-WebRequest -Uri "http://localhost:3002/products" -Method GET

# Verificar estadísticas de Qdrant
curl http://localhost:6333/collections/products
```

## 🧪 **Testing**

### **Tests Automatizados**
```bash
# Ejecutar tests locales
npm test

# Tests incluyen:
# - DatabaseServiceFactory
# - Variables de entorno
# - Modelo de embeddings
# - Estructura de archivos
# - Configuración de Docker
```

### **Tests de Integración**
```bash
# Test de salud de DEV
curl -f http://localhost:3000/health

# Test de salud de STAGING
curl -f http://localhost:3001/health

# Test de salud de PROD
curl -f http://localhost:3002/health
```

---

**¿Necesitas ayuda?** Revisa los logs o abre un issue en el repositorio.
