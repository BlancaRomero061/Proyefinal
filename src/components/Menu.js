import React from 'react';
import menuItems from '../data/menuData.json'; // Importa el archivo JSON
import './Menu.css';

const Menu = () => {
  return (
    <section id="menu" className="menu-section">
      <h2>Nuestro Menú</h2>
      <div className="menu-grid">
        {menuItems.map((item) => (
          <div key={item.id} className="menu-item">
            <h3>{item.name}</h3>
            <p className="price">{item.price}</p>
            <p className="description">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Menu;