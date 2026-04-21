import { NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { FiSmartphone } from 'react-icons/fi'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/catalog', label: 'Catalog' },
  { to: '/compare', label: 'Compare' },
  { to: '/favorites', label: 'Favorites' },
]

export default function Header() {
  const favoritesCount = useSelector((state) => state.mobiles.favorites.length)

  return (
    <header className="topbar">
      <div className="container topbar-inner">
        <NavLink to="/" className="brand-mark" aria-label="Mobile Hub home">
          <span className="brand-icon" aria-hidden="true">
            <FiSmartphone />
          </span>
          <span>
            Mobile Hub
            <small>Find your next phone faster</small>
          </span>
        </NavLink>

        <nav className="topbar-nav" aria-label="Main">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `nav-link${isActive ? ' nav-link-active' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <p className="favorites-pill" aria-live="polite">
          Favorites {favoritesCount}
        </p>
      </div>
    </header>
  )
}
