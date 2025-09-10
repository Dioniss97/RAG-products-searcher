import multer from 'multer';
import sharp from 'sharp';
import path from 'path';

// Configurar multer para almacenamiento temporal
const storage = multer.memoryStorage();

// Filtro para validar tipos de imagen
const fileFilter = (req, file, cb) => {
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
  
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Solo se permiten imágenes JPEG, PNG y WebP'), false);
  }
};

// Configurar multer
const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB máximo
  }
});

// Función para procesar y recortar imagen
async function processImage(buffer, options = {}) {
  const {
    width = 300,
    height = 300,
    quality = 80,
    format = 'jpeg'
  } = options;

  try {
    // Procesar imagen con sharp
    const processedImage = await sharp(buffer)
      .resize(width, height, {
        fit: 'cover', // Recortar para mantener proporción
        position: 'center' // Centrar el recorte
      })
      .toFormat(format, { quality })
      .toBuffer();

    // Convertir a base64
    const base64 = `data:image/${format};base64,${processedImage.toString('base64')}`;
    
    return {
      success: true,
      data: base64,
      size: processedImage.length,
      format: format,
      dimensions: { width, height }
    };
  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
}

// Middleware para procesar imagen única
const processSingleImage = async (req, res, next) => {
  try {
    if (!req.file) {
      return next(); // No hay imagen, continuar
    }

    console.log(`Procesando imagen: ${req.file.originalname} (${req.file.size} bytes)`);

    const result = await processImage(req.file.buffer, {
      width: 300,
      height: 300,
      quality: 80,
      format: 'jpeg'
    });

    if (result.success) {
      req.processedImage = result;
      console.log(`Imagen procesada: ${result.size} bytes, ${result.dimensions.width}x${result.dimensions.height}`);
    } else {
      return res.status(400).json({
        error: 'image_processing_failed',
        message: result.error
      });
    }

    next();
  } catch (error) {
    console.error('Error procesando imagen:', error);
    return res.status(500).json({
      error: 'image_processing_error',
      message: error.message
    });
  }
};

export { upload, processImage, processSingleImage };
