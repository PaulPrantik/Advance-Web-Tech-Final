import PropTypes from 'prop-types'

function DashboardHeader({ title, tagline, navItems, favoriteCount }) {
  return (
    
    <header className="header">
      <div className="header-top">
        <h1 className="header-title">{title}</h1>
        <span className="fav-count">★ Favorites: {favoriteCount}</span>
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