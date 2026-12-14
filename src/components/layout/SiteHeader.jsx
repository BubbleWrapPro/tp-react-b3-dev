import { Link, NavLink } from 'react-router'

function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="brand" to="/">
        Ghibli
      </Link>
      <nav aria-label="Navigation principale">
        <NavLink to="/catalogue">Films</NavLink>
        <NavLink to="/personnages">Personnages</NavLink>
        <NavLink to="/lieux">Lieux</NavLink>
      </nav>
    </header>
  )
}

export default SiteHeader
