import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contacto" className="contact-section">
      <h2>Contáctanos</h2>
      <div className="contact-info">
        <p><strong>Dirección:</strong> Gabino Rutiaga Fierro</p>
        <p><strong>Teléfono:</strong> (618) 145-68-63</p>
        <p><strong>Horario:</strong> Lunes a Sábado de 8:00 AM a 4:00 PM</p>
        <p><strong>Redes Sociales:</strong></p>
        <div className="social-links">
          <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">Facebook</a>
          <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a>
        </div>
      </div>
      <div className="map-container">
        {/* Aquí puedes incrustar un mapa de Google Maps */}
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3762.698772097072!2d-99.16738248512148!3d19.43260848688842!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1f855e7144e51%3A0x6739f5c4f2e5a8f4!2sEl%20Angel%20de%20la%20Independencia!5e0!3m2!1ses-419!2smx!4v1628420959550!5m2!1ses-419!2smx"
          width="100%"
          height="300"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          title="Ubicación de Gorditas Eloisa"
        ></iframe>
      </div>
    </section>
  );
};

export default Contact;