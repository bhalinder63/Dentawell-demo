import { Star, Award, GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';

export default function TrustBar() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className="bg-surface-container py-12 border-y border-outline-variant/20">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4 text-center divide-y md:divide-y-0 md:divide-x divide-outline-variant/50"
        >
          {/* Rating */}
          <motion.div variants={itemVariants} className="py-4 md:py-0 flex flex-col items-center justify-center">
            <div className="flex gap-1 mb-2.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-secondary-container text-secondary-container" />
              ))}
            </div>
            <p className="font-display text-2xl font-bold text-deep-navy mb-1">5.0 Rating</p>
            <p className="font-sans text-sm text-on-surface-variant font-medium">
              174+ Genuine Google Reviews
            </p>
          </motion.div>

          {/* MDS Qualification */}
          <motion.div variants={itemVariants} className="py-6 md:py-0 flex flex-col items-center justify-center px-4">
            <Award className="w-9 h-9 text-primary mb-3 stroke-[1.5]" />
            <p className="font-display text-2xl font-bold text-deep-navy mb-1">MDS Qualified</p>
            <p className="font-sans text-sm text-on-surface-variant font-medium">
              Specialized Expert Doctors
            </p>
          </motion.div>

          {/* Excellence */}
          <motion.div variants={itemVariants} className="py-4 md:py-0 flex flex-col items-center justify-center">
            <GraduationCap className="w-10 h-10 text-primary mb-2 stroke-[1.5]" />
            <p className="font-display text-2xl font-bold text-deep-navy mb-1">Years of Excellence</p>
            <p className="font-sans text-sm text-on-surface-variant font-medium">
              Trusted by Thousands in DLF
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
