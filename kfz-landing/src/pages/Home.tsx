import React, { useRef } from 'react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import BookingCalendar from '../components/BookingCalendar';
import About from '../components/About';
import Contact from '../components/Contact';

const Home: React.FC = () => {
  const bookingRef = useRef<HTMLDivElement>(null);

  const scrollToBooking = () => {
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
      const offset = 80; // Header height
      const elementPosition = bookingSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="home-page">
      <Hero onBookingClick={scrollToBooking} />
      <Services />
      <BookingCalendar />
      <About />
      <Contact />
    </div>
  );
};

export default Home;
