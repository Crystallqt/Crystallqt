// Konstanten für die KFZ Landing Page

export const COMPANY_INFO = {
  name: 'Auto Service Pro',
  address: 'Musterstraße 123, 12345 Musterstadt',
  phone: '+49 123 456789',
  email: 'info@autoservice-pro.de',
  openingHours: {
    monday: '08:00 - 18:00',
    tuesday: '08:00 - 18:00',
    wednesday: '08:00 - 18:00',
    thursday: '08:00 - 18:00',
    friday: '08:00 - 18:00',
    saturday: '09:00 - 14:00',
    sunday: 'Geschlossen'
  }
};

export const SERVICES = [
  {
    id: 'inspektion',
    title: 'Inspektion & Wartung',
    description: 'Regelmäßige Inspektionen nach Herstellervorgaben für alle Fahrzeugmarken',
    icon: '🔧',
    duration: '60-90 Min'
  },
  {
    id: 'reifen',
    title: 'Reifen & Räder',
    description: 'Reifenwechsel, Einlagerung und professionelle Montage',
    icon: '🛞',
    duration: '30-45 Min'
  },
  {
    id: 'bremsen',
    title: 'Bremsen-Service',
    description: 'Bremsbelag- und Scheibenwechsel, Bremsenprüfung',
    icon: '🚗',
    duration: '45-90 Min'
  },
  {
    id: 'klimaanlage',
    title: 'Klimaanlagen-Service',
    description: 'Klimaanlagen-Wartung, Desinfektion und Befüllung',
    icon: '❄️',
    duration: '30-45 Min'
  },
  {
    id: 'hauptuntersuchung',
    title: 'HU & AU',
    description: 'Hauptuntersuchung und Abgasuntersuchung',
    icon: '✅',
    duration: '45-60 Min'
  },
  {
    id: 'reparatur',
    title: 'Reparaturen',
    description: 'Diagnose und Reparatur aller Fahrzeugschäden',
    icon: '🔨',
    duration: 'Nach Aufwand'
  }
];

// Google Calendar Konfiguration
// WICHTIG: Diese Werte müssen durch echte Werte ersetzt werden!
export const GOOGLE_CALENDAR_CONFIG = {
  apiKey: 'YOUR_GOOGLE_API_KEY', // Wird in .env.local gesetzt
  clientId: 'YOUR_CLIENT_ID.apps.googleusercontent.com', // Wird in .env.local gesetzt
  calendarId: 'primary', // Oder spezifische Calendar ID
  scopes: 'https://www.googleapis.com/auth/calendar.readonly https://www.googleapis.com/auth/calendar.events',
  discoveryDocs: ['https://www.googleapis.com/discovery/v1/apis/calendar/v3/rest']
};

// Arbeitszeiten für Terminbuchung
export const BUSINESS_HOURS = {
  start: 8, // 08:00
  end: 18, // 18:00
  slotDuration: 30, // 30 Minuten pro Slot
  daysInAdvance: 30, // Buchung bis zu 30 Tage im Voraus
  excludedDays: [0], // Sonntag = 0
  saturdayEnd: 14 // Samstag bis 14:00
};

// Cookie-Einstellungen
export const COOKIE_SETTINGS = {
  cookieName: 'kfz-cookie-consent',
  expiryDays: 365
};

// Validierung
export const VALIDATION = {
  minNameLength: 2,
  maxNameLength: 50,
  emailRegex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  phoneRegex: /^[\d\s\-\+\(\)]+$/,
  minPhoneLength: 8
};
