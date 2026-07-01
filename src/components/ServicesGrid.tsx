import React from 'react';
import { Activity, Sparkles, Smile, Zap, Droplet, ShieldCheck, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { services } from '../data';

interface ServicesGridProps {
  onSelectService: (serviceName: string) => void;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Activity,
  Sparkles,
  Smile,
  Zap,
  Droplet,
  ShieldCheck,
};

export default function ServicesGrid({ onSelectService }: ServicesGridProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  return (
    <section className="py-24 bg-surface-warm" id="services">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Block */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: -15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-display text-3xl sm:text-4xl font-extrabold text-deep-navy tracking-tight mb-4"
          >
            Our Premium Services
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-sans text-base text-on-surface-variant leading-relaxed"
          >
            Providing a comprehensive range of dental solutions with a focus on patient comfort and clinical precision.
          </motion.p>
        </div>

        {/* Grid List */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service) => {
            const IconComponent = iconMap[service.iconName] || Activity;
            return (
              <motion.div
                key={service.id}
                variants={cardVariants}
                className="bg-surface-container-lowest p-8 rounded-3xl soft-card-shadow border border-outline-variant/15 hover-lift group flex flex-col justify-between"
              >
                <div>
                  {/* Icon Frame */}
                  <div className="w-14 h-14 bg-success-mint text-primary rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:bg-primary group-hover:text-on-primary shadow-sm">
                    <IconComponent className="w-6 h-6 stroke-[1.75]" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-deep-navy mb-3">
                    {service.title}
                  </h3>
                  <p className="font-sans text-sm text-on-surface-variant leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                <button
                  onClick={() => onSelectService(service.title)}
                  className="text-primary font-bold text-sm inline-flex items-center gap-2 hover:gap-3 transition-all duration-200 mt-auto cursor-pointer focus:outline-none"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4 text-primary transition-transform duration-200" />
                </button>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
