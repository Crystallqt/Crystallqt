import React from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import { COMPANY_INFO } from '../utils/constants';
import '../styles/Contact.css';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Kontakt</h2>
          <p className="section-subtitle">
            Wir sind für Sie da – Kontaktieren Sie uns gerne!
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-info-cards">
            <div className="contact-card">
              <div className="contact-card-icon">
                <FaPhone />
              </div>
              <h3>Telefon</h3>
              <p>Rufen Sie uns an</p>
              <a href={`tel:${COMPANY_INFO.phone}`} className="contact-link">
                {COMPANY_INFO.phone}
              </a>
            </div>

            <div className="contact-card">
              <div className="contact-card-icon">
                <FaEnvelope />
              </div>
              <h3>E-Mail</h3>
              <p>Schreiben Sie uns</p>
              <a href={`mailto:${COMPANY_INFO.email}`} className="contact-link">
                {COMPANY_INFO.email}
              </a>
            </div>

            <div className="contact-card">
              <div className="contact-card-icon">
                <FaMapMarkerAlt />
              </div>
              <h3>Adresse</h3>
              <p>Besuchen Sie uns</p>
              <p className="contact-link">{COMPANY_INFO.address}</p>
            </div>

            <div className="contact-card">
              <div className="contact-card-icon">
                <FaClock />
              </div>
              <h3>Öffnungszeiten</h3>
              <div className="opening-hours-list">
                <p>Mo - Fr: {COMPANY_INFO.openingHours.monday}</p>
                <p>Sa: {COMPANY_INFO.openingHours.saturday}</p>
                <p>So: {COMPANY_INFO.openingHours.sunday}</p>
              </div>
            </div>
          </div>

          <div className="map-container">
            <div className="map-placeholder">
              <FaMapMarkerAlt className="map-icon" />
              <p>Google Maps Integration</p>
              <small>
                Fügen Sie hier Ihre Google Maps Embed URL ein:<br />
                https://www.google.com/maps/embed?pb=...
              </small>
            </div>
            {/* Uncomment and add your Google Maps embed URL:
            <iframe
              src="YOUR_GOOGLE_MAPS_EMBED_URL"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
            */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
