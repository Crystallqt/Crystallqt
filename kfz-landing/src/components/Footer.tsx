import React from 'react';
import { Link } from 'react-router-dom';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaFacebook, FaInstagram, FaLinkedin } from 'react-icons/fa';
import { COMPANY_INFO } from '../utils/constants';
import '../styles/Footer.css';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          {/* Kontakt */}
          <div className="footer-section">
            <h3>Kontakt</h3>
            <ul className="footer-links">
              <li>
                <FaMapMarkerAlt />
                <span>{COMPANY_INFO.address}</span>
              </li>
              <li>
                <FaPhone />
                <a href={`tel:${COMPANY_INFO.phone}`}>{COMPANY_INFO.phone}</a>
              </li>
              <li>
                <FaEnvelope />
                <a href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a>
              </li>
            </ul>
          </div>

          {/* Öffnungszeiten */}
          <div className="footer-section">
            <h3>Öffnungszeiten</h3>
            <ul className="footer-links opening-hours">
              <li>
                <FaClock />
                <div>
                  <div>Mo - Fr: {COMPANY_INFO.openingHours.monday}</div>
                  <div>Sa: {COMPANY_INFO.openingHours.saturday}</div>
                  <div>So: {COMPANY_INFO.openingHours.sunday}</div>
                </div>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><a href="/#services">Leistungen</a></li>
              <li><a href="/#booking">Termin buchen</a></li>
              <li><a href="/#about">Über uns</a></li>
              <li><a href="/#contact">Kontakt</a></li>
            </ul>
          </div>

          {/* Social & Legal */}
          <div className="footer-section">
            <h3>Folgen Sie uns</h3>
            <div className="social-links">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <FaFacebook />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <FaInstagram />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <FaLinkedin />
              </a>
            </div>
            <div className="legal-links">
              <Link to="/datenschutz">Datenschutz</Link>
              <Link to="/impressum">Impressum</Link>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {currentYear} {COMPANY_INFO.name}. Alle Rechte vorbehalten.</p>
          <p className="footer-tagline">Ihr vertrauensvoller Partner für KFZ-Service</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
