import PropTypes from 'prop-types'



function DashboardHeader({ title, tagline, navItems }) {
  
    return (
    <header className="header">
      <h1 className="header-title">{title}</h1>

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
}

export default DashboardHeader