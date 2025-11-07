import React from 'react';
import { FaAward, FaUsers, FaTools, FaCertificate } from 'react-icons/fa';
import '../styles/About.css';

const About: React.FC = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Über uns</h2>
          <p className="section-subtitle">
            30 Jahre Erfahrung, Kompetenz und Leidenschaft für Automobile
          </p>
        </div>

        <div className="about-content">
          <div className="about-text">
            <p className="about-intro">
              Seit über 30 Jahren ist Auto Service Pro Ihr zuverlässiger Partner für
              professionelle KFZ-Dienstleistungen. Als familiengeführter Meisterbetrieb
              verbinden wir traditionelles Handwerk mit modernster Technologie.
            </p>

            <div className="about-stats">
              <div className="stat-item">
                <FaAward className="stat-icon" />
                <div className="stat-content">
                  <div className="stat-number">30+</div>
                  <div className="stat-label">Jahre Erfahrung</div>
                </div>
              </div>

              <div className="stat-item">
                <FaUsers className="stat-icon" />
                <div className="stat-content">
                  <div className="stat-number">500+</div>
                  <div className="stat-label">Zufriedene Kunden</div>
                </div>
              </div>

              <div className="stat-item">
                <FaTools className="stat-icon" />
                <div className="stat-content">
                  <div className="stat-number">5000+</div>
                  <div className="stat-label">Reparaturen jährlich</div>
                </div>
              </div>

              <div className="stat-item">
                <FaCertificate className="stat-icon" />
                <div className="stat-content">
                  <div className="stat-number">100%</div>
                  <div className="stat-label">Zertifiziert</div>
                </div>
              </div>
            </div>

            <div className="about-values">
              <h3>Unsere Werte</h3>
              <ul className="values-list">
                <li>
                  <strong>Qualität:</strong> Wir arbeiten ausschließlich mit hochwertigen
                  Original- und Markenersatzteilen
                </li>
                <li>
                  <strong>Transparenz:</strong> Klare Kommunikation und faire Preise ohne
                  versteckte Kosten
                </li>
                <li>
                  <strong>Kompetenz:</strong> Unser Team besteht aus erfahrenen KFZ-Meistern
                  und Mechanikern
                </li>
                <li>
                  <strong>Service:</strong> Ihre Zufriedenheit steht bei uns an erster Stelle
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
