import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Navigation, ExternalLink, Compass } from 'lucide-react';
import { Language, translations } from '../translations';

export const LocationMapSection: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = translations[lang].location;

  return (
    <section id="location" className="py-20 md:py-[120px] px-6 md:px-16 bg-[#F7F4EE] border-t border-[#E2DDD5]">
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

        {/* Grid Layout */}
        <div className="grid lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Column: Distances & Locations Table */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="bg-[#F2EFE9] p-8 rounded-2xl border border-[#E2DDD5]">
              <h3 className="font-serif text-2xl font-normal text-[#1E1E1E] mb-6 flex items-center gap-2">
                <Navigation size={20} className="text-[#0F5B4E]" />
                {t.mapLabel}
              </h3>
              
              <div className="space-y-4">
                {t.distances.map((item, idx) => (
                  <div 
                    key={idx}
                    className="flex items-center justify-between py-3 border-b border-[#E2DDD5] last:border-b-0 text-sm"
                  >
                    <span className="font-sans font-medium text-[#1E1E1E] flex items-center gap-2">
                      <MapPin size={14} className="text-[#0F5B4E] flex-shrink-0" />
                      {item.name}
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#0F5B4E] bg-[#0F5B4E]/10 px-3 py-1 rounded-full whitespace-nowrap">
                      {item.dist}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Address & Directions Card */}
            <div className="bg-[#0F5B4E] text-white p-8 rounded-2xl flex flex-col justify-between shadow-sm">
              <div>
                <span className="text-[11px] font-mono tracking-widest uppercase text-white/70 block mb-1">
                  Primary Boutique Sanctuary
                </span>
                <h4 className="font-serif text-2xl font-normal mb-2">Apartma Pr Fejtne</h4>
                <p className="text-white/80 font-sans text-xs leading-relaxed mb-6 font-light">
                  Čezsoča 21, 5230 Bovec, Soča Valley, Slovenia
                </p>
              </div>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Čezsoča+21+5230+Bovec+Slovenia"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#F7F4EE] text-[#0F5B4E] hover:bg-white font-sans text-xs uppercase font-semibold tracking-wider px-6 py-3 rounded-full transition-colors duration-300 shadow-xs"
              >
                <span>Open in Google Maps</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </div>

          {/* Right Column: Google Maps Embed */}
          <div className="lg:col-span-7 h-[450px] lg:h-auto rounded-2xl overflow-hidden border border-[#E2DDD5] shadow-xs relative">
            <iframe
              title="Soča Valley Boutique Stays Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d44116.71261314981!2d13.513418579101562!3d46.33596850000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x477a412c2a0d1e5d%3A0x400f05c1723f5b0!2s5230%20Bovec%2C%20Slovenia!5e0!3m2!1sen!2ssi!4v1700000000000!5m2!1sen!2ssi"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
            />
            <div className="absolute top-4 left-4 bg-[#F7F4EE] border border-[#E2DDD5] px-4 py-2 rounded-full text-xs font-medium text-[#1E1E1E] shadow-xs">
              📍 Čezsoča • Bovec • Soča River
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
