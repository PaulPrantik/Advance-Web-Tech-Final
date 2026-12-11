import PropTypes from 'prop-types'
import { useTheme } from '../context/useTheme'
function DashboardHeader({ title, tagline, navItems, favoriteCount }) {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="header">
      <div className="header-top">
        <h1 className="header-title">{title}</h1>
        <div className="header-actions">
          <span className="fav-count">★ Favorites: {favoriteCount}</span>
          <button className="theme-btn" onClick={toggleTheme}>
            {theme === 'light' ? 'Dark mode' : 'Light mode'}
          </button>
        </div>
      </div>
      <p className="header-tagline">{tagline}</p>
      <nav className="header-nav">
        {navItems.map((item) => (
          <a key={item} href="#">
            {item}
          </a>
        ))}
      </nav>
    </header>
  )
}

DashboardHeader.propTypes = {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string.isRequired,
  navItems: PropTypes.arrayOf(PropTypes.string).isRequired,
  favoriteCount: PropTypes.number.isRequired,
}

export default DashboardHeader