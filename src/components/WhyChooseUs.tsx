import { Check, ClipboardList, Shield, MessagesSquare } from 'lucide-react';
import { motion } from 'motion/react';

export default function WhyChooseUs() {
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section className="bg-surface-container-low py-24" id="why-us">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Bento Left Highlight Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4 bg-primary p-8 sm:p-10 rounded-[32px] text-on-primary flex flex-col justify-between shadow-md border border-primary/10"
          >
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-on-primary mb-6 leading-tight">
                Why Patients Choose Dentawell
              </h2>
              <p className="font-sans text-sm sm:text-base text-on-primary-container/90 leading-relaxed mb-8">
                We believe that a visit to the dentist should be stress-free and transparent. Our clinic is built on the pillars of ethics and excellence.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-on-primary/10 border border-on-primary/20 flex items-center justify-center shrink-0">
                  <Check className="w-5 h-5 text-on-primary stroke-[2.5]" />
                </div>
                <span className="font-sans font-bold text-sm">Sterilization Protocols</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-on-primary/10 border border-on-primary/20 flex items-center justify-center shrink-0">
                  <Check className="w-5 h-5 text-on-primary stroke-[2.5]" />
                </div>
                <span className="font-sans font-bold text-sm">Transparent Pricing</span>
              </div>
            </div>
          </motion.div>

          {/* Bento Right Content Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Card 1 */}
            <motion.div
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-surface-container-lowest p-8 rounded-[32px] soft-card-shadow border border-outline-variant/15 hover-lift flex flex-col justify-start"
            >
              <div className="p-3 bg-secondary/5 text-secondary rounded-2xl w-fit mb-4">
                <ClipboardList className="w-7 h-7 stroke-[1.5]" />
              </div>
              <h3 className="font-display text-xl font-bold text-deep-navy mb-2">Painless Procedures</h3>
              <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                We utilize the latest numbing techniques and sedation options to ensure zero discomfort during every treatment.
              </p>
            </motion.div>

            {/* Card 2 */}
            <motion.div
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-surface-container-lowest p-8 rounded-[32px] soft-card-shadow border border-outline-variant/15 hover-lift flex flex-col justify-start"
            >
              <div className="p-3 bg-primary/5 text-primary rounded-2xl w-fit mb-4">
                <Shield className="w-7 h-7 stroke-[1.5]" />
              </div>
              <h3 className="font-display text-xl font-bold text-deep-navy mb-2">Hygiene Standards</h3>
              <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                Multi-level sterilization and disposables for every patient to maintain international safety guidelines.
              </p>
            </motion.div>

            {/* Card 3 (Full-Width on MD/LG grids) */}
            <motion.div
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-surface-container-lowest p-8 rounded-[32px] soft-card-shadow border border-outline-variant/15 hover-lift md:col-span-2 flex flex-col justify-start"
            >
              <div className="p-3 bg-tertiary/5 text-tertiary rounded-2xl w-fit mb-4">
                <MessagesSquare className="w-7 h-7 stroke-[1.5]" />
              </div>
              <h3 className="font-display text-xl font-bold text-deep-navy mb-2">Patient-First Explanations</h3>
              <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                We take the time to walk you through every procedure using intra-oral cameras and X-rays, so you are always in control of your dental health decisions.
              </p>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
