import React, { useState, useEffect } from 'react';
import { MapPin, Clock, CalendarCheck2, ChevronDown, CheckCircle, RefreshCw, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { contactInfo } from '../data';

interface BookingFormProps {
  selectedService: string;
}

export default function BookingForm({ selectedService }: BookingFormProps) {
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [service, setService] = useState('Select a service');
  const [error, setError] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<{
    bookingId: string;
    fullName: string;
    phoneNumber: string;
    preferredDate: string;
    service: string;
  } | null>(null);

  // Auto-set the dropdown service when the parent triggers a selection change
  useEffect(() => {
    if (selectedService && selectedService !== '') {
      setService(selectedService);
    }
  }, [selectedService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validation
    if (!fullName.trim()) {
      setError('Please enter your full name');
      return;
    }
    if (!phoneNumber.trim()) {
      setError('Please enter your phone number');
      return;
    }
    
    // Check if valid phone number format (basic check)
    const phoneRegex = /^[+]?[0-9\s-]{10,15}$/;
    if (!phoneRegex.test(phoneNumber.replace(/\s+/g, ''))) {
      setError('Please enter a valid phone number (at least 10 digits)');
      return;
    }

    if (!preferredDate) {
      setError('Please pick a preferred date');
      return;
    }

    const selectedDate = new Date(preferredDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selectedDate < today) {
      setError('Please select a current or future date');
      return;
    }

    if (service === 'Select a service') {
      setError('Please choose a dental service');
      return;
    }

    // Success response - generate confirmation ID
    const randomNum = Math.floor(10000 + Math.random() * 90000);
    const confirmId = `DENTA-${randomNum}`;

    const newBooking = {
      bookingId: confirmId,
      fullName,
      phoneNumber,
      preferredDate,
      service,
    };

    // Save to localStorage so users can see active requests on reload if they want
    localStorage.setItem('dentawell_last_booking', JSON.stringify(newBooking));

    setSuccessData(newBooking);
  };

  const handleResetForm = () => {
    setFullName('');
    setPhoneNumber('');
    setPreferredDate('');
    setService('Select a service');
    setSuccessData(null);
    setError(null);
  };

  return (
    <section className="py-24 bg-surface-warm" id="book">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-surface-container-lowest rounded-[48px] soft-card-shadow overflow-hidden grid grid-cols-1 lg:grid-cols-2 border border-outline-variant/15">
          
          {/* Booking Form Layout */}
          <div className="p-8 sm:p-12 md:p-16 flex flex-col justify-center">
            <AnimatePresence mode="wait">
              {!successData ? (
                <motion.div
                  key="form-view"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-deep-navy mb-3">
                    Request an Appointment
                  </h2>
                  <p className="font-sans text-sm sm:text-base text-on-surface-variant mb-8">
                    Select a convenient time, and our team will call you back to confirm.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Error Notice */}
                    {error && (
                      <div className="bg-red-50 text-red-700 text-xs font-bold font-sans p-3.5 rounded-xl border border-red-100">
                        {error}
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Name input */}
                      <div>
                        <label className="block font-sans font-bold text-xs tracking-wider text-deep-navy uppercase mb-2">
                          Full Name
                        </label>
                        <input
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="John Doe"
                          className="w-full px-5 py-3.5 rounded-xl border border-outline-variant/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary h-[52px] transition-all bg-white font-sans text-sm text-on-surface shadow-sm"
                        />
                      </div>

                      {/* Phone input */}
                      <div>
                        <label className="block font-sans font-bold text-xs tracking-wider text-deep-navy uppercase mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value)}
                          placeholder="+91 98765 43210"
                          className="w-full px-5 py-3.5 rounded-xl border border-outline-variant/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary h-[52px] transition-all bg-white font-sans text-sm text-on-surface shadow-sm"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Date Input */}
                      <div>
                        <label className="block font-sans font-bold text-xs tracking-wider text-deep-navy uppercase mb-2">
                          Preferred Date
                        </label>
                        <input
                          type="date"
                          value={preferredDate}
                          onChange={(e) => setPreferredDate(e.target.value)}
                          className="w-full px-5 py-3.5 rounded-xl border border-outline-variant/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary h-[52px] transition-all bg-white font-sans text-sm text-on-surface shadow-sm"
                        />
                      </div>

                      {/* Service Dropdown */}
                      <div>
                        <label className="block font-sans font-bold text-xs tracking-wider text-deep-navy uppercase mb-2">
                          Service
                        </label>
                        <div className="relative">
                          <select
                            value={service}
                            onChange={(e) => setService(e.target.value)}
                            className="w-full px-5 py-3.5 rounded-xl border border-outline-variant/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary h-[52px] transition-all bg-white font-sans text-sm text-on-surface shadow-sm appearance-none pr-10"
                          >
                            <option value="Select a service">Select a service</option>
                            <option value="Root Canal Treatment">Root Canal</option>
                            <option value="Dental Implants">Dental Implants</option>
                            <option value="Cosmetic Dentistry">Cosmetic Checkup</option>
                            <option value="Wisdom Tooth Extraction">Wisdom Extraction</option>
                            <option value="Scaling & Polishing">Scaling & Polishing</option>
                            <option value="Cavity Fillings">Cavity Fillings</option>
                          </select>
                          <ChevronDown className="w-4 h-4 text-on-surface-variant absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-primary text-on-primary py-4.5 rounded-xl font-bold font-sans text-sm tracking-wide shadow-md hover:bg-primary-container hover:shadow-xl hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 cursor-pointer"
                    >
                      Confirm Request
                    </button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="success-receipt"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="text-center py-6"
                >
                  <div className="w-16 h-16 bg-success-mint rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-8 h-8 text-primary stroke-[2.2]" />
                  </div>

                  <h2 className="font-display text-3xl font-extrabold text-deep-navy mb-2">
                    Request Received!
                  </h2>
                  <p className="font-sans text-sm text-on-surface-variant max-w-sm mx-auto mb-8">
                    Your appointment request has been submitted successfully. Our coordinator will call you shortly.
                  </p>

                  {/* Receipt Frame */}
                  <div className="bg-surface-container-low p-6 rounded-3xl border border-outline-variant/40 text-left max-w-md mx-auto mb-8 font-sans space-y-3.5 shadow-sm">
                    <div className="flex justify-between items-center pb-3 border-b border-outline-variant/40">
                      <span className="text-xs text-on-surface-variant font-bold uppercase tracking-wider">
                        Receipt Number
                      </span>
                      <span className="font-mono text-sm font-extrabold text-primary">
                        {successData.bookingId}
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-xs">
                      <span className="text-on-surface-variant">Patient Name</span>
                      <span className="font-semibold text-deep-navy">{successData.fullName}</span>
                    </div>

                    <div className="flex justify-between items-center text-xs">
                      <span className="text-on-surface-variant">Phone Contact</span>
                      <span className="font-semibold text-deep-navy">{successData.phoneNumber}</span>
                    </div>

                    <div className="flex justify-between items-center text-xs">
                      <span className="text-on-surface-variant">Scheduled Date</span>
                      <span className="font-semibold text-deep-navy">
                        {new Date(successData.preferredDate).toLocaleDateString('en-US', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-xs">
                      <span className="text-on-surface-variant">Selected Treatment</span>
                      <span className="font-semibold text-deep-navy">{successData.service}</span>
                    </div>

                    <div className="flex justify-between items-center text-xs pb-1">
                      <span className="text-on-surface-variant">Booking Status</span>
                      <span className="bg-success-mint text-primary text-[10px] font-bold px-2 py-0.5 rounded-full border border-primary/10">
                        Awaiting Confirmation
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center gap-3 justify-center max-w-md mx-auto">
                    <button
                      onClick={handleResetForm}
                      className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-primary text-primary font-bold text-xs tracking-wider uppercase bg-transparent hover:bg-primary-container/10 transition-all duration-300 focus:outline-none cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      New Appointment
                    </button>
                    <a
                      href={`https://calendar.google.com/calendar/render?action=TEMPLATE&text=Dentawell+Dental+Appointment&dates=${successData.preferredDate.replace(/-/g, '')}/${successData.preferredDate.replace(/-/g, '')}&details=Requested+treatment:+${encodeURIComponent(successData.service)}&location=Dentawell+Clinic,+DLF+Phase+2,+Gurugram`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-primary text-on-primary font-bold text-xs tracking-wider uppercase hover:bg-primary-container shadow-md hover:shadow-lg transition-all duration-300 focus:outline-none cursor-pointer"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      Add to Calendar
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Map and Clinical Information Block */}
          <div className="relative bg-surface-container-high h-[400px] lg:h-auto min-h-[440px] flex flex-col justify-end">
            {/* Background Graphic Map */}
            <div className="absolute inset-0 z-0">
              <div
                className="w-full h-full bg-cover bg-center transition-all duration-500 hover:scale-[1.01]"
                aria-label="A clinical map of DLF Phase 2 Gurugram showing clinic location on Bougainvilla Marg"
                style={{ backgroundImage: `url('${contactInfo.mapUrl}')` }}
              ></div>
            </div>

            {/* Float details panel on top of Map */}
            <div className="relative bottom-0 left-0 right-0 bg-surface-container-lowest/95 backdrop-blur-md p-6 sm:p-8 m-4 sm:m-6 rounded-[28px] shadow-xl z-10 border border-white/40">
              <h3 className="font-display text-xl font-extrabold text-deep-navy mb-4">
                Visit Our Clinic
              </h3>
              <div className="space-y-4">
                {/* Location */}
                <div className="flex items-start gap-3.5">
                  <div className="p-1.5 bg-primary/5 text-primary rounded-lg shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <p className="font-sans text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    {contactInfo.address}
                  </p>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-3.5 border-t border-outline-variant/10 pt-4">
                  <div className="p-1.5 bg-primary/5 text-primary rounded-lg shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div className="font-sans text-xs sm:text-sm text-on-surface-variant">
                    <p className="font-extrabold text-deep-navy mb-1">
                      {contactInfo.hours.weekdays}
                    </p>
                    <p className="opacity-80">
                      {contactInfo.hours.sunday}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
