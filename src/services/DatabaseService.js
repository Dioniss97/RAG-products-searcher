// Database Service Factory
class DatabaseServiceFactory {
  static createService(environment) {
    // Usar Qdrant para todos los entornos
    // Es más simple, consistente y especializado en vectores
    return new QdrantService();
  }
}

// Qdrant Vector DB Service (PRODUCTION)
class QdrantService {
  constructor() {
    this.collectionName = 'products';
    this.vectorSize = 384; // Tamaño del embedding de all-MiniLM-L6-v2
    this.client = null;
  }

  async initQdrant() {
    if (!this.client) {
      try {
        const { QdrantClient } = await import('@qdrant/js-client-rest');
        this.client = new QdrantClient({
          url: process.env.VECTOR_DB_URL || 'http://localhost:6333',
          apiKey: process.env.VECTOR_DB_API_KEY
        });
        console.log('Cliente Qdrant inicializado correctamente');
      } catch (error) {
        console.error('Error inicializando Qdrant:', error);
        throw new Error('Qdrant no disponible');
      }
    }
  }

  async ensureCollection() {
    await this.initQdrant();
    try {
      await this.client.getCollection(this.collectionName);
      console.log(`Colección ${this.collectionName} ya existe`);
    } catch (error) {
      // Crear colección si no existe
      console.log(`Creando colección ${this.collectionName}...`);
      await this.client.createCollection(this.collectionName, {
        vectors: {
          size: this.vectorSize,
          distance: 'Cosine'
        }
      });
      console.log(`Colección ${this.collectionName} creada en Qdrant`);
    }
  }

  async getAllProducts() {
    await this.ensureCollection();
    
    const response = await this.client.scroll(this.collectionName, {
      limit: 1000,
      with_payload: true,
      with_vectors: false
    });
    
    return response.points.map(point => ({
      id: point.id,
      name: point.payload.name,
      price: point.payload.price,
      description: point.payload.description,
      category: point.payload.category,
      image: point.payload.image || null
    }));
  }

  async searchProducts(query, k = 5) {
    await this.ensureCollection();
    
    const response = await this.client.search(this.collectionName, {
      vector: query,
      limit: k,
      with_payload: true
    });
    
    return response.map(result => ({
      id: result.id,
      title: result.payload.name,
      price: result.payload.price,
      desc: result.payload.description,
      category: result.payload.category,
      image: result.payload.image || null,
      score: result.score
    }));
  }

  async addProduct(product) {
    await this.ensureCollection();
    
    const { id, name, price, desc, category, embedding, image } = product;
    
    const payload = {
      name,
      price,
      description: desc,
      category
    };
    
    // Añadir imagen si existe
    if (image) {
      payload.image = image;
    }
    
    await this.client.upsert(this.collectionName, {
      points: [{
        id: id,
        vector: embedding,
        payload
      }]
    });
    
    return { ok: true };
  }

  async rebuildEmbeddings(embedText) {
    await this.ensureCollection();
    
    // Obtener productos existentes en Qdrant
    const existingProducts = await this.getAllProducts();
    
    console.log(`Recalculando embeddings para ${existingProducts.length} productos...`);
    
    // Procesar en lotes para mejor rendimiento
    const batchSize = 100;
    for (let i = 0; i < existingProducts.length; i += batchSize) {
      const batch = existingProducts.slice(i, i + batchSize);
      const points = [];
      
      for (const product of batch) {
        const embedding = await embedText(`${product.name}. ${product.description}`);
        points.push({
          id: product.id,
          vector: embedding,
          payload: {
            name: product.name,
            price: product.price,
            description: product.description,
            category: product.category
          }
        });
      }
      
      await this.client.upsert(this.collectionName, { points });
      console.log(`Recalculados ${Math.min(i + batchSize, existingProducts.length)}/${existingProducts.length} productos`);
    }
    
    console.log('Embeddings recalculados en Qdrant');
  }

  async getStats() {
    await this.ensureCollection();
    
    const info = await this.client.getCollection(this.collectionName);
    return {
      vectors_count: info.vectors_count,
      points_count: info.points_count,
      segments_count: info.segments_count
    };
  }
}

export { DatabaseServiceFactory, QdrantService };
