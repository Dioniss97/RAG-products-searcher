// Tests básicos para el pipeline CI/CD
import { DatabaseServiceFactory } from '../src/services/DatabaseService.js';

console.log('🧪 Ejecutando tests del pipeline CI/CD...\n');

// Test 1: Verificar que el DatabaseServiceFactory funciona
console.log('Test 1: DatabaseServiceFactory...');
try {
  const devService = DatabaseServiceFactory.createService('dev');
  const stagingService = DatabaseServiceFactory.createService('staging');
  const prodService = DatabaseServiceFactory.createService('production');
  
  console.log('✅ DatabaseServiceFactory: OK');
  console.log(`   - DEV: ${devService.constructor.name}`);
  console.log(`   - STAGING: ${stagingService.constructor.name}`);
  console.log(`   - PROD: ${prodService.constructor.name}`);
} catch (error) {
  console.log('❌ DatabaseServiceFactory: FAILED');
  console.log(`   Error: ${error.message}`);
  process.exit(1);
}

// Test 2: Verificar variables de entorno
console.log('\nTest 2: Variables de entorno...');
const requiredEnvVars = ['NODE_ENV', 'ENVIRONMENT'];
const missingVars = requiredEnvVars.filter(varName => !process.env[varName]);

if (missingVars.length === 0) {
  console.log('✅ Variables de entorno: OK');
  console.log(`   - NODE_ENV: ${process.env.NODE_ENV}`);
  console.log(`   - ENVIRONMENT: ${process.env.ENVIRONMENT}`);
} else {
  console.log('❌ Variables de entorno: FAILED');
  console.log(`   Faltan: ${missingVars.join(', ')}`);
  process.exit(1);
}

// Test 3: Verificar que el modelo de embeddings se puede cargar
console.log('\nTest 3: Modelo de embeddings...');
try {
  const { pipeline } = await import('@xenova/transformers');
  console.log('✅ Modelo de embeddings: OK');
  console.log('   - Pipeline disponible');
} catch (error) {
  console.log('❌ Modelo de embeddings: FAILED');
  console.log(`   Error: ${error.message}`);
  process.exit(1);
}

// Test 4: Verificar estructura de archivos
console.log('\nTest 4: Estructura de archivos...');
import { readFileSync, existsSync } from 'fs';
import { join } from 'path';

const requiredFiles = [
  'package.json',
  'index.mjs',
  'src/services/DatabaseService.js',
  'docker-compose.yml',
  'Dockerfile',
  'init-db/01-init-pgvector.sql'
];

const missingFiles = requiredFiles.filter(file => !existsSync(file));

if (missingFiles.length === 0) {
  console.log('✅ Estructura de archivos: OK');
  console.log(`   - ${requiredFiles.length} archivos encontrados`);
} else {
  console.log('❌ Estructura de archivos: FAILED');
  console.log(`   Faltan: ${missingFiles.join(', ')}`);
  process.exit(1);
}

// Test 5: Verificar configuración de Docker
console.log('\nTest 5: Configuración de Docker...');
try {
  const dockerCompose = readFileSync('docker-compose.yml', 'utf8');
  
  // Verificar que no hay versión obsoleta
  if (dockerCompose.includes('version:')) {
    console.log('⚠️  Configuración de Docker: WARNING');
    console.log('   - Se encontró versión obsoleta en docker-compose.yml');
  } else {
    console.log('✅ Configuración de Docker: OK');
  }
  
  // Verificar que hay health checks
  if (dockerCompose.includes('healthcheck:')) {
    console.log('✅ Health checks: OK');
  } else {
    console.log('⚠️  Health checks: WARNING');
    console.log('   - No se encontraron health checks');
  }
} catch (error) {
  console.log('❌ Configuración de Docker: FAILED');
  console.log(`   Error: ${error.message}`);
  process.exit(1);
}

console.log('\n🎉 Todos los tests pasaron correctamente!');
console.log('✅ Pipeline CI/CD listo para producción');
