import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="logo">
        <Link to="/">Gorditas Eloisa</Link>
      </div>
      <nav className="nav">
        <ul>
          {/* Si el menú está en la HomePage y quieres un scroll, puedes usar un <a> simple o una librería de hash-link */}
          <li><a href="/#menu">Menú</a></li> 
          <li><Link to="/nosotros">Nosotros</Link></li> {/* Este enlace ahora funcionará */}
          <li><Link to="/contacto">Contacto</Link></li> {/* Este enlace ya debería funcionar */}
        </ul>
      </nav>
    </header>
  );
};

export default Header;