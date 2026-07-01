import React, { useState, useEffect } from 'react';
import { Phone, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { contactInfo } from '../data';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.getElementById(targetId);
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
    <>
      <header
        className={`fixed top-0 w-full z-40 transition-all duration-300 border-b ${
          isScrolled
            ? 'bg-surface-warm/95 backdrop-blur-md py-3 shadow-sm border-outline-variant/20'
            : 'bg-surface-warm/90 backdrop-blur-sm py-5 border-transparent'
        }`}
      >
        <div className="flex justify-between items-center px-4 md:px-6 max-w-8xl mx-auto">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => handleScrollTo(e, 'root')}
            className="font-display text-2xl font-extrabold text-primary tracking-tight transition-opacity hover:opacity-90"
          >
            Dentawell
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {['services', 'doctors', 'why-us', 'testimonials', 'contact'].map((item) => (
              <a
                key={item}
                href={`#${item}`}
                onClick={(e) => handleScrollTo(e, item)}
                className="text-on-surface-variant font-sans font-medium text-sm capitalize hover:text-primary transition-colors duration-200"
              >
                {item.replace('-', ' ')}
              </a>
            ))}
          </nav>

          {/* Call and Book Buttons */}
          <div className="hidden sm:flex items-center gap-6">
            <a
              href={contactInfo.phoneRaw}
              className="flex items-center gap-2 text-primary font-bold font-sans text-sm tracking-wide transition-transform hover:scale-[1.03] active:scale-[0.97]"
            >
              <Phone className="w-4 h-4 text-primary" />
              Call Now
            </a>
            <a
              href="#book"
              onClick={(e) => handleScrollTo(e, 'book')}
              className="bg-primary text-on-primary px-6 py-3 rounded-full font-bold font-sans text-xs tracking-wider uppercase transition-all duration-200 hover:bg-primary-container hover:shadow-lg hover:scale-[1.03] active:scale-[0.97]"
            >
              Book Appointment
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex items-center gap-3 md:hidden">
            <a
              href={contactInfo.phoneRaw}
              className="p-2 text-primary transition-transform active:scale-[0.92] block sm:hidden"
            >
              <Phone className="w-5 h-5" />
            </a>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-on-surface hover:text-primary transition-colors duration-200"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[60px] z-30 bg-surface-warm border-b border-outline-variant/30 shadow-xl md:hidden px-6 py-8"
          >
            <nav className="flex flex-col gap-5 mb-8">
              {['services', 'doctors', 'why-us', 'testimonials', 'contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item}`}
                  onClick={(e) => handleScrollTo(e, item)}
                  className="text-on-surface-variant font-sans font-medium text-base capitalize hover:text-primary py-1 transition-colors duration-200"
                >
                  {item.replace('-', ' ')}
                </a>
              ))}
            </nav>
            <div className="flex flex-col gap-4">
              <a
                href={contactInfo.phoneRaw}
                className="flex items-center justify-center gap-3 bg-surface-container/60 text-primary py-3.5 rounded-full font-bold font-sans text-sm"
              >
                <Phone className="w-4 h-4" />
                Call: {contactInfo.phone}
              </a>
              <a
                href="#book"
                onClick={(e) => handleScrollTo(e, 'book')}
                className="bg-primary text-on-primary py-3.5 rounded-full font-bold font-sans text-sm tracking-wide text-center"
              >
                Book Appointment
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
