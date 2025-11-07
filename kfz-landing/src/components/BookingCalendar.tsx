import React, { useState, useEffect } from 'react';
import { format, addDays, startOfDay, isSameDay } from 'date-fns';
import { de } from 'date-fns/locale';
import { FaCalendar, FaClock, FaUser, FaEnvelope, FaPhone, FaTools, FaCheckCircle } from 'react-icons/fa';
import { Appointment, TimeSlot } from '../types';
import { SERVICES, VALIDATION, BUSINESS_HOURS } from '../utils/constants';
import {
  initializeGoogleCalendar,
  getBookedSlots,
  generateTimeSlots,
  bookAppointment,
  sanitizeInput
} from '../utils/calendarApi';
import '../styles/BookingCalendar.css';

const BookingCalendar: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);
  const [availableSlots, setAvailableSlots] = useState<TimeSlot[]>([]);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<'date' | 'time' | 'form' | 'success'>('date');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    serviceType: '',
    notes: ''
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Generiere verfügbare Daten für die nächsten 30 Tage
  const availableDates = Array.from({ length: BUSINESS_HOURS.daysInAdvance }, (_, i) => {
    const date = addDays(new Date(), i + 1);
    return startOfDay(date);
  }).filter(date => !BUSINESS_HOURS.excludedDays.includes(date.getDay()));

  useEffect(() => {
    initializeGoogleCalendar().catch(console.error);
  }, []);

  useEffect(() => {
    if (selectedDate) {
      loadAvailableSlots(selectedDate);
    }
  }, [selectedDate]);

  const loadAvailableSlots = async (date: Date) => {
    setLoading(true);
    try {
      const startOfDay = new Date(date);
      startOfDay.setHours(0, 0, 0, 0);
      const endOfDay = new Date(date);
      endOfDay.setHours(23, 59, 59, 999);

      const bookedSlots = await getBookedSlots(startOfDay, endOfDay);
      const slots = generateTimeSlots(date, bookedSlots);
      setAvailableSlots(slots);
    } catch (error) {
      console.error('Error loading slots:', error);
      setAvailableSlots([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    setSelectedSlot(null);
    setStep('time');
  };

  const handleSlotSelect = (slot: TimeSlot) => {
    if (slot.available) {
      setSelectedSlot(slot);
      setStep('form');
    }
  };

  const validateForm = (): boolean => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.name || formData.name.length < VALIDATION.minNameLength) {
      newErrors.name = `Name muss mindestens ${VALIDATION.minNameLength} Zeichen lang sein`;
    }

    if (!VALIDATION.emailRegex.test(formData.email)) {
      newErrors.email = 'Bitte geben Sie eine gültige E-Mail-Adresse ein';
    }

    if (!VALIDATION.phoneRegex.test(formData.phone) || formData.phone.length < VALIDATION.minPhoneLength) {
      newErrors.phone = 'Bitte geben Sie eine gültige Telefonnummer ein';
    }

    if (!formData.serviceType) {
      newErrors.serviceType = 'Bitte wählen Sie eine Dienstleistung aus';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm() || !selectedDate || !selectedSlot) {
      return;
    }

    setIsSubmitting(true);

    try {
      const appointment: Appointment = {
        customerName: sanitizeInput(formData.name),
        customerEmail: sanitizeInput(formData.email),
        customerPhone: sanitizeInput(formData.phone),
        serviceType: formData.serviceType,
        date: selectedDate,
        timeSlot: selectedSlot,
        notes: formData.notes ? sanitizeInput(formData.notes) : undefined
      };

      await bookAppointment(appointment);
      setStep('success');
    } catch (error) {
      console.error('Booking error:', error);
      alert('Es ist ein Fehler beim Buchen aufgetreten. Bitte versuchen Sie es erneut oder kontaktieren Sie uns telefonisch.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetBooking = () => {
    setSelectedDate(null);
    setSelectedSlot(null);
    setFormData({ name: '', email: '', phone: '', serviceType: '', notes: '' });
    setErrors({});
    setStep('date');
  };

  return (
    <section id="booking" className="booking-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Online Termin buchen</h2>
          <p className="section-subtitle">
            Wählen Sie Ihren Wunschtermin und buchen Sie direkt online
          </p>
        </div>

        <div className="booking-container">
          {/* Step Indicator */}
          <div className="booking-steps">
            <div className={`step ${step === 'date' ? 'active' : ''} ${selectedDate ? 'completed' : ''}`}>
              <div className="step-icon"><FaCalendar /></div>
              <div className="step-text">Datum wählen</div>
            </div>
            <div className="step-connector"></div>
            <div className={`step ${step === 'time' ? 'active' : ''} ${selectedSlot ? 'completed' : ''}`}>
              <div className="step-icon"><FaClock /></div>
              <div className="step-text">Uhrzeit wählen</div>
            </div>
            <div className="step-connector"></div>
            <div className={`step ${step === 'form' || step === 'success' ? 'active' : ''} ${step === 'success' ? 'completed' : ''}`}>
              <div className="step-icon"><FaUser /></div>
              <div className="step-text">Daten eingeben</div>
            </div>
          </div>

          {/* Date Selection */}
          {step === 'date' && (
            <div className="booking-step-content">
              <h3>Wählen Sie ein Datum</h3>
              <div className="date-grid">
                {availableDates.slice(0, 14).map((date, index) => (
                  <button
                    key={index}
                    className={`date-card ${selectedDate && isSameDay(date, selectedDate) ? 'selected' : ''}`}
                    onClick={() => handleDateSelect(date)}
                  >
                    <div className="date-day">{format(date, 'EEE', { locale: de })}</div>
                    <div className="date-number">{format(date, 'd')}</div>
                    <div className="date-month">{format(date, 'MMM', { locale: de })}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Time Selection */}
          {step === 'time' && selectedDate && (
            <div className="booking-step-content">
              <div className="step-header-with-back">
                <button className="btn-back" onClick={() => setStep('date')}>← Zurück</button>
                <h3>Verfügbare Zeiten am {format(selectedDate, 'dd. MMMM yyyy', { locale: de })}</h3>
              </div>

              {loading ? (
                <div className="loading">Lade verfügbare Zeiten...</div>
              ) : availableSlots.length === 0 ? (
                <div className="no-slots">
                  <p>Leider sind an diesem Tag keine Termine verfügbar.</p>
                  <button className="btn btn-secondary" onClick={() => setStep('date')}>
                    Anderes Datum wählen
                  </button>
                </div>
              ) : (
                <div className="time-grid">
                  {availableSlots.map((slot, index) => (
                    <button
                      key={index}
                      className={`time-card ${!slot.available ? 'unavailable' : ''} ${selectedSlot === slot ? 'selected' : ''}`}
                      onClick={() => handleSlotSelect(slot)}
                      disabled={!slot.available}
                    >
                      {format(slot.start, 'HH:mm')} - {format(slot.end, 'HH:mm')}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Form */}
          {step === 'form' && selectedDate && selectedSlot && (
            <div className="booking-step-content">
              <div className="step-header-with-back">
                <button className="btn-back" onClick={() => setStep('time')}>← Zurück</button>
                <h3>Ihre Kontaktdaten</h3>
              </div>

              <div className="booking-summary">
                <p><strong>Termin:</strong> {format(selectedDate, 'dd. MMMM yyyy', { locale: de })}</p>
                <p><strong>Uhrzeit:</strong> {format(selectedSlot.start, 'HH:mm')} - {format(selectedSlot.end, 'HH:mm')}</p>
              </div>

              <form onSubmit={handleSubmit} className="booking-form">
                <div className="form-group">
                  <label htmlFor="name">
                    <FaUser /> Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={errors.name ? 'error' : ''}
                    required
                  />
                  {errors.name && <span className="error-message">{errors.name}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="email">
                    <FaEnvelope /> E-Mail *
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={errors.email ? 'error' : ''}
                    required
                  />
                  {errors.email && <span className="error-message">{errors.email}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="phone">
                    <FaPhone /> Telefon *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className={errors.phone ? 'error' : ''}
                    required
                  />
                  {errors.phone && <span className="error-message">{errors.phone}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="serviceType">
                    <FaTools /> Dienstleistung *
                  </label>
                  <select
                    id="serviceType"
                    value={formData.serviceType}
                    onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                    className={errors.serviceType ? 'error' : ''}
                    required
                  >
                    <option value="">Bitte wählen...</option>
                    {SERVICES.map((service) => (
                      <option key={service.id} value={service.title}>
                        {service.title} ({service.duration})
                      </option>
                    ))}
                  </select>
                  {errors.serviceType && <span className="error-message">{errors.serviceType}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="notes">Anmerkungen (optional)</label>
                  <textarea
                    id="notes"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    rows={4}
                    placeholder="Besondere Wünsche oder Anmerkungen..."
                  />
                </div>

                <div className="form-privacy">
                  <p className="privacy-text">
                    Mit dem Absenden bestätigen Sie, dass Sie unsere{' '}
                    <a href="/datenschutz" target="_blank">Datenschutzerklärung</a> gelesen haben
                    und mit der Verarbeitung Ihrer Daten einverstanden sind.
                  </p>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary btn-large"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Wird gebucht...' : 'Verbindlich buchen'}
                </button>
              </form>
            </div>
          )}

          {/* Success */}
          {step === 'success' && (
            <div className="booking-step-content success-content">
              <div className="success-icon">
                <FaCheckCircle />
              </div>
              <h3>Termin erfolgreich gebucht!</h3>
              <p>
                Vielen Dank! Ihre Terminbuchung wurde erfolgreich übermittelt.
                Sie erhalten in Kürze eine Bestätigungs-E-Mail an {formData.email}.
              </p>
              <div className="booking-summary">
                <p><strong>Termin:</strong> {selectedDate && format(selectedDate, 'dd. MMMM yyyy', { locale: de })}</p>
                <p><strong>Uhrzeit:</strong> {selectedSlot && `${format(selectedSlot.start, 'HH:mm')} - ${format(selectedSlot.end, 'HH:mm')}`}</p>
                <p><strong>Service:</strong> {formData.serviceType}</p>
              </div>
              <button className="btn btn-primary" onClick={resetBooking}>
                Weiteren Termin buchen
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default BookingCalendar;
