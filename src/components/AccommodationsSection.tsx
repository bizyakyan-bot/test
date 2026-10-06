import React from 'react';
import { motion } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { MapPin, Users, Maximize, ArrowRight, Check } from 'lucide-react';
import { Apartment, apartments } from '../data';
import { Language, translations } from '../translations';

export const AccommodationsSection: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = translations[lang].accommodations;
  const location = useLocation();

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7 }
    }
  };

  return (
    <section id="accommodations" className="py-20 md:py-[120px] px-6 md:px-16 bg-[#F7F4EE]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#0F5B4E] block mb-3">
            {t.title}
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-normal text-[#1E1E1E] leading-tight">
            {t.title}
          </h2>
          <p className="text-[#2D2D2D]/80 font-sans text-base md:text-lg mt-4 font-light leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Accommodations Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {apartments.map((apt) => (
            <motion.div key={apt.id} variants={itemVariants}>
              <Link
                to={`/apartment/${apt.id}`}
                state={{ from: location.pathname }}
                className="group block bg-[#F2EFE9] rounded-2xl overflow-hidden border border-[#E2DDD5] shadow-xs hover:border-[#0F5B4E]/40 transition-colors duration-300 h-full flex flex-col justify-between"
              >
                <div>
                  {/* Image Container with 1.05 Scale on Hover */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#EAE6DF]">
                    <img
                      src={apt.images[0]}
                      alt={apt.name}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 bg-[#0F5B4E] text-white text-[11px] font-medium uppercase tracking-widest px-3 py-1 rounded-full shadow-xs">
                      {apt.location}
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-8">
                    <h3 className="font-serif text-2xl font-normal text-[#1E1E1E] group-hover:text-[#0F5B4E] transition-colors mb-2">
                      {apt.name}
                    </h3>

                    {/* Metadata specs (unboxed clean text) */}
                    <div className="flex items-center gap-3 text-xs text-[#2D2D2D]/70 font-sans mb-4">
                      <span className="flex items-center gap-1">
                        <Maximize size={13} className="text-[#0F5B4E]" /> {apt.size}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="flex items-center gap-1">
                        <Users size={13} className="text-[#0F5B4E]" /> {apt.beds}
                      </span>
                    </div>

                    {/* Key Features List */}
                    <ul className="space-y-2 mb-6">
                      {apt.amenities.slice(0, 4).map((amenity, idx) => (
                        <li key={idx} className="flex items-center text-xs text-[#2D2D2D]/80 font-light">
                          <Check size={14} className="text-[#0F5B4E] mr-2 flex-shrink-0" />
                          <span>{amenity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="px-8 pb-8 pt-4 border-t border-[#E2DDD5] flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-sans font-medium tracking-wider text-[#2D2D2D]/60 block">
                      {t.fromPrice}
                    </span>
                    <span className="font-serif text-2xl font-semibold text-[#0F5B4E]">
                      {apt.price.split(' ')[0]}
                    </span>
                    <span className="text-xs text-[#2D2D2D]/70 font-sans ml-1">
                      /{t.perNight}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0F5B4E] group-hover:translate-x-1 transition-transform">
                    <span>{t.detailsBtn}</span>
                    <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
