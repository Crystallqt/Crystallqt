// Google Calendar API Integration
import { TimeSlot, Appointment, GoogleCalendarEvent } from '../types';
import { BUSINESS_HOURS } from './constants';

declare const gapi: any;

let isGapiInitialized = false;
let isGapiLoaded = false;

/**
 * Initialisiert die Google Calendar API
 */
export const initializeGoogleCalendar = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    if (isGapiInitialized) {
      resolve();
      return;
    }

    // Lade gapi Script wenn noch nicht geladen
    if (!isGapiLoaded) {
      const script = document.createElement('script');
      script.src = 'https://apis.google.com/js/api.js';
      script.async = true;
      script.defer = true;
      script.onload = () => {
        isGapiLoaded = true;
        loadClient();
      };
      script.onerror = () => reject(new Error('Failed to load Google API script'));
      document.body.appendChild(script);
    } else {
      loadClient();
    }

    function loadClient() {
      gapi.load('client', async () => {
        try {
          const apiKey = import.meta.env.VITE_GOOGLE_API_KEY;
          const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

          if (!apiKey || !clientId) {
            console.warn('Google API credentials not configured. Using mock data.');
            isGapiInitialized = true;
            resolve();
            return;
          }

          await gapi.client.init({
            apiKey: apiKey,
            clientId: clientId,
            discoveryDocs: ['https://www.googleapis.com/discovery/v1/apis/calendar/v3/rest'],
            scope: 'https://www.googleapis.com/auth/calendar.readonly'
          });

          isGapiInitialized = true;
          resolve();
        } catch (error) {
          console.error('Error initializing Google Calendar API:', error);
          reject(error);
        }
      });
    }
  });
};

/**
 * Generiert verfügbare Zeitslots für einen Tag
 */
export const generateTimeSlots = (date: Date, bookedSlots: GoogleCalendarEvent[] = []): TimeSlot[] => {
  const slots: TimeSlot[] = [];
  const dayOfWeek = date.getDay();

  // Prüfe ob Tag ausgeschlossen ist (Sonntag)
  if (BUSINESS_HOURS.excludedDays.includes(dayOfWeek)) {
    return slots;
  }

  const startHour = BUSINESS_HOURS.start;
  const endHour = dayOfWeek === 6 ? BUSINESS_HOURS.saturdayEnd : BUSINESS_HOURS.end;
  const slotDuration = BUSINESS_HOURS.slotDuration;

  // Generiere alle möglichen Slots
  for (let hour = startHour; hour < endHour; hour++) {
    for (let minute = 0; minute < 60; minute += slotDuration) {
      const slotStart = new Date(date);
      slotStart.setHours(hour, minute, 0, 0);

      const slotEnd = new Date(slotStart);
      slotEnd.setMinutes(slotEnd.getMinutes() + slotDuration);

      // Prüfe ob Slot noch in Zukunft liegt
      const now = new Date();
      if (slotStart <= now) {
        continue;
      }

      // Prüfe ob Slot verfügbar ist (nicht gebucht)
      const isBooked = bookedSlots.some(event => {
        const eventStart = new Date(event.start.dateTime);
        const eventEnd = new Date(event.end.dateTime);
        return (slotStart >= eventStart && slotStart < eventEnd) ||
               (slotEnd > eventStart && slotEnd <= eventEnd);
      });

      slots.push({
        start: slotStart,
        end: slotEnd,
        available: !isBooked
      });
    }
  }

  return slots;
};

/**
 * Holt gebuchte Events vom Google Calendar
 */
export const getBookedSlots = async (startDate: Date, endDate: Date): Promise<GoogleCalendarEvent[]> => {
  try {
    // Wenn API nicht konfiguriert, Mock-Daten zurückgeben
    if (!import.meta.env.VITE_GOOGLE_API_KEY) {
      return getMockBookedSlots(startDate, endDate);
    }

    if (!isGapiInitialized) {
      await initializeGoogleCalendar();
    }

    const response = await gapi.client.calendar.events.list({
      calendarId: 'primary',
      timeMin: startDate.toISOString(),
      timeMax: endDate.toISOString(),
      showDeleted: false,
      singleEvents: true,
      orderBy: 'startTime'
    });

    return response.result.items || [];
  } catch (error) {
    console.error('Error fetching booked slots:', error);
    return getMockBookedSlots(startDate, endDate);
  }
};

/**
 * Mock-Daten für Development ohne API-Zugriff
 */
const getMockBookedSlots = (startDate: Date, endDate: Date): GoogleCalendarEvent[] => {
  // Simuliere einige gebuchte Termine
  const mockEvents: GoogleCalendarEvent[] = [];
  const currentDate = new Date(startDate);

  while (currentDate <= endDate) {
    // Zufällig einige Slots als gebucht markieren
    if (Math.random() > 0.7 && currentDate.getDay() !== 0) {
      const hour = Math.floor(Math.random() * (BUSINESS_HOURS.end - BUSINESS_HOURS.start)) + BUSINESS_HOURS.start;
      const start = new Date(currentDate);
      start.setHours(hour, 0, 0, 0);
      const end = new Date(start);
      end.setMinutes(end.getMinutes() + 60);

      mockEvents.push({
        id: `mock-${mockEvents.length}`,
        summary: 'Gebucht',
        start: {
          dateTime: start.toISOString(),
          timeZone: 'Europe/Berlin'
        },
        end: {
          dateTime: end.toISOString(),
          timeZone: 'Europe/Berlin'
        },
        status: 'confirmed'
      });
    }
    currentDate.setDate(currentDate.getDate() + 1);
  }

  return mockEvents;
};

/**
 * Bucht einen Termin (erstellt Calendar Event)
 */
export const bookAppointment = async (appointment: Appointment): Promise<boolean> => {
  try {
    // Wenn API nicht konfiguriert, simuliere erfolgreiche Buchung
    if (!import.meta.env.VITE_GOOGLE_API_KEY) {
      console.log('Mock booking:', appointment);
      // In einer echten Anwendung würde hier ein Backend-Call erfolgen
      return new Promise(resolve => setTimeout(() => resolve(true), 1000));
    }

    if (!isGapiInitialized) {
      await initializeGoogleCalendar();
    }

    const event = {
      summary: `${appointment.serviceType} - ${appointment.customerName}`,
      description: `
Kunde: ${appointment.customerName}
Email: ${appointment.customerEmail}
Telefon: ${appointment.customerPhone}
Service: ${appointment.serviceType}
${appointment.notes ? `Notizen: ${appointment.notes}` : ''}
      `.trim(),
      start: {
        dateTime: appointment.timeSlot.start.toISOString(),
        timeZone: 'Europe/Berlin'
      },
      end: {
        dateTime: appointment.timeSlot.end.toISOString(),
        timeZone: 'Europe/Berlin'
      },
      attendees: [
        { email: appointment.customerEmail }
      ],
      reminders: {
        useDefault: false,
        overrides: [
          { method: 'email', minutes: 24 * 60 },
          { method: 'popup', minutes: 60 }
        ]
      }
    };

    await gapi.client.calendar.events.insert({
      calendarId: 'primary',
      resource: event,
      sendUpdates: 'all'
    });

    return true;
  } catch (error) {
    console.error('Error booking appointment:', error);
    throw new Error('Fehler beim Buchen des Termins');
  }
};

/**
 * Validiert eine Email-Adresse
 */
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Sanitiert Benutzereingaben (XSS-Schutz)
 */
export const sanitizeInput = (input: string): string => {
  const div = document.createElement('div');
  div.textContent = input;
  return div.innerHTML;
};
