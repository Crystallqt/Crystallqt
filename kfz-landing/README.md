# 🚗 KFZ Landing Page - Auto Service Pro

Eine moderne, DSGVO-konforme React-Landing Page für KFZ-Betriebe mit integrierter Google Calendar Terminbuchung.

## ✨ Features

- ✅ **Moderne React-Architektur** mit TypeScript und Vite
- ✅ **DSGVO-konform** mit Cookie-Consent-Management
- ✅ **Mobile-First Design** - vollständig responsive
- ✅ **Google Calendar Integration** für Online-Terminbuchung
- ✅ **Professionelles Design** nach Branchenstandards 2025
- ✅ **Performance-optimiert** mit schnellen Ladezeiten
- ✅ **Sicher** mit Input-Sanitization und XSS-Schutz
- ✅ **Accessibility** - barrierefrei und SEO-optimiert

## 🎨 Komponenten

### Hauptkomponenten
- **Header**: Sticky Navigation mit Mobile-Menu
- **Hero**: Eindrucksvolle Einstiegssektion mit CTAs
- **Services**: Übersicht der KFZ-Dienstleistungen
- **BookingCalendar**: Interaktive Terminbuchung mit Google Calendar
- **About**: Über uns Sektion mit Statistiken
- **Contact**: Kontaktinformationen und Karte
- **Footer**: Umfangreicher Footer mit Links
- **CookieConsent**: DSGVO-konforme Cookie-Verwaltung

### Seiten
- **Home** (`/`): Hauptseite mit allen Komponenten
- **Datenschutz** (`/datenschutz`): DSGVO-konforme Datenschutzerklärung
- **Impressum** (`/impressum`): Rechtliche Angaben

## 🚀 Installation & Setup

### Voraussetzungen
- Node.js (v18 oder höher)
- npm oder yarn
- Google Cloud Account (für Calendar API)

### 1. Repository klonen
```bash
git clone <repository-url>
cd kfz-landing
```

### 2. Dependencies installieren
```bash
npm install
```

### 3. Google Calendar API einrichten

#### 3.1 Google Cloud Project erstellen
1. Gehen Sie zu [Google Cloud Console](https://console.cloud.google.com)
2. Erstellen Sie ein neues Projekt oder wählen Sie ein bestehendes
3. Aktivieren Sie die **Google Calendar API**

#### 3.2 OAuth 2.0 Credentials erstellen
1. Navigieren Sie zu "APIs & Services" > "Credentials"
2. Klicken Sie auf "Create Credentials" > "OAuth client ID"
3. Wählen Sie "Web application"
4. Fügen Sie autorisierte JavaScript-Origins hinzu:
   - `http://localhost:5173` (für Entwicklung)
   - Ihre Produktions-URL
5. Fügen Sie autorisierte Redirect-URIs hinzu
6. Speichern und notieren Sie:
   - Client-ID
   - API-Key (unter "API Keys" erstellen)

#### 3.3 Environment-Variablen konfigurieren
```bash
# Kopieren Sie die Beispiel-Datei
cp .env.example .env.local

# Bearbeiten Sie .env.local und fügen Sie Ihre Credentials ein
```

Beispiel `.env.local`:
```env
VITE_GOOGLE_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
VITE_GOOGLE_CLIENT_ID=123456789-xxxxxxxxxxxxxxxxxxxxxxxx.apps.googleusercontent.com
```

### 4. Anwendung starten
```bash
npm run dev
```

Die Anwendung läuft jetzt auf `http://localhost:5173`

## 🏗️ Build für Produktion

```bash
# Build erstellen
npm run build

# Preview des Production-Builds
npm run preview
```

Die Build-Dateien befinden sich im `dist/` Ordner.

## 📁 Projektstruktur

```
kfz-landing/
├── src/
│   ├── components/          # React-Komponenten
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── Services.tsx
│   │   ├── BookingCalendar.tsx
│   │   ├── About.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   └── CookieConsent.tsx
│   ├── pages/              # Seiten-Komponenten
│   │   ├── Home.tsx
│   │   ├── Privacy.tsx
│   │   └── Imprint.tsx
│   ├── styles/             # CSS-Dateien
│   │   ├── index.css       # Globale Styles
│   │   └── ...             # Component-Styles
│   ├── types/              # TypeScript-Typen
│   │   └── index.ts
│   ├── utils/              # Utility-Funktionen
│   │   ├── constants.ts
│   │   └── calendarApi.ts
│   ├── App.tsx             # Haupt-App-Komponente
│   └── main.tsx            # Entry Point
├── .env.example            # Environment-Variablen Template
├── package.json
└── README.md
```

## ⚙️ Konfiguration

### Unternehmensdaten anpassen

Bearbeiten Sie `src/utils/constants.ts`:

```typescript
export const COMPANY_INFO = {
  name: 'Ihr Firmenname',
  address: 'Ihre Adresse',
  phone: '+49 ...',
  email: 'ihre@email.de',
  // ...
};
```

### Dienstleistungen anpassen

Bearbeiten Sie das `SERVICES` Array in `src/utils/constants.ts`:

```typescript
export const SERVICES = [
  {
    id: 'inspektion',
    title: 'Ihre Dienstleistung',
    description: 'Beschreibung...',
    icon: '🔧',
    duration: '60 Min'
  },
  // ...
];
```

### Farben und Design anpassen

Die Design-Variablen befinden sich in `src/styles/index.css`:

```css
:root {
  --primary-color: #0066cc;
  --secondary-color: #ff6b35;
  /* ... */
}
```

## 🔒 DSGVO & Datenschutz

Die Landing Page ist DSGVO-konform und beinhaltet:

- ✅ Cookie-Consent-Banner mit granularen Einstellungen
- ✅ Datenschutzerklärung-Seite
- ✅ Impressum-Seite
- ✅ Sichere Datenübertragung
- ✅ Input-Sanitization gegen XSS

**Wichtig**:
- Passen Sie die Datenschutzerklärung und das Impressum mit Ihren echten Daten an
- Konsultieren Sie einen Rechtsanwalt für rechtssichere Texte
- Die Vorlagen sind nur Beispiele!

## 📱 Mobile Optimierung

Die Seite ist vollständig responsive und optimiert für:
- 📱 Mobile (< 480px)
- 📱 Tablet (480px - 768px)
- 💻 Desktop (> 768px)

## 🧪 Testing

```bash
# Linting
npm run lint

# Type-Check
npm run type-check
```

## 🚀 Deployment

### Vercel (empfohlen)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod
```

### Andere Hosting-Provider
Laden Sie den Inhalt des `dist/` Ordners nach dem Build hoch.

**Wichtig**: Vergessen Sie nicht, die Environment-Variablen auf Ihrem Hosting-Provider zu setzen!

## 🐛 Troubleshooting

### Google Calendar funktioniert nicht
- Prüfen Sie, ob die API-Keys korrekt in `.env.local` gesetzt sind
- Stellen Sie sicher, dass die Google Calendar API aktiviert ist
- Prüfen Sie die Browser-Console auf Fehler
- Verifizieren Sie, dass Ihre Domain in den OAuth-Settings autorisiert ist

### Build-Fehler
```bash
# Cache leeren und neu installieren
rm -rf node_modules package-lock.json
npm install
npm run build
```

## 📄 Lizenz

Dieses Projekt ist für kommerzielle Nutzung durch den Auftraggeber lizenziert.

## 🤝 Support

Bei Fragen oder Problemen erstellen Sie bitte ein Issue im Repository.

## 🎯 Nächste Schritte

1. ✅ Unternehmensdaten in `constants.ts` anpassen
2. ✅ Google Calendar API konfigurieren
3. ✅ Datenschutz & Impressum mit echten Daten füllen
4. ✅ Design-Farben anpassen (optional)
5. ✅ Logo hinzufügen (optional)
6. ✅ Google Maps einbinden (optional)
7. ✅ Deployment durchführen

---

**Entwickelt mit ❤️ und React**
