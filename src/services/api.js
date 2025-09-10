const API_BASE = ''

export const searchProducts = async (query, k = 5) => {
  const response = await fetch(`${API_BASE}/search`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ q: query, k })
  })

  if (!response.ok) {
    throw new Error('Error en la búsqueda')
  }

  const data = await response.json()
  return data.results || []
}

export const addProduct = async (product) => {
  // Si es FormData (con imagen), no añadir Content-Type header
  const isFormData = product instanceof FormData
  
  const options = {
    method: 'POST',
    body: product
  }
  
  // Solo añadir Content-Type si no es FormData
  if (!isFormData) {
    options.headers = {
      'Content-Type': 'application/json',
    }
    options.body = JSON.stringify(product)
  }

  const response = await fetch(`${API_BASE}/add`, options)

  if (!response.ok) {
    throw new Error('Error al añadir producto')
  }

  return response.json()
}

export const updateProduct = async (product) => {
  const response = await fetch(`${API_BASE}/add`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(product)
  })

  if (!response.ok) {
    throw new Error('Error al actualizar producto')
  }

  return response.json()
}

export const getAllProducts = async () => {
  const response = await fetch(`${API_BASE}/products`)
  
  if (!response.ok) {
    throw new Error('Error al obtener productos')
  }

  return response.json()
}

export const rebuildEmbeddings = async () => {
  const response = await fetch(`${API_BASE}/rebuild`, {
    method: 'POST'
  })

  if (!response.ok) {
    throw new Error('Error al recalcular embeddings')
  }

  return response.json()
}

export const setupSystem = async () => {
  const response = await fetch(`${API_BASE}/setup`, {
    method: 'POST'
  })

  if (!response.ok) {
    throw new Error('Error al configurar sistema')
  }

  return response.json()
}
