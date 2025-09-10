import { useState, useRef, useEffect } from 'react'
import { Send, Bot, User, Star } from 'lucide-react'
import { searchProducts } from '../services/api'

function ChatPage() {
  const [messages, setMessages] = useState([])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)

  const suggestions = [
    "Muebles de comedor",
    "Vajilla y cubertería", 
    "Decoración hogar"
  ]

  useEffect(() => {
    showWelcomeMessage()
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const showWelcomeMessage = () => {
    const welcomeMessage = {
      id: Date.now(),
      type: 'assistant',
      content: `¡Hola! 👋 Soy tu asistente de compras personal. 
        
        Puedo ayudarte a encontrar los productos perfectos para ti. Solo dime qué necesitas, por ejemplo:
        
        • "Necesito muebles para mi comedor"
        • "Busco vajilla elegante"
        • "Quiero decorar mi casa"
        
        ¿En qué puedo ayudarte hoy?`,
      products: null
    }
    setMessages([welcomeMessage])
  }

  const addMessage = (type, content, products = null) => {
    const newMessage = {
      id: Date.now(),
      type,
      content,
      products
    }
    setMessages(prev => [...prev, newMessage])
  }

  const generateAssistantResponse = (userQuery, products) => {
    if (products.length === 0) {
      return `No he encontrado productos que coincidan exactamente con "${userQuery}". ¿Podrías ser más específico o probar con otras palabras clave?`
    }

    const queryLower = userQuery.toLowerCase()
    let response = ''

    if (queryLower.includes('vajilla') || queryLower.includes('taza') || queryLower.includes('copa') || 
        queryLower.includes('plato') || queryLower.includes('cubierto') || queryLower.includes('cuchillo') ||
        queryLower.includes('tenedor') || queryLower.includes('cuchara') || queryLower.includes('vaso') ||
        queryLower.includes('jarra')) {
      response = `¡Perfecto! He encontrado productos de vajilla y cubertería que podrían ser exactamente lo que buscas. `
    } else if (queryLower.includes('comedor') || queryLower.includes('mesa') || queryLower.includes('silla') ||
               queryLower.includes('sofá') || queryLower.includes('mueble')) {
      response = `¡Excelente! He encontrado muebles que podrían ser ideales para tu espacio. `
    } else if (queryLower.includes('lámpara') || queryLower.includes('luz') || queryLower.includes('iluminación') ||
               queryLower.includes('led')) {
      response = `¡Genial! He seleccionado opciones de iluminación que podrían transformar tu espacio. `
    } else if (queryLower.includes('decoración') || queryLower.includes('hogar') || queryLower.includes('casa') ||
               queryLower.includes('maceta') || queryLower.includes('planta') || queryLower.includes('alfombra')) {
      response = `¡Perfecto! He encontrado productos de decoración que podrían darle un toque especial a tu hogar. `
    } else {
      response = `¡Genial! He encontrado algunos productos que podrían interesarte. `
    }

    const topProduct = products[0]
    response += `\n\n**Destacado:** ${topProduct.title} - ${topProduct.price}€\n${topProduct.desc}\n\nHe encontrado ${products.length} productos que podrían ser perfectos para ti. Aquí tienes mis recomendaciones:`

    return response
  }

  const handleSendMessage = async () => {
    const message = inputValue.trim()
    if (!message || isLoading) return

    addMessage('user', message)
    setInputValue('')
    setIsLoading(true)

    try {
      const products = await searchProducts(message)
      const assistantResponse = generateAssistantResponse(message, products)
      addMessage('assistant', assistantResponse, products)
    } catch (error) {
      console.error('Error:', error)
      addMessage('assistant', 'Lo siento, he tenido un problema al buscar productos. ¿Podrías intentarlo de nuevo?')
    } finally {
      setIsLoading(false)
    }
  }

  const handleSuggestionClick = (suggestion) => {
    setInputValue(suggestion)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const formatMessage = (content) => {
    return content
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, '<br>')
  }

  return (
    <div className="chat-page">
      <div className="chat-container">
        <div className="chat-messages">
          {messages.map((message) => (
            <div key={message.id} className={`message ${message.type}`}>
              <div className="message-avatar">
                {message.type === 'user' ? <User size={20} /> : <Bot size={20} />}
              </div>
              <div className="message-content">
                <div 
                  className="message-text"
                  dangerouslySetInnerHTML={{ __html: formatMessage(message.content) }}
                />
                {message.products && message.products.length > 0 && (
                  <div className="products-grid">
                    {message.products.map((product) => (
                      <div key={product.id} className="product-card">
                        <div className="product-header">
                          <div>
                            <div className="product-title">{product.title}</div>
                            <div className="product-price">{product.price}€</div>
                          </div>
                        </div>
                        <div className="product-description">{product.desc}</div>
                        <div className="product-score">
                          <Star size={12} />
                          <span>Relevancia: {(product.score * 100).toFixed(1)}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="message assistant">
              <div className="message-avatar">
                <Bot size={20} />
              </div>
              <div className="message-content">
                <div className="loading-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        
        <div className="chat-input-container">
          <div className="input-wrapper">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="¿Qué estás buscando? Por ejemplo: 'Necesito muebles para mi comedor'"
              disabled={isLoading}
            />
            <button 
              onClick={handleSendMessage}
              disabled={isLoading || !inputValue.trim()}
              className="send-button"
            >
              <Send size={20} />
            </button>
          </div>
          <div className="suggestions">
            {suggestions.map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => handleSuggestionClick(suggestion)}
                className="suggestion-btn"
                disabled={isLoading}
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ChatPage
