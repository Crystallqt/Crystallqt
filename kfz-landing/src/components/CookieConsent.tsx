import React, { useState, useEffect } from 'react';
import { CookieConsent as CookieConsentType } from '../types';
import { COOKIE_SETTINGS } from '../utils/constants';
import '../styles/CookieConsent.css';

const CookieConsent: React.FC = () => {
  const [showBanner, setShowBanner] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [consent, setConsent] = useState<CookieConsentType>({
    necessary: true,
    analytics: false,
    marketing: false,
    timestamp: new Date()
  });

  useEffect(() => {
    // Prüfe ob bereits ein Consent vorhanden ist
    const savedConsent = localStorage.getItem(COOKIE_SETTINGS.cookieName);
    if (!savedConsent) {
      setShowBanner(true);
    } else {
      const parsed = JSON.parse(savedConsent);
      setConsent(parsed);
    }
  }, []);

  const saveConsent = (consentData: CookieConsentType) => {
    const consentWithTimestamp = {
      ...consentData,
      timestamp: new Date()
    };
    localStorage.setItem(COOKIE_SETTINGS.cookieName, JSON.stringify(consentWithTimestamp));
    setConsent(consentWithTimestamp);
    setShowBanner(false);

    // Hier würden Analytics/Marketing Scripts geladen werden
    if (consentData.analytics) {
      console.log('Analytics aktiviert');
      // z.B. Google Analytics initialisieren
    }
    if (consentData.marketing) {
      console.log('Marketing aktiviert');
      // z.B. Marketing-Pixel laden
    }
  };

  const acceptAll = () => {
    saveConsent({
      necessary: true,
      analytics: true,
      marketing: true,
      timestamp: new Date()
    });
  };

  const acceptNecessary = () => {
    saveConsent({
      necessary: true,
      analytics: false,
      marketing: false,
      timestamp: new Date()
    });
  };

  const saveCustom = () => {
    saveConsent(consent);
  };

  if (!showBanner) {
    return null;
  }

  return (
    <div className="cookie-consent-overlay">
      <div className="cookie-consent-banner">
        <div className="cookie-consent-content">
          <h2>🍪 Cookie-Einstellungen</h2>
          <p>
            Wir verwenden Cookies, um Ihnen die bestmögliche Erfahrung auf unserer Website zu bieten.
            Einige sind für den Betrieb der Seite notwendig, andere helfen uns, diese Website und Ihre
            Erfahrung zu verbessern.
          </p>

          {!showDetails ? (
            <div className="cookie-consent-actions">
              <button
                className="btn btn-secondary"
                onClick={() => setShowDetails(true)}
              >
                Einstellungen anpassen
              </button>
              <button
                className="btn btn-tertiary"
                onClick={acceptNecessary}
              >
                Nur notwendige
              </button>
              <button
                className="btn btn-primary"
                onClick={acceptAll}
              >
                Alle akzeptieren
              </button>
            </div>
          ) : (
            <div className="cookie-consent-details">
              <div className="cookie-category">
                <div className="cookie-category-header">
                  <label>
                    <input
                      type="checkbox"
                      checked={consent.necessary}
                      disabled
                    />
                    <span className="cookie-category-title">
                      Notwendige Cookies
                      <span className="required-badge">Erforderlich</span>
                    </span>
                  </label>
                </div>
                <p className="cookie-category-description">
                  Diese Cookies sind für den Betrieb der Website erforderlich und können nicht
                  deaktiviert werden. Sie werden in der Regel nur als Reaktion auf von Ihnen
                  durchgeführte Aktionen gesetzt.
                </p>
              </div>

              <div className="cookie-category">
                <div className="cookie-category-header">
                  <label>
                    <input
                      type="checkbox"
                      checked={consent.analytics}
                      onChange={(e) => setConsent({ ...consent, analytics: e.target.checked })}
                    />
                    <span className="cookie-category-title">Analyse-Cookies</span>
                  </label>
                </div>
                <p className="cookie-category-description">
                  Diese Cookies ermöglichen es uns, Besuche und Verkehrsquellen zu zählen, damit
                  wir die Leistung unserer Website messen und verbessern können.
                </p>
              </div>

              <div className="cookie-category">
                <div className="cookie-category-header">
                  <label>
                    <input
                      type="checkbox"
                      checked={consent.marketing}
                      onChange={(e) => setConsent({ ...consent, marketing: e.target.checked })}
                    />
                    <span className="cookie-category-title">Marketing-Cookies</span>
                  </label>
                </div>
                <p className="cookie-category-description">
                  Diese Cookies können über unsere Website von unseren Werbepartnern gesetzt werden,
                  um ein Profil Ihrer Interessen zu erstellen.
                </p>
              </div>

              <div className="cookie-consent-actions">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowDetails(false)}
                >
                  Zurück
                </button>
                <button
                  className="btn btn-primary"
                  onClick={saveCustom}
                >
                  Auswahl speichern
                </button>
              </div>

              <div className="cookie-consent-links">
                <a href="/datenschutz">Datenschutzerklärung</a>
                <a href="/impressum">Impressum</a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;
