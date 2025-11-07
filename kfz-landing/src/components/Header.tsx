import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaCar, FaBars, FaTimes, FaPhone, FaClock } from 'react-icons/fa';
import { COMPANY_INFO } from '../utils/constants';
import '../styles/Header.css';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Schließe Mobile-Menu bei Route-Wechsel
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const scrollToSection = (sectionId: string) => {
    if (location.pathname !== '/') {
      window.location.href = `/#${sectionId}`;
      return;
    }

    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80; // Header-Höhe
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-top">
        <div className="container">
          <div className="header-top-content">
            <div className="header-contact-info">
              <a href={`tel:${COMPANY_INFO.phone}`} className="header-info-item">
                <FaPhone /> {COMPANY_INFO.phone}
              </a>
              <span className="header-info-item">
                <FaClock /> Mo-Fr: {COMPANY_INFO.openingHours.monday}
              </span>
            </div>
          </div>
        </div>
      </div>

      <nav className="header-nav">
        <div className="container">
          <div className="nav-content">
            <Link to="/" className="logo">
              <FaCar className="logo-icon" />
              <span className="logo-text">{COMPANY_INFO.name}</span>
            </Link>

            <button
              className="mobile-menu-toggle"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Menu"
            >
              {isMenuOpen ? <FaTimes /> : <FaBars />}
            </button>

            <ul className={`nav-menu ${isMenuOpen ? 'open' : ''}`}>
              <li>
                <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
                  Home
                </Link>
              </li>
              <li>
                <button onClick={() => scrollToSection('services')} className="nav-link-button">
                  Leistungen
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('booking')} className="nav-link-button">
                  Termin buchen
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('about')} className="nav-link-button">
                  Über uns
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('contact')} className="nav-link-button">
                  Kontakt
                </button>
              </li>
              <li className="mobile-only">
                <Link to="/datenschutz">Datenschutz</Link>
              </li>
              <li className="mobile-only">
                <Link to="/impressum">Impressum</Link>
              </li>
              <li className="cta-item">
                <button
                  onClick={() => scrollToSection('booking')}
                  className="btn btn-primary"
                >
                  Jetzt Termin buchen
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
