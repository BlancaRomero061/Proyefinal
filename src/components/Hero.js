import React from 'react';
import './Hero.css';
import gorditasImage from '../assets/gorditas.jpg'; // Asegúrate de que esta ruta sea correcta

const Hero = () => {
  return (
    <section
      className="hero-section"
      // Usa la variable importada para el estilo en línea
      style={{ backgroundImage: `url(${gorditasImage})` }}
    >
      <div className="hero-content">
        <h1>¡Las mejores gorditas de la ciudad!</h1>
        <p>Ven y disfruta de nuestro sabor tradicional en Gorditas Eloisa.</p>
      </div>
    </section>
  );
};

export default Hero;