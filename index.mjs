import express from "express";
import bodyParser from "body-parser";
import { pipeline } from "@xenova/transformers";
import path from "path";
import { fileURLToPath } from "url";
import { DatabaseServiceFactory } from './src/services/DatabaseService.js';
import { seedProducts } from './src/seeds/products.js';
import { upload, processSingleImage } from './src/middleware/imageProcessor.js'; // Hot-reload test

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Configurar encoding para UTF-8
app.use(bodyParser.json({ limit: "2mb" }));
app.use(bodyParser.urlencoded({ extended: true, limit: "2mb" }));

// Configurar headers para UTF-8 solo para respuestas JSON
app.use((req, res, next) => {
  // Solo aplicar charset=utf-8, no forzar Content-Type
  res.setHeader('Accept-Charset', 'utf-8');
  next();
});

// Inicializar servicio de base de datos según el entorno
const environment = process.env.ENVIRONMENT || 'dev';
const dbService = DatabaseServiceFactory.createService(environment);

let extractor;

function cosine(a,b){ let s=0; for (let i=0;i<a.length;i++) s += a[i]*b[i]; return s; }

async function embedText(text) {
  const out = await extractor(text, { pooling: "mean", normalize: true });
  return Array.from(out.data);
}

// Función para mejorar la búsqueda con filtros semánticos
function filterResultsByCategory(query, results) {
  const queryLower = query.toLowerCase();
  
  // Definir categorías y sus palabras clave
  const categories = {
    vajilla: ['vajilla', 'taza', 'copa', 'plato', 'cubierto', 'cuchillo', 'tenedor', 'cuchara', 'vaso', 'jarra', 'tetera'],
    muebles: ['mesa', 'silla', 'sofá', 'comedor', 'mueble', 'estantería', 'armario', 'cama'],
    iluminacion: ['lámpara', 'luz', 'iluminación', 'led', 'luminaria'],
    hogar: ['sábana', 'toalla', 'alfombra', 'cortina', 'cojín', 'manta'],
    decoracion: ['maceta', 'planta', 'cuadro', 'espejo', 'vela', 'decoración', 'jarrón', 'reloj'],
    electronica: ['cargador', 'altavoz', 'auriculares', 'cable', 'adaptador'],
    jardin: ['jardín', 'regadera', 'tijeras', 'guantes', 'semillas'],
    deportes: ['botella', 'cinta', 'pesas', 'balón', 'raqueta'],
    libros: ['libro', 'novela', 'enciclopedia'],
    mascotas: ['perro', 'gato', 'comida', 'arena', 'juguete', 'cama', 'transportín'],
    infantil: ['puzzle', 'peluche', 'pinturas', 'juego', 'cuentos'],
    oficina: ['organizador', 'papel', 'calculadora', 'grapadora', 'archivador']
  };
  
  // Determinar la categoría de la consulta
  let queryCategory = null;
  for (const [category, keywords] of Object.entries(categories)) {
    if (keywords.some(keyword => queryLower.includes(keyword))) {
      queryCategory = category;
      break;
    }
  }
  
  if (!queryCategory) return results; // Si no se puede categorizar, devolver todos
  
  // Filtrar resultados por categoría
  const filteredResults = results.filter(result => {
    const titleLower = result.title.toLowerCase();
    const descLower = result.desc.toLowerCase();
    
    // Verificar si el producto pertenece a la categoría buscada
    return categories[queryCategory].some(keyword => 
      titleLower.includes(keyword) || descLower.includes(keyword)
    );
  });
  
  // Si no hay resultados filtrados, devolver los originales pero con menor score
  if (filteredResults.length === 0) {
    return results.map(result => ({
      ...result,
      score: result.score * 0.5 // Reducir la relevancia
    }));
  }
  
  return filteredResults;
}

app.post("/search", async (req, res) => {
  const { q, k = 5 } = req.body ?? {};
  if (!q) return res.status(400).json({ error: "q required" });
  try {
    const qv = await embedText(q);
    const results = await dbService.searchProducts(qv, k * 2); // Buscar más resultados para filtrar después
    
    // Aplicar filtro semántico por categoría
    const filteredResults = filterResultsByCategory(q, results);
    
    return res.json({ results: filteredResults.slice(0, k) });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "search_failed" });
  }
});

app.post("/add", upload.single('image'), processSingleImage, async (req, res) => {
  const { id, name, price, desc, category } = req.body ?? {};
  if (!id || !name || desc == null) return res.status(400).json({ error: "id,name,desc required" });
  
  try {
    // Generar embedding
    const embedding = await embedText(`${name}. ${desc}`);
    
    // Preparar datos del producto
    const productData = { 
      id, 
      name, 
      price, 
      desc, 
      category, 
      embedding 
    };
    
    // Añadir imagen si existe
    if (req.processedImage) {
      productData.image = req.processedImage.data;
      console.log(`Imagen añadida al producto ${id}: ${req.processedImage.size} bytes`);
    }
    
    // Añadir producto usando el servicio de base de datos
    await dbService.addProduct(productData);
    
    res.json({ 
      ok: true, 
      hasImage: !!req.processedImage,
      imageSize: req.processedImage?.size || 0
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "add_failed" });
  }
});

app.post("/rebuild", async (req, res) => {
  try {
    await dbService.rebuildEmbeddings(embedText);
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "rebuild_failed" });
  }
});

app.post("/setup", async (req, res) => {
  try {
    await dbService.rebuildEmbeddings(embedText);
    const products = await dbService.getAllProducts();
    
    // Obtener estadísticas si está disponible
    let stats = null;
    if (dbService.getStats) {
      try {
        stats = await dbService.getStats();
      } catch (e) {
        console.log('Stats no disponibles para este servicio');
      }
    }
    
    res.json({ 
      ok: true, 
      products_count: products.length,
      stats 
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "setup_failed" });
  }
});

app.post("/seeds", async (req, res) => {
  try {
    console.log('Cargando productos de ejemplo...');
    
    for (const product of seedProducts) {
      const { id, name, price, desc, category } = product;
      
      // Generar embedding para el producto
      const embedding = await embedText(`${name}. ${desc}`);
      
      // Añadir producto a la base de datos
      await dbService.addProduct({ id, name, price, desc, category, embedding });
      
      console.log(`Producto añadido: ${name}`);
    }
    
    const totalProducts = await dbService.getAllProducts();
    
    res.json({ 
      ok: true, 
      message: `${seedProducts.length} productos de ejemplo cargados`,
      total_products: totalProducts.length
    });
  } catch (err) {
    console.error('Error cargando seeds:', err);
    return res.status(500).json({ error: "seeds_failed", message: err.message });
  }
});

app.get("/products", async (req, res) => {
  try {
    const products = await dbService.getAllProducts();
    res.json(products);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "products_failed" });
  }
});

app.get("/health", async (req, res) => {
  try {
    const products = await dbService.getAllProducts();
    res.json({ 
      status: "healthy", 
      environment,
      products_count: products.length 
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ 
      status: "unhealthy", 
      environment,
      error: err.message 
    });
  }
});

// Servir archivos estáticos del frontend con prioridad
app.use('/assets', express.static(path.join(__dirname, 'public/assets')));
app.use(express.static(path.join(__dirname, 'public')));

// Ruta para servir la aplicación React (debe ser la última)
app.get("*", (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

(async () => {
  try {
    console.log("Cargando modelo (Xenova/all-MiniLM-L6-v2)...");
    const t0 = Date.now();
    const pipe = await pipeline("feature-extraction", "Xenova/all-MiniLM-L6-v2");
    extractor = pipe;
    console.log("Modelo listo en", ((Date.now()-t0)/1000).toFixed(1), "s");
    
    console.log(`Entorno: ${environment}`);
    console.log("Servicio de base de datos inicializado");
    
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, ()=>console.log("Mini-RAG http://localhost:"+PORT));
  } catch (e) {
    console.error("Fallo al iniciar:", e);
    process.exit(1);
  }
})();