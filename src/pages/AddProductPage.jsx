import { useState, useRef } from 'react'
import { Save, Plus, ArrowLeft, Upload, X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { addProduct } from '../services/api'

function AddProductPage() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    price: '',
    desc: '',
    category: ''
  })
  const [selectedImage, setSelectedImage] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState('')
  const fileInputRef = useRef(null)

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
      // Crear FormData para enviar imagen
      const formDataToSend = new FormData()
      formDataToSend.append('id', formData.id)
      formDataToSend.append('name', formData.name)
      formDataToSend.append('price', formData.price || '')
      formDataToSend.append('desc', formData.desc)
      formDataToSend.append('category', formData.category || '')

      // Añadir imagen si existe
      if (selectedImage) {
        formDataToSend.append('image', selectedImage)
      }

      await addProduct(formDataToSend)
      setMessage('Producto añadido correctamente!')
      
      // Limpiar formulario
      setFormData({
        id: '',
        name: '',
        price: '',
        desc: '',
        category: ''
      })
      setSelectedImage(null)
      setImagePreview(null)
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
      
      // Redirigir después de 2 segundos
      setTimeout(() => {
        navigate('/products')
      }, 2000)
      
    } catch (error) {
      console.error('Error:', error)
      setMessage('Error al añadir el producto. Inténtalo de nuevo.')
    } finally {
      setIsLoading(false)
    }
  }

  const generateNextId = () => {
    // Generar un ID basado en la fecha actual
    const nextId = Math.floor(Date.now() / 1000) % 10000
    setFormData(prev => ({ ...prev, id: nextId.toString() }))
  }

  const handleImageSelect = (e) => {
    const file = e.target.files[0]
    if (file) {
      // Validar tipo de archivo
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
      if (!allowedTypes.includes(file.type)) {
        setMessage('Error: Solo se permiten imágenes JPEG, PNG y WebP')
        return
      }

      // Validar tamaño (5MB máximo)
      if (file.size > 5 * 1024 * 1024) {
        setMessage('Error: La imagen debe ser menor a 5MB')
        return
      }

      setSelectedImage(file)
      
      // Crear preview
      const reader = new FileReader()
      reader.onload = (e) => {
        setImagePreview(e.target.result)
      }
      reader.readAsDataURL(file)
      setMessage('')
    }
  }

  const removeImage = () => {
    setSelectedImage(null)
    setImagePreview(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <div className="add-product-page">
      <div className="page-header">
        <button 
          onClick={() => navigate('/products')}
          className="back-button"
        >
          <ArrowLeft size={20} />
          Volver
        </button>
        <h1>Añadir Nuevo Producto</h1>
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
              />
              <button 
                type="button" 
                onClick={generateNextId}
                className="generate-id-btn"
              >
                <Plus size={16} />
                Generar
              </button>
            </div>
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
            <label htmlFor="category">Categoría</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              className="category-select"
            >
              <option value="">Seleccionar categoría</option>
              <option value="Muebles">Muebles</option>
              <option value="Vajilla">Vajilla</option>
              <option value="Electrónica">Electrónica</option>
              <option value="Hogar">Hogar</option>
              <option value="Decoración">Decoración</option>
              <option value="Oficina">Oficina</option>
              <option value="Iluminación">Iluminación</option>
            </select>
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

          <div className="form-group">
            <label htmlFor="image">Imagen del Producto</label>
            <div className="image-upload-container">
              <input
                ref={fileInputRef}
                type="file"
                id="image"
                name="image"
                accept="image/jpeg,image/jpg,image/png,image/webp"
                onChange={handleImageSelect}
                className="image-input"
              />
              <div className="image-upload-area" onClick={() => fileInputRef.current?.click()}>
                {imagePreview ? (
                  <div className="image-preview">
                    <img src={imagePreview} alt="Preview" />
                    <button 
                      type="button" 
                      onClick={(e) => {
                        e.stopPropagation()
                        removeImage()
                      }}
                      className="remove-image-btn"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ) : (
                  <div className="upload-placeholder">
                    <Upload size={32} />
                    <p>Haz clic para subir una imagen</p>
                    <small>JPEG, PNG, WebP • Máx. 5MB • Se recortará a 300x300px</small>
                  </div>
                )}
              </div>
            </div>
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
                  <Save size={20} />
                  Añadir Producto
                </>
              )}
            </button>
          </div>
        </form>

        <div className="form-help">
          <h3>Consejos para añadir productos:</h3>
          <ul>
            <li><strong>ID:</strong> Debe ser único. Puedes usar el botón "Generar" para crear uno automáticamente.</li>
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

export default AddProductPage
