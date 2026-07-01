import React, { useState } from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { contactInfo } from '../data';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && email.includes('@')) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 4000);
    }
  };

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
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
    <footer className="bg-deep-navy text-on-primary py-20 border-t border-white/[0.05]">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-10">
        
        {/* Info Column */}
        <div className="space-y-6">
          <h2 className="font-display text-2xl font-extrabold text-surface-bright">Dentawell</h2>
          <p className="font-sans text-sm text-surface-bright/70 leading-relaxed">
            Professional dental care you can trust. Redefining dentistry with painless procedures and modern technology in the heart of Gurugram.
          </p>
          <div className="flex gap-4">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/5 hover:bg-primary-fixed hover:text-on-primary-fixed flex items-center justify-center transition-all duration-300"
              aria-label="Facebook Page"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/5 hover:bg-primary-fixed hover:text-on-primary-fixed flex items-center justify-center transition-all duration-300"
              aria-label="Instagram Page"
            >
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-display font-extrabold text-sm text-surface-bright uppercase tracking-wider mb-6">
            Quick Links
          </h3>
          <ul className="space-y-4 font-sans text-sm text-surface-bright/70">
            <li>
              <a
                href="#services"
                onClick={(e) => handleScrollTo(e, 'services')}
                className="hover:text-primary-fixed transition-colors"
              >
                Root Canal Treatment
              </a>
            </li>
            <li>
              <a
                href="#services"
                onClick={(e) => handleScrollTo(e, 'services')}
                className="hover:text-primary-fixed transition-colors"
              >
                Dental Implants
              </a>
            </li>
            <li>
              <a
                href="#services"
                onClick={(e) => handleScrollTo(e, 'services')}
                className="hover:text-primary-fixed transition-colors"
              >
                Cosmetic Dentistry
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-primary-fixed transition-colors">
                Privacy Policy
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Us */}
        <div>
          <h3 className="font-display font-extrabold text-sm text-surface-bright uppercase tracking-wider mb-6">
            Contact Us
          </h3>
          <ul className="space-y-4 font-sans text-sm text-surface-bright/70">
            <li className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-primary-fixed shrink-0" />
              <a href={contactInfo.phoneRaw} className="hover:text-primary-fixed transition-colors">
                {contactInfo.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-primary-fixed shrink-0" />
              <a href={`mailto:${contactInfo.email}`} className="hover:text-primary-fixed transition-colors">
                {contactInfo.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-primary-fixed shrink-0 mt-0.5" />
              <span>30 Bougainvilla Marg, DLF Phase 2, Gurugram</span>
            </li>
          </ul>
        </div>

        {/* Newsletter Signup */}
        <div>
          <h3 className="font-display font-extrabold text-sm text-surface-bright uppercase tracking-wider mb-6">
            Patient Resources
          </h3>
          <p className="font-sans text-sm text-surface-bright/70 mb-4 leading-relaxed">
            Subscribe to our newsletter for oral health tips and updates.
          </p>

          <form onSubmit={handleSubscribe} className="relative space-y-2">
            <div className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className="bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-sm text-surface-bright w-full focus:outline-none focus:border-primary-fixed focus:ring-1 focus:ring-primary-fixed transition-all shadow-sm"
              />
              <button
                type="submit"
                className="bg-primary-fixed text-on-primary-fixed px-5 rounded-xl font-bold font-sans text-sm hover:opacity-90 active:scale-[0.96] transition-all flex items-center justify-center shrink-0 cursor-pointer"
                aria-label="Subscribe"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>

            <AnimatePresence>
              {isSubscribed && (
                <motion.p
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="absolute text-xs text-primary-fixed font-bold"
                >
                  Subscribed successfully! Thank you.
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </div>

      </div>

      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-white/10 text-center">
        <p className="font-sans text-xs sm:text-sm text-surface-bright/50">
          © 2026 Dr. Thakur's Dentawell. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
