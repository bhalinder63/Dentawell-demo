import { useState } from 'react';
import { Share2, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { doctors } from '../data';

export default function Doctors() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleShare = async (id: string, name: string) => {
    const shareData = {
      title: `Dentawell - ${name}`,
      text: `Highly professional expert dental care by ${name} at Dentawell Clinic, Gurgaon.`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        console.log('Share canceled or failed', err);
      }
    }

    // Fallback: Copy to clipboard
    try {
      await navigator.clipboard.writeText(`${shareData.text} Visit: ${shareData.url}`);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error('Could not copy text: ', err);
    }
  };

  return (
    <section className="py-24 bg-surface-warm" id="doctors">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: -15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-display text-3xl sm:text-4xl font-extrabold text-deep-navy tracking-tight mb-4"
          >
            Meet the Experts
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-sans text-base text-on-surface-variant leading-relaxed"
          >
            A power couple dedicated to dental excellence, combining years of specialized MDS experience.
          </motion.p>
        </div>

        {/* Profiles Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {doctors.map((doctor, index) => (
            <motion.div
              key={doctor.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="flex flex-col sm:flex-row bg-surface-container-lowest rounded-[40px] overflow-hidden soft-card-shadow border border-outline-variant/15 group"
            >
              {/* Doctor Headshot Frame */}
              <div className="sm:w-1/2 h-[320px] sm:h-auto min-h-[280px] overflow-hidden relative">
                <img
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                  alt={`Dr. ${doctor.name} - ${doctor.role} practicing at Dentawell Clinic`}
                  src={doctor.image}
                />
              </div>

              {/* Bio & Details Block */}
              <div className="sm:w-1/2 p-8 flex flex-col justify-between">
                <div>
                  <span className="text-primary font-display font-extrabold text-xs tracking-widest uppercase mb-2 block">
                    {doctor.role}
                  </span>
                  <h3 className="font-display text-2xl font-extrabold text-deep-navy mb-1">
                    {doctor.name}
                  </h3>
                  <p className="text-on-surface-variant font-sans font-semibold text-sm mb-4">
                    {doctor.qualifications}
                  </p>
                  <p className="font-sans text-sm text-on-surface-variant/90 leading-relaxed">
                    {doctor.bio}
                  </p>
                </div>

                {/* Share Button Block */}
                <div className="flex gap-4 mt-6 pt-4 border-t border-outline-variant/10">
                  <button
                    onClick={() => handleShare(doctor.id, doctor.name)}
                    className="relative w-10 h-10 rounded-full border border-outline-variant/50 flex items-center justify-center text-primary bg-transparent hover:bg-primary hover:text-on-primary hover:border-primary transition-all duration-300 focus:outline-none cursor-pointer"
                    title={`Share ${doctor.name}'s profile`}
                  >
                    <AnimatePresence mode="wait">
                      {copiedId === doctor.id ? (
                        <motion.span
                          key="copied"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          exit={{ scale: 0 }}
                        >
                          <Check className="w-4 h-4" />
                        </motion.span>
                      ) : (
                        <motion.span
                          key="share"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          exit={{ scale: 0 }}
                        >
                          <Share2 className="w-4 h-4" />
                        </motion.span>
                      )}
                    </AnimatePresence>

                    {/* Popover feedback */}
                    <AnimatePresence>
                      {copiedId === doctor.id && (
                        <motion.span
                          initial={{ opacity: 0, y: 10, scale: 0.9 }}
                          animate={{ opacity: 1, y: -32, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.9 }}
                          className="absolute bg-deep-navy text-on-primary text-[10px] font-sans font-bold py-1 px-2.5 rounded-md whitespace-nowrap -top-3 left-1/2 -translate-x-1/2 shadow-sm"
                        >
                          Link Copied!
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
