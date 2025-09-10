import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Plus, Search, RefreshCw, Star, Edit } from 'lucide-react'
import { getAllProducts, rebuildEmbeddings } from '../services/api'

function ProductsPage() {
  const navigate = useNavigate()
  const [products, setProducts] = useState([])
  const [filteredProducts, setFilteredProducts] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [isRebuilding, setIsRebuilding] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    loadProducts()
  }, [])

  useEffect(() => {
    filterProducts()
  }, [searchTerm, products])

  const loadProducts = async () => {
    try {
      setIsLoading(true)
      const data = await getAllProducts()
      setProducts(data || [])
    } catch (error) {
      console.error('Error loading products:', error)
      setMessage('Error al cargar los productos')
    } finally {
      setIsLoading(false)
    }
  }

  const filterProducts = () => {
    if (!searchTerm.trim()) {
      setFilteredProducts(products)
      return
    }

    const filtered = products.filter(product =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.desc.toLowerCase().includes(searchTerm.toLowerCase())
    )
    setFilteredProducts(filtered)
  }

  const handleRebuildEmbeddings = async () => {
    try {
      setIsRebuilding(true)
      setMessage('')
      await rebuildEmbeddings()
      setMessage('Embeddings recalculados correctamente!')
    } catch (error) {
      console.error('Error rebuilding embeddings:', error)
      setMessage('Error al recalcular embeddings')
    } finally {
      setIsRebuilding(false)
    }
  }

  const getCategoryColor = (product) => {
    const name = product.name.toLowerCase()
    const desc = product.desc.toLowerCase()
    
    if (name.includes('vajilla') || name.includes('taza') || name.includes('copa') || 
        name.includes('plato') || name.includes('cubierto') || name.includes('cuchillo') ||
        desc.includes('vajilla') || desc.includes('taza') || desc.includes('copa')) {
      return 'vajilla'
    } else if (name.includes('mesa') || name.includes('silla') || name.includes('sofá') ||
               desc.includes('mesa') || desc.includes('silla') || desc.includes('sofá')) {
      return 'muebles'
    } else if (name.includes('lámpara') || name.includes('luz') || name.includes('led') ||
               desc.includes('lámpara') || desc.includes('luz') || desc.includes('led')) {
      return 'iluminacion'
    } else if (name.includes('sábana') || name.includes('alfombra') ||
               desc.includes('sábana') || desc.includes('alfombra')) {
      return 'hogar'
    } else {
      return 'otros'
    }
  }

  const getCategoryLabel = (color) => {
    const labels = {
      vajilla: 'Vajilla',
      muebles: 'Muebles',
      iluminacion: 'Iluminación',
      hogar: 'Hogar',
      otros: 'Otros'
    }
    return labels[color] || 'Otros'
  }

  if (isLoading) {
    return (
      <div className="products-page">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Cargando productos...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="products-page">
      <div className="page-header">
        <h1>Gestión de Productos</h1>
        <div className="header-actions">
          <button
            onClick={handleRebuildEmbeddings}
            disabled={isRebuilding}
            className="rebuild-button"
          >
            <RefreshCw size={20} className={isRebuilding ? 'spinning' : ''} />
            {isRebuilding ? 'Recalculando...' : 'Recalcular Embeddings'}
          </button>
          <Link to="/add-product" className="add-button">
            <Plus size={20} />
            Añadir Producto
          </Link>
        </div>
      </div>

      {message && (
        <div className={`message ${message.includes('Error') ? 'error' : 'success'}`}>
          {message}
        </div>
      )}

      <div className="search-container">
        <div className="search-input-wrapper">
          <Search size={20} className="search-icon" />
          <input
            type="text"
            placeholder="Buscar productos por nombre o descripción..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <div className="search-stats">
          {filteredProducts.length} de {products.length} productos
        </div>
      </div>

      <div className="products-grid">
        {filteredProducts.map((product) => {
          const categoryColor = getCategoryColor(product)
          return (
            <div key={product.id} className="product-card">
              <div className="product-header">
                <div className="product-info">
                  <div className="product-title">{product.name}</div>
                  <div className="product-price">
                    {product.price ? `${product.price}€` : 'Precio no disponible'}
                  </div>
                </div>
                <div className={`category-badge ${categoryColor}`}>
                  {getCategoryLabel(categoryColor)}
                </div>
              </div>
              
              <div className="product-description">{product.desc}</div>
              
              <div className="product-footer">
                <div className="product-id">ID: {product.id}</div>
                <div className="product-actions">
                  <button 
                    className="edit-button"
                    onClick={() => navigate(`/edit-product/${product.id}`)}
                  >
                    <Edit size={16} />
                    Editar
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {filteredProducts.length === 0 && !isLoading && (
        <div className="empty-state">
          <p>No se encontraron productos que coincidan con tu búsqueda.</p>
          <Link to="/add-product" className="add-button">
            <Plus size={20} />
            Añadir Primer Producto
          </Link>
        </div>
      )}
    </div>
  )
}

export default ProductsPage
