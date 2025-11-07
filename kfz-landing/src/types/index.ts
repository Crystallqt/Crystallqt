// TypeScript Interfaces für die KFZ Landing Page

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  duration: string;
}

export interface TimeSlot {
  start: Date;
  end: Date;
  available: boolean;
}

export interface Appointment {
  id?: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  serviceType: string;
  date: Date;
  timeSlot: TimeSlot;
  notes?: string;
}

export interface CookieConsent {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
  timestamp: Date;
}

export interface GoogleCalendarEvent {
  id: string;
  summary: string;
  start: {
    dateTime: string;
    timeZone: string;
  };
  end: {
    dateTime: string;
    timeZone: string;
  };
  status: string;
}
