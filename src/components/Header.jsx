import { NavLink } from 'react-router-dom'

function Header() {
  return (
    <header className="site-header">
      <NavLink to="/" className="brand">
        <span className="brand-decoration">✿</span>

        <span className="brand-name">
          Seuss Treasury
        </span>
      </NavLink>

      <nav className="navigation" aria-label="Main navigation">
        <NavLink to="/" end>
          Books
        </NavLink>

        <NavLink to="/quotes">
          Quotes
        </NavLink>
      </nav>
    </header>
  )
}

export default Header