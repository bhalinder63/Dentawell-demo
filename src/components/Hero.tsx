import { ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  const handleScrollTo = (targetId: string) => {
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
    <section className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24 bg-surface-warm">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Hero Copy */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="z-10 text-center lg:text-left"
        >
          {/* Tagline Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-success-mint text-primary font-bold text-xs tracking-wide uppercase mb-6 shadow-sm border border-primary/5">
            <ShieldCheck className="w-4 h-4 text-primary" />
            <span>Advanced Clinical Excellence in Gurugram</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-deep-navy tracking-tight leading-tight mb-6">
            Painless Dentistry for a <span className="text-primary relative inline-block">Brighter Smile</span>
          </h1>

          <p className="font-sans text-lg text-on-surface-variant leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0">
            Experience compassionate care with Dr. Suyash and Dr. Swati Thakur. We combine state-of-the-art technology with a gentle touch to redefine your dental journey.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
            <button
              onClick={() => handleScrollTo('book')}
              className="w-full sm:w-auto bg-secondary-container text-on-secondary px-8 py-4 rounded-full font-bold text-sm tracking-wide shadow-md hover:bg-secondary hover:shadow-xl hover:scale-[1.03] transition-all duration-300"
            >
              Book Your Visit
            </button>
            <button
              onClick={() => handleScrollTo('services')}
              className="w-full sm:w-auto px-8 py-4 rounded-full border-2 border-primary text-primary font-bold text-sm tracking-wide bg-transparent hover:bg-primary-container/10 active:scale-[0.98] transition-all duration-300"
            >
              View Services
            </button>
          </div>
        </motion.div>

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="relative group w-full max-w-lg mx-auto lg:max-w-none"
        >
          {/* Ambient colored backdrop offset */}
          <div className="absolute inset-0 bg-primary/10 rounded-[40px] rotate-3 -z-10 group-hover:rotate-1 transition-transform duration-500"></div>
          
          <div className="overflow-hidden rounded-[40px] soft-card-shadow border border-outline-variant/10">
            <img
              referrerPolicy="no-referrer"
              className="w-full h-[380px] sm:h-[480px] object-cover hover:scale-[1.03] transition-transform duration-700"
              alt="A luxurious dental clinic interior with warm lighting, high-end ergonomic treatment chairs, and professional medical equipment in Gurugram."
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDiT1mvMlr0Tv9NMo8P1a0IU-f7SDNS3m8eZDPkUWmiSkAClP_s0t5MW_J-fiXGY3dEsOpbirV2I3l4XJKYJLxMVaqfrhnEQneGbexz2xYX7BI5IP7imxuAuke7qO__KKapgUtZpSgf4W7DFwdJAbjdHNFx2B9bv7RDroSVQqTN0nIOb6PGNfXqwVkzF4pcnFgvLvIGyPd38-Io_Y27k7FVENYyfza_OFxannz0eNUiJCNKghto428Yk1ucjOAKBW83PChw3gb5PBaC"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
