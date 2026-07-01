import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import ServicesGrid from './components/ServicesGrid';
import WhyChooseUs from './components/WhyChooseUs';
import Doctors from './components/Doctors';
import Testimonials from './components/Testimonials';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

export default function App() {
  const [selectedService, setSelectedService] = useState('');

  const handleSelectService = (serviceName: string) => {
    setSelectedService(serviceName);
    
    // Smooth scroll down to booking block with customized offset
    const element = document.getElementById('book');
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="bg-surface-warm text-on-surface font-sans selection:bg-primary-fixed selection:text-on-primary-fixed min-h-screen flex flex-col justify-between antialiased">
      {/* Sticky Header Navigation */}
      <Header />

      {/* Main Sections */}
      <main className="flex-grow">
        <Hero />
        <TrustBar />
        <ServicesGrid onSelectService={handleSelectService} />
        <WhyChooseUs />
        <Doctors />
        <Testimonials />
        <BookingForm selectedService={selectedService} />
      </main>

      {/* Footer Navigation & newsletter */}
      <Footer />

      {/* Floating Action WhatsApp Help */}
      <FloatingWhatsApp />
    </div>
  );
}
