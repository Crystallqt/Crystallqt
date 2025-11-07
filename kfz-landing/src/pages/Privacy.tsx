import React, { useEffect } from 'react';
import { COMPANY_INFO } from '../utils/constants';
import '../styles/LegalPages.css';

const Privacy: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="legal-page">
      <div className="container">
        <div className="legal-content">
          <h1>Datenschutzerklärung</h1>
          <p className="last-updated">Stand: Januar 2025</p>

          <section>
            <h2>1. Datenschutz auf einen Blick</h2>
            <h3>Allgemeine Hinweise</h3>
            <p>
              Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren
              personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene
              Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.
            </p>
          </section>

          <section>
            <h2>2. Verantwortliche Stelle</h2>
            <p>Verantwortlich für die Datenverarbeitung auf dieser Website ist:</p>
            <address>
              <strong>{COMPANY_INFO.name}</strong><br />
              {COMPANY_INFO.address}<br />
              Telefon: {COMPANY_INFO.phone}<br />
              E-Mail: {COMPANY_INFO.email}
            </address>
            <p>
              Verantwortliche Stelle ist die natürliche oder juristische Person, die allein oder
              gemeinsam mit anderen über die Zwecke und Mittel der Verarbeitung von personenbezogenen
              Daten (z.B. Namen, E-Mail-Adressen o.Ä.) entscheidet.
            </p>
          </section>

          <section>
            <h2>3. Datenerfassung auf dieser Website</h2>

            <h3>Cookies</h3>
            <p>
              Unsere Internetseiten verwenden so genannte „Cookies". Cookies sind kleine Textdateien
              und richten auf Ihrem Endgerät keinen Schaden an. Sie werden entweder vorübergehend für
              die Dauer einer Sitzung (Session-Cookies) oder dauerhaft (permanente Cookies) auf Ihrem
              Endgerät gespeichert.
            </p>
            <p>
              Sie können Ihren Browser so einstellen, dass Sie über das Setzen von Cookies informiert
              werden und Cookies nur im Einzelfall erlauben, die Annahme von Cookies für bestimmte
              Fälle oder generell ausschließen sowie das automatische Löschen der Cookies beim
              Schließen des Browsers aktivieren.
            </p>

            <h3>Server-Log-Dateien</h3>
            <p>
              Der Provider der Seiten erhebt und speichert automatisch Informationen in so genannten
              Server-Log-Dateien, die Ihr Browser automatisch an uns übermittelt. Dies sind:
            </p>
            <ul>
              <li>Browsertyp und Browserversion</li>
              <li>Verwendetes Betriebssystem</li>
              <li>Referrer URL</li>
              <li>Hostname des zugreifenden Rechners</li>
              <li>Uhrzeit der Serveranfrage</li>
              <li>IP-Adresse</li>
            </ul>
            <p>
              Eine Zusammenführung dieser Daten mit anderen Datenquellen wird nicht vorgenommen.
              Die Erfassung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO.
            </p>

            <h3>Kontaktformular und Terminbuchung</h3>
            <p>
              Wenn Sie uns per Kontaktformular oder Terminbuchung Anfragen zukommen lassen, werden
              Ihre Angaben aus dem Anfrageformular inklusive der von Ihnen dort angegebenen
              Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei
              uns gespeichert.
            </p>
            <p>
              Die Verarbeitung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO,
              sofern Ihre Anfrage mit der Erfüllung eines Vertrags zusammenhängt oder zur Durchführung
              vorvertraglicher Maßnahmen erforderlich ist.
            </p>
          </section>

          <section>
            <h2>4. Google Calendar API</h2>
            <p>
              Diese Website nutzt die Google Calendar API zur Verwaltung und Anzeige von Terminen.
              Bei der Nutzung der Terminbuchungsfunktion werden Ihre Daten (Name, E-Mail, Telefon)
              an Google übermittelt und in einem Google Calendar gespeichert.
            </p>
            <p>
              Die Nutzung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO (Vertragserfüllung).
              Weitere Informationen finden Sie in der Datenschutzerklärung von Google:{' '}
              <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
                https://policies.google.com/privacy
              </a>
            </p>
          </section>

          <section>
            <h2>5. Ihre Rechte</h2>
            <p>Sie haben folgende Rechte:</p>
            <ul>
              <li>Recht auf Auskunft über Ihre gespeicherten personenbezogenen Daten</li>
              <li>Recht auf Berichtigung unrichtiger Daten</li>
              <li>Recht auf Löschung Ihrer Daten</li>
              <li>Recht auf Einschränkung der Verarbeitung</li>
              <li>Recht auf Datenübertragbarkeit</li>
              <li>Recht auf Widerspruch gegen die Verarbeitung</li>
              <li>Recht auf Beschwerde bei einer Aufsichtsbehörde</li>
            </ul>
          </section>

          <section>
            <h2>6. Datensicherheit</h2>
            <p>
              Wir verwenden innerhalb des Website-Besuchs das verbreitete SSL-Verfahren (Secure Socket
              Layer) in Verbindung mit der jeweils höchsten Verschlüsselungsstufe, die von Ihrem
              Browser unterstützt wird. Alle von Ihnen übermittelten persönlichen Daten werden
              verschlüsselt übertragen.
            </p>
          </section>

          <section>
            <h2>7. Änderung der Datenschutzerklärung</h2>
            <p>
              Wir behalten uns vor, diese Datenschutzerklärung anzupassen, damit sie stets den
              aktuellen rechtlichen Anforderungen entspricht oder um Änderungen unserer Leistungen
              in der Datenschutzerklärung umzusetzen.
            </p>
          </section>

          <section>
            <h2>8. Kontakt zum Datenschutz</h2>
            <p>
              Wenn Sie Fragen zum Datenschutz haben, schreiben Sie uns bitte eine E-Mail oder wenden
              Sie sich direkt an die für den Datenschutz verantwortliche Person in unserer Organisation:
            </p>
            <p>
              E-Mail: {COMPANY_INFO.email}<br />
              Telefon: {COMPANY_INFO.phone}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
