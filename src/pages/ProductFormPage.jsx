import { useState, useEffect } from 'react'
import { Save, Plus, ArrowLeft, Edit } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import { addProduct, updateProduct, getAllProducts } from '../services/api'

function ProductFormPage() {
  const navigate = useNavigate()
  const { id } = useParams() // Para obtener el ID si estamos editando
  
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    price: '',
    desc: ''
  })
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [isEditing, setIsEditing] = useState(false)

  useEffect(() => {
    if (id) {
      loadProductForEdit()
    }
  }, [id])

  const loadProductForEdit = async () => {
    try {
      setIsLoading(true)
      const data = await getAllProducts()
      const product = data.products.find(p => p.id === parseInt(id))
      
      if (product) {
        setFormData({
          id: product.id.toString(),
          name: product.name,
          price: product.price ? product.price.toString() : '',
          desc: product.desc
        })
        setIsEditing(true)
      } else {
        setMessage('Producto no encontrado')
        setTimeout(() => navigate('/products'), 2000)
      }
    } catch (error) {
      console.error('Error loading product:', error)
      setMessage('Error al cargar el producto')
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.id || !formData.name || !formData.desc) {
      setMessage('Por favor, completa todos los campos obligatorios')
      return
    }

    setIsLoading(true)
    setMessage('')

    try {
      const product = {
        id: parseInt(formData.id),
        name: formData.name,
        price: formData.price ? parseFloat(formData.price) : null,
        desc: formData.desc
      }

      if (isEditing) {
        await updateProduct(product)
        setMessage('Producto actualizado correctamente!')
      } else {
        await addProduct(product)
        setMessage('Producto añadido correctamente!')
      }
      
      // Redirigir después de 2 segundos
      setTimeout(() => {
        navigate('/products')
      }, 2000)
      
    } catch (error) {
      console.error('Error:', error)
      setMessage(`Error al ${isEditing ? 'actualizar' : 'añadir'} el producto. Inténtalo de nuevo.`)
    } finally {
      setIsLoading(false)
    }
  }

  const generateNextId = () => {
    if (isEditing) return // No generar ID si estamos editando
    
    // Generar un ID basado en la fecha actual
    const nextId = Math.floor(Date.now() / 1000) % 10000
    setFormData(prev => ({ ...prev, id: nextId.toString() }))
  }

  if (isLoading && isEditing) {
    return (
      <div className="product-form-page">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Cargando producto...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="product-form-page">
      <div className="page-header">
        <button 
          onClick={() => navigate('/products')}
          className="back-button"
        >
          <ArrowLeft size={20} />
          Volver
        </button>
        <h1>{isEditing ? 'Editar Producto' : 'Añadir Nuevo Producto'}</h1>
      </div>

      <div className="form-container">
        <form onSubmit={handleSubmit} className="product-form">
          <div className="form-group">
            <label htmlFor="id">ID del Producto *</label>
            <div className="input-with-button">
              <input
                type="number"
                id="id"
                name="id"
                value={formData.id}
                onChange={handleInputChange}
                placeholder="Ej: 16"
                required
                disabled={isEditing} // No permitir cambiar ID al editar
              />
              {!isEditing && (
                <button 
                  type="button" 
                  onClick={generateNextId}
                  className="generate-id-btn"
                >
                  <Plus size={16} />
                  Generar
                </button>
              )}
            </div>
            {isEditing && (
              <small className="form-help-text">El ID no se puede modificar al editar un producto</small>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="name">Nombre del Producto *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Ej: Juego de tazas de porcelana"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="price">Precio (€)</label>
            <input
              type="number"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleInputChange}
              placeholder="Ej: 24.99"
              step="0.01"
              min="0"
            />
          </div>

          <div className="form-group">
            <label htmlFor="desc">Descripción *</label>
            <textarea
              id="desc"
              name="desc"
              value={formData.desc}
              onChange={handleInputChange}
              placeholder="Describe el producto, sus características, materiales, etc."
              rows="4"
              required
            />
          </div>

          {message && (
            <div className={`message ${message.includes('Error') ? 'error' : 'success'}`}>
              {message}
            </div>
          )}

          <div className="form-actions">
            <button
              type="submit"
              disabled={isLoading}
              className="submit-button"
            >
              {isLoading ? (
                <div className="loading-spinner"></div>
              ) : (
                <>
                  {isEditing ? <Edit size={20} /> : <Save size={20} />}
                  {isEditing ? 'Actualizar Producto' : 'Añadir Producto'}
                </>
              )}
            </button>
          </div>
        </form>

        <div className="form-help">
          <h3>Consejos para {isEditing ? 'editar' : 'añadir'} productos:</h3>
          <ul>
            <li><strong>ID:</strong> {isEditing ? 'No se puede modificar al editar.' : 'Debe ser único. Puedes usar el botón "Generar" para crear uno automáticamente.'}</li>
            <li><strong>Nombre:</strong> Sé descriptivo y específico.</li>
            <li><strong>Precio:</strong> Opcional, pero recomendado para mejor experiencia de usuario.</li>
            <li><strong>Descripción:</strong> Incluye características, materiales, usos y beneficios del producto.</li>
          </ul>
          
          <h3>Ejemplos de buenas descripciones:</h3>
          <ul>
            <li>"Set de 6 tazas de porcelana fina, aptas para lavavajillas, diseño elegante con asas ergonómicas."</li>
            <li>"Lámpara de mesa LED con 3 niveles de intensidad, perfecta para escritorio, luz cálida regulable."</li>
            <li>"Sofá de 3 plazas en gris, tejido resistente al desgaste, perfecto para salón, asientos cómodos."</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default ProductFormPage
