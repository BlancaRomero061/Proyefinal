import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p>&copy; {new Date().getFullYear()} Gorditas Eloisa. Todos los derechos reservados.</p>
        <p>Diseñado y desarrollado con ❤️</p>
      </div>
    </footer>
  );
};

export default Footer;