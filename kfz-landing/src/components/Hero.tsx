import React from 'react';
import { FaCheckCircle, FaClock, FaAward } from 'react-icons/fa';
import '../styles/Hero.css';

interface HeroProps {
  onBookingClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onBookingClick }) => {
  return (
    <section className="hero">
      <div className="hero-background">
        <div className="hero-overlay"></div>
      </div>

      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">
            Ihr zuverlässiger Partner für
            <span className="hero-highlight"> professionelle KFZ-Wartung</span>
          </h1>

          <p className="hero-subtitle">
            Kompetenter Service für alle Marken • Faire Preise • Schnelle Termine
          </p>

          <div className="hero-features">
            <div className="hero-feature">
              <FaCheckCircle className="feature-icon" />
              <span>Meisterbetrieb</span>
            </div>
            <div className="hero-feature">
              <FaClock className="feature-icon" />
              <span>Express-Service</span>
            </div>
            <div className="hero-feature">
              <FaAward className="feature-icon" />
              <span>30+ Jahre Erfahrung</span>
            </div>
          </div>

          <div className="hero-actions">
            <button className="btn btn-primary btn-large" onClick={onBookingClick}>
              Online Termin buchen
            </button>
            <a href="tel:+491234567890" className="btn btn-secondary btn-large">
              Anrufen
            </a>
          </div>

          <div className="hero-trust-badges">
            <div className="trust-badge">
              <span className="badge-number">500+</span>
              <span className="badge-text">Zufriedene Kunden</span>
            </div>
            <div className="trust-badge">
              <span className="badge-number">4.9/5</span>
              <span className="badge-text">Kundenbewertung</span>
            </div>
            <div className="trust-badge">
              <span className="badge-number">24h</span>
              <span className="badge-text">Rückmeldungszeit</span>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-scroll-indicator">
        <div className="scroll-mouse"></div>
      </div>
    </section>
  );
};

export default Hero;
