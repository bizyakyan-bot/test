import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { Language, translations } from '../translations';

export const BoutiqueHero: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = translations[lang].hero;
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToAccommodations = () => {
    const elem = document.getElementById('accommodations');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Slow parallax + slight zoom on scroll calculation
  const parallaxOffset = scrollY * 0.35;
  const scaleZoom = 1 + scrollY * 0.0003;

  return (
    <section className="relative w-full h-screen min-h-[700px] flex items-center justify-center overflow-hidden bg-[#1E1E1E]">
      {/* Background Media Container with Parallax & Slow Zoom */}
      <div
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{
          transform: `translate3d(0, ${parallaxOffset}px, 0) scale(${scaleZoom})`,
          transition: 'transform 0.1s linear'
        }}
      >
        <img
          src="/src/assets/images/hero_soca_valley_1791023735237.jpg"
          alt="Soča Valley Emerald River & Julian Alps"
          className="w-full h-full object-cover brightness-[0.75]"
          referrerPolicy="no-referrer"
        />
        {/* Subtle Scrim Overlay (No heavy gradients, pure soft dark scrim for high contrast) */}
        <div className="absolute inset-0 bg-[#1E1E1E]/35" />
      </div>

      {/* Hero Content Layer */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white flex flex-col items-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-xs font-sans font-semibold uppercase tracking-[0.3em] text-[#F7F4EE]/90 mb-6 block"
        >
          SOČA VALLEY · SLOVENIA
        </motion.span>

        {/* Word-by-Word Headline Reveal */}
        <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl font-normal leading-[1.05] tracking-tight mb-8 text-[#F7F4EE]">
          {t.headlineWords.map((word, idx) => (
            <motion.span
              key={idx}
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.2 + idx * 0.12,
                ease: [0.16, 1, 0.3, 1]
              }}
              className="inline-block mr-[0.25em] last:mr-0"
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="font-sans text-base sm:text-xl font-light max-w-2xl text-[#F7F4EE]/90 leading-relaxed mb-10"
        >
          {t.subtitle}
        </motion.p>

        {/* Single CTA Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85 }}
          onClick={scrollToAccommodations}
          className="px-8 py-4 rounded-full bg-[#0F5B4E] hover:bg-[#0c473d] text-white font-sans text-xs font-semibold uppercase tracking-[0.2em] transition-all duration-300 shadow-lg hover:scale-105 active:scale-95"
        >
          {t.cta}
        </motion.button>
      </div>

      {/* Subtle Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        onClick={scrollToAccommodations}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[#F7F4EE]/80 cursor-pointer flex flex-col items-center gap-2 hover:text-white transition-colors"
      >
        <span className="text-[10px] font-sans font-medium uppercase tracking-widest">Explore Stays</span>
        <ArrowDown size={16} className="animate-bounce" />
      </motion.div>
    </section>
  );
};
