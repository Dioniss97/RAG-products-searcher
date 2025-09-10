import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import ChatPage from './pages/ChatPage'
import ProductsPage from './pages/ProductsPage'
import AddProductPage from './pages/AddProductPage'
import ProductFormPage from './pages/ProductFormPage'

function App() {
  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<ChatPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/add-product" element={<AddProductPage />} />
          <Route path="/edit-product/:id" element={<ProductFormPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
