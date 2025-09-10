-- Crear tabla de productos
CREATE TABLE IF NOT EXISTS products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    price DECIMAL(10,2),
    description TEXT,
    category VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Crear tabla de embeddings
CREATE TABLE IF NOT EXISTS embeddings (
    id SERIAL PRIMARY KEY,
    product_id INTEGER REFERENCES products(id) ON DELETE CASCADE,
    vector JSONB NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Crear índices para mejor rendimiento
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_embeddings_product_id ON embeddings(product_id);

-- Insertar datos de ejemplo más grandes
INSERT INTO products (name, price, description, category) VALUES
-- MUEBLES
('Mesa de comedor roble 120cm', 199.99, 'Mesa de comedor de roble europeo, acabado natural, ideal para 4-6 personas. Incluye 4 sillas.', 'MUEBLES'),
('Silla tapizada ergonómica', 69.90, 'Silla de oficina con tejido lavable, respaldo ergonómico ajustable, perfecta para largas horas de trabajo.', 'MUEBLES'),
('Sofá 3 plazas moderno', 599.99, 'Sofá moderno con tejido resistente, asientos cómodos, perfecto para salón. Disponible en gris, beige y azul.', 'MUEBLES'),
('Estantería modular 5 estantes', 89.99, 'Estantería modular de madera, 5 estantes ajustables, ideal para libros y decoración. 120cm alto x 80cm ancho.', 'MUEBLES'),
('Armario ropero 3 puertas', 299.99, 'Armario ropero de 3 puertas con espejo, interior organizado con perchas y cajones. 200cm alto x 180cm ancho.', 'MUEBLES'),
('Mesa de centro cristal', 129.99, 'Mesa de centro con marco de metal y cristal templado, diseño moderno y elegante. 60cm diámetro.', 'MUEBLES'),
('Silla de escritorio giratoria', 149.99, 'Silla de oficina giratoria con respaldo alto, reposabrazos ajustables, base de 5 ruedas.', 'MUEBLES'),
('Cama individual con cabecero', 189.99, 'Cama individual de 90cm con cabecero tapizado, estructura de madera maciza, colchón incluido.', 'MUEBLES'),

-- VAJILLA
('Taza de café cerámica 500ml', 9.50, 'Taza de café de cerámica, gran capacidad 500ml, apta para lavavajillas y microondas.', 'VAJILLA'),
('Juego de platos planos 6 uds', 34.99, 'Set de 6 platos planos de porcelana, diseño elegante y duradero, apto para lavavajillas.', 'VAJILLA'),
('Copa de vino cristal fino', 12.50, 'Copa de cristal fino, perfecta para vinos tintos y blancos, capacidad 350ml.', 'VAJILLA'),
('Juego de cubiertos acero 24 piezas', 67.80, '24 piezas de cubiertos de acero inoxidable 18/10, incluye cuchillos, tenedores y cucharas.', 'VAJILLA'),
('Jarra de agua cristal 1L', 15.99, 'Jarra de cristal con tapa hermética, ideal para servir agua en la mesa, capacidad 1 litro.', 'VAJILLA'),
('Set de tazas café 4 uds', 28.50, '4 tazas de café con platos, porcelana de alta calidad, diseño clásico.', 'VAJILLA'),
('Cuchillo cocina profesional', 89.99, 'Cuchillo de cocina profesional de acero inoxidable, mango ergonómico, hoja de 20cm.', 'VAJILLA'),
('Tetera porcelana 1.2L', 45.99, 'Tetera de porcelana con filtro interno, capacidad 1.2 litros, apta para vitrocerámica.', 'VAJILLA'),

-- ILUMINACION
('Lámpara de mesa LED moderna', 29.99, 'Lámpara de mesa LED con 3 niveles de intensidad, luz regulable, perfecta para escritorio.', 'ILUMINACION'),
('Lámpara de pie regulable', 39.90, 'Lámpara de pie con luz cálida regulable, base estable, altura ajustable hasta 160cm.', 'ILUMINACION'),
('Lámpara colgante comedor', 79.99, 'Lámpara colgante para comedor, diseño moderno, luz cálida, diámetro 50cm.', 'ILUMINACION'),
('Lámpara de pared LED', 24.99, 'Lámpara de pared LED, luz blanca y cálida, perfecta para pasillos y habitaciones.', 'ILUMINACION'),
('Lámpara de techo moderna', 59.99, 'Lámpara de techo con diseño moderno, luz LED integrada, diámetro 40cm.', 'ILUMINACION'),
('Lámpara de lectura flexo', 34.99, 'Lámpara de lectura tipo flexo, brazo articulado, luz LED regulable.', 'ILUMINACION'),

-- HOGAR
('Juego de sábanas algodón 100%', 45.50, 'Juego de sábanas 100% algodón egipcio, 300 hilos, suave y transpirable. Incluye sábana bajera y funda.', 'HOGAR'),
('Toallas de baño algodón', 32.99, 'Set de 3 toallas de baño de algodón, absorbentes y suaves, varios colores disponibles.', 'HOGAR'),
('Alfombra persa vintage 2x3m', 129.99, 'Alfombra de lana natural, diseño tradicional persa, medidas 2x3 metros.', 'HOGAR'),
('Cortinas blackout 2 uds', 38.99, 'Cortinas blackout para dormitorio, 100% oscuridad, medidas 140x250cm, 2 unidades.', 'HOGAR'),
('Cojín decorativo 45x45cm', 19.99, 'Cojín decorativo de 45x45cm, relleno de fibra sintética, funda lavable.', 'HOGAR'),
('Manta de sofá 150x200cm', 49.99, 'Manta de sofá suave y cálida, medidas 150x200cm, perfecta para el salón.', 'HOGAR'),

-- DECORACION
('Maceta decorativa cerámica', 18.75, 'Maceta decorativa de cerámica, diseño moderno, ideal para plantas de interior, varios colores.', 'DECORACION'),
('Cuadro abstracto 60x40cm', 89.99, 'Cuadro abstracto moderno, lienzo de alta calidad, marco de madera, 60x40cm.', 'DECORACION'),
('Espejo de pared redondo', 45.99, 'Espejo de pared redondo con marco de metal, diámetro 60cm, perfecto para entrada.', 'DECORACION'),
('Vela aromática vainilla', 12.99, 'Vela aromática de vainilla, 200g, 40 horas de duración, perfecta para relajación.', 'DECORACION'),
('Jarrón de cristal alto', 34.99, 'Jarrón de cristal alto, diseño elegante, perfecto para flores frescas o artificiales.', 'DECORACION'),
('Reloj de pared moderno', 29.99, 'Reloj de pared con diseño moderno, números romanos, diámetro 30cm.', 'DECORACION'),

-- ELECTRONICA
('Cargador inalámbrico 15W', 24.99, 'Cargador inalámbrico rápido 15W, compatible con iPhone y Samsung, LED indicador.', 'ELECTRONICA'),
('Altavoz bluetooth portátil', 79.99, 'Altavoz bluetooth portátil, sonido estéreo, batería de 20 horas, resistente al agua.', 'ELECTRONICA'),
('Auriculares inalámbricos', 89.99, 'Auriculares inalámbricos con cancelación de ruido, batería de 30 horas, estuche de carga.', 'ELECTRONICA'),
('Cable USB-C 2m', 8.99, 'Cable USB-C de alta velocidad, 2 metros de longitud, compatible con todos los dispositivos.', 'ELECTRONICA'),
('Adaptador corriente universal', 19.99, 'Adaptador de corriente universal, múltiples voltajes, perfecto para viajes.', 'ELECTRONICA'),

-- JARDIN
('Maceta exterior grande', 25.99, 'Maceta exterior de plástico resistente, capacidad 20L, ideal para plantas grandes.', 'JARDIN'),
('Regadera plástico 2L', 12.99, 'Regadera de plástico resistente, capacidad 2 litros, boquilla ajustable.', 'JARDIN'),
('Tijeras podar jardín', 18.99, 'Tijeras de podar para jardín, hojas de acero inoxidable, mango ergonómico.', 'JARDIN'),
('Guantes jardinería', 9.99, 'Guantes de jardinería resistentes, talla L, perfectos para trabajos de jardín.', 'JARDIN'),
('Semillas tomate cherry', 4.99, 'Paquete de semillas de tomate cherry, 50 semillas, germinación garantizada.', 'JARDIN'),

-- DEPORTES
('Botella agua deportiva', 15.99, 'Botella de agua deportiva 750ml, acero inoxidable, mantiene temperatura 24h.', 'DEPORTES'),
('Cinta yoga antideslizante', 22.99, 'Cinta de yoga antideslizante, 183x61cm, material ecológico, perfecta para yoga.', 'DEPORTES'),
('Pesas ajustables 2kg', 34.99, 'Pesas ajustables de 2kg, agarre cómodo, perfectas para ejercicios en casa.', 'DEPORTES'),
('Balón fútbol talla 5', 29.99, 'Balón de fútbol talla 5, material sintético resistente, válvula de aire incluida.', 'DEPORTES'),
('Raqueta tenis profesional', 89.99, 'Raqueta de tenis profesional, peso equilibrado, grip cómodo, funda incluida.', 'DEPORTES'),

-- LIBROS
('Libro cocina mediterránea', 24.99, 'Libro de cocina mediterránea, 200 recetas tradicionales, fotos a color, tapa dura.', 'LIBROS'),
('Novela bestseller 2024', 19.99, 'Novela bestseller del año 2024, tapa blanda, 400 páginas, edición especial.', 'LIBROS'),
('Libro autoayuda éxito', 16.99, 'Libro de autoayuda sobre éxito personal, técnicas prácticas, 300 páginas.', 'LIBROS'),
('Enciclopedia historia arte', 49.99, 'Enciclopedia de historia del arte, tapa dura, ilustraciones a color, 500 páginas.', 'LIBROS'),
('Libro jardinería principiantes', 21.99, 'Libro de jardinería para principiantes, guía completa, fotos explicativas.', 'LIBROS'),

-- MASCOTAS
('Comida perro adulto 15kg', 39.99, 'Comida para perro adulto, 15kg, alto contenido en proteínas, sin cereales.', 'MASCOTAS'),
('Arena gatos aglomerante', 18.99, 'Arena para gatos aglomerante, 10kg, control de olores, fácil limpieza.', 'MASCOTAS'),
('Juguete perro pelota', 8.99, 'Juguete para perro tipo pelota, material resistente, perfecto para masticar.', 'MASCOTAS'),
('Cama perro mediano', 29.99, 'Cama para perro tamaño mediano, material suave, fácil de lavar.', 'MASCOTAS'),
('Transportín gato', 45.99, 'Transportín para gato, plástico resistente, ventilación adecuada, fácil limpieza.', 'MASCOTAS'),

-- INFANTIL
('Puzzle 1000 piezas', 14.99, 'Puzzle de 1000 piezas, imagen paisaje montaña, piezas de alta calidad.', 'INFANTIL'),
('Peluche oso grande', 22.99, 'Peluche de oso grande, material suave, 50cm alto, perfecto para niños.', 'INFANTIL'),
('Pinturas acrílicas 12 colores', 16.99, 'Set de pinturas acrílicas 12 colores, no tóxicas, perfectas para manualidades.', 'INFANTIL'),
('Juego construcción bloques', 34.99, 'Juego de construcción con bloques, 200 piezas, estimula creatividad.', 'INFANTIL'),
('Libro cuentos ilustrado', 12.99, 'Libro de cuentos ilustrado, tapa dura, 10 historias clásicas.', 'INFANTIL'),

-- OFICINA
('Organizador escritorio', 19.99, 'Organizador de escritorio, múltiples compartimentos, material plástico resistente.', 'OFICINA'),
('Papel impresora A4 500 hojas', 8.99, 'Papel para impresora A4, 500 hojas, 80g, blanco brillante.', 'OFICINA'),
('Calculadora científica', 24.99, 'Calculadora científica profesional, múltiples funciones, pantalla LCD.', 'OFICINA'),
('Grapadora oficina', 12.99, 'Grapadora de oficina, capacidad 20 hojas, grapas incluidas.', 'OFICINA'),
('Archivador anillas 4cm', 15.99, 'Archivador de anillas 4cm, color azul, etiquetas incluidas.', 'OFICINA');
