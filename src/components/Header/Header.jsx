
import { Link, NavLink } from 'react-router-dom';

export default function Header() {
  return (
    <header className="header" role="banner">
      <Link to="/" className="logo" aria-label="Inicio SAVI">SAVI</Link>
      <nav aria-label="Navegación principal">
        <ul>
          <li><NavLink to="/catalog">Catálogo</NavLink></li>
          <li><NavLink to="/cart">Carrito</NavLink></li>
        </ul>
      </nav>
    </header>
  );
}
