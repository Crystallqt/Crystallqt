import React from 'react';
import { SERVICES } from '../utils/constants';
import '../styles/Services.css';

const Services: React.FC = () => {
  return (
    <section id="services" className="services">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Unsere Leistungen</h2>
          <p className="section-subtitle">
            Professioneller Service für Ihr Fahrzeug – Schnell, zuverlässig und transparent
          </p>
        </div>

        <div className="services-grid">
          {SERVICES.map((service) => (
            <div key={service.id} className="service-card">
              <div className="service-icon">
                <span className="icon-emoji">{service.icon}</span>
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <div className="service-duration">
                <span className="duration-label">Dauer:</span>
                <span className="duration-value">{service.duration}</span>
              </div>
              <a href="#booking" className="service-link">
                Termin buchen →
              </a>
            </div>
          ))}
        </div>

        <div className="services-benefits">
          <h3>Warum Auto Service Pro?</h3>
          <div className="benefits-grid">
            <div className="benefit-item">
              <div className="benefit-number">01</div>
              <h4>Transparente Preise</h4>
              <p>Keine versteckten Kosten – Sie erhalten vorab einen detaillierten Kostenvoranschlag</p>
            </div>
            <div className="benefit-item">
              <div className="benefit-number">02</div>
              <h4>Markenunabhängig</h4>
              <p>Wir arbeiten an allen Fahrzeugmarken mit modernster Diagnose-Technologie</p>
            </div>
            <div className="benefit-item">
              <div className="benefit-number">03</div>
              <h4>Originalteile</h4>
              <p>Nur hochwertige Original- und Markenersatzteile für längere Haltbarkeit</p>
            </div>
            <div className="benefit-item">
              <div className="benefit-number">04</div>
              <h4>Garantie</h4>
              <p>24 Monate Garantie auf alle durchgeführten Arbeiten und verbauten Teile</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
