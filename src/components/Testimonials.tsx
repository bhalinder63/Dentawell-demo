import { Quote, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { testimonials } from '../data';

export default function Testimonials() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <section className="bg-deep-navy py-24 text-on-primary overflow-hidden" id="testimonials">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: -15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-display text-3xl sm:text-4xl font-extrabold text-surface-bright mb-4"
          >
            Stories of Happy Smiles
          </motion.h2>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="flex justify-center gap-1.5"
          >
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-secondary-container text-secondary-container" />
            ))}
          </motion.div>
        </div>

        {/* Testimonials List */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {testimonials.map((test) => (
            <motion.div
              key={test.id}
              variants={itemVariants}
              className="bg-white/[0.04] p-8 rounded-[32px] border border-white/[0.06] backdrop-blur-md relative flex flex-col justify-between hover:bg-white/[0.06] transition-all duration-300 shadow-xl"
            >
              {/* Overlaid Decorative Quote Icon */}
              <Quote className="w-12 h-12 text-primary-fixed/20 absolute -top-4 -left-2 rotate-180" />
              
              <div className="relative z-10 flex-grow mb-8">
                <p className="font-sans italic text-sm sm:text-base text-surface-bright/90 leading-relaxed">
                  "{test.quote}"
                </p>
              </div>

              {/* Patient Badge Block */}
              <div className="relative z-10 flex items-center gap-4 border-t border-white/[0.08] pt-5">
                {/* Custom Avatar Circular Frame */}
                <div
                  className={`w-11 h-11 rounded-full flex items-center justify-center font-display font-extrabold text-base ${
                    test.initial === 'R'
                      ? 'bg-primary text-on-primary'
                      : test.initial === 'P'
                      ? 'bg-secondary-container text-on-secondary'
                      : 'bg-tertiary-container text-on-tertiary'
                  }`}
                >
                  {test.initial}
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-surface-bright">{test.author}</h4>
                  <p className="font-sans text-xs text-surface-bright/60">{test.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
