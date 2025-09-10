import { Link, useLocation } from 'react-router-dom'
import { ShoppingCart, MessageCircle, Package } from 'lucide-react'

function Header() {
  const location = useLocation()

  const navItems = [
    { path: '/', label: 'Chat', icon: MessageCircle },
    { path: '/products', label: 'Administrar productos', icon: Package }
  ]

  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <ShoppingCart className="logo-icon" />
          <h1>Asistente de Compras</h1>
        </div>
        
        <nav className="nav">
          {navItems.map(({ path, label, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              className={`nav-link ${location.pathname === path ? 'active' : ''}`}
            >
              <Icon size={20} />
              <span>{label}</span>
            </Link>
          ))}
        </nav>

        <div className="status">
          <span className="status-dot online"></span>
          <span>En línea</span>
        </div>
      </div>
    </header>
  )
}

export default Header
