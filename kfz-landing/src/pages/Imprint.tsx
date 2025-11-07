import React, { useEffect } from 'react';
import { COMPANY_INFO } from '../utils/constants';
import '../styles/LegalPages.css';

const Imprint: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="legal-page">
      <div className="container">
        <div className="legal-content">
          <h1>Impressum</h1>

          <section>
            <h2>Angaben gemäß § 5 TMG</h2>
            <address>
              <strong>{COMPANY_INFO.name}</strong><br />
              {COMPANY_INFO.address}
            </address>
          </section>

          <section>
            <h2>Kontakt</h2>
            <p>
              Telefon: {COMPANY_INFO.phone}<br />
              E-Mail: {COMPANY_INFO.email}
            </p>
          </section>

          <section>
            <h2>Vertreten durch</h2>
            <p>
              Geschäftsführer: Max Mustermann<br />
              <small>(Bitte durch echte Daten ersetzen)</small>
            </p>
          </section>

          <section>
            <h2>Registereintrag</h2>
            <p>
              Eintragung im Handelsregister<br />
              Registergericht: Amtsgericht Musterstadt<br />
              Registernummer: HRB 12345<br />
              <small>(Bitte durch echte Daten ersetzen)</small>
            </p>
          </section>

          <section>
            <h2>Umsatzsteuer-ID</h2>
            <p>
              Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:<br />
              DE123456789<br />
              <small>(Bitte durch echte USt-IdNr. ersetzen)</small>
            </p>
          </section>

          <section>
            <h2>Berufsbezeichnung</h2>
            <p>
              KFZ-Meisterbetrieb<br />
              Zuständige Kammer: Handwerkskammer Musterstadt<br />
              Verliehen in: Deutschland
            </p>
          </section>

          <section>
            <h2>Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV</h2>
            <address>
              Max Mustermann<br />
              {COMPANY_INFO.address}<br />
              <small>(Bitte durch echte Daten ersetzen)</small>
            </address>
          </section>

          <section>
            <h2>Haftungsausschluss</h2>

            <h3>Haftung für Inhalte</h3>
            <p>
              Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten
              nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als
              Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde
              Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige
              Tätigkeit hinweisen.
            </p>

            <h3>Haftung für Links</h3>
            <p>
              Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen
              Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen.
              Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der
              Seiten verantwortlich.
            </p>

            <h3>Urheberrecht</h3>
            <p>
              Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen
              dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art
              der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen
              Zustimmung des jeweiligen Autors bzw. Erstellers.
            </p>
          </section>

          <section>
            <h2>Streitschlichtung</h2>
            <p>
              Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:{' '}
              <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer">
                https://ec.europa.eu/consumers/odr
              </a>
            </p>
            <p>
              Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
              Verbraucherschlichtungsstelle teilzunehmen.
            </p>
          </section>

          <div className="legal-note">
            <p>
              <strong>Hinweis:</strong> Dieses Impressum ist ein Muster und muss mit Ihren echten
              Unternehmensdaten ausgefüllt werden. Bitte konsultieren Sie einen Rechtsanwalt für
              rechtssichere Formulierungen.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Imprint;
