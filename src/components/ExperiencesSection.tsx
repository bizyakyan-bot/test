import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Waves, Mountain, Compass, Utensils, ArrowRight, X, Send } from 'lucide-react';
import { Language, translations } from '../translations';

export const ExperiencesSection: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = translations[lang].experiences;
  const [selectedExp, setSelectedExp] = useState<string | null>(null);
  const [isSent, setIsSent] = useState(false);
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');

  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSent(true);
    setTimeout(() => {
      setIsSent(false);
      setSelectedExp(null);
      setInquiryName('');
      setInquiryEmail('');
    }, 2500);
  };

  const expList = [
    {
      key: 'rafting',
      data: t.rafting,
      icon: Waves,
      image: '/src/assets/images/hero_soca_valley_1791023735237.jpg'
    },
    {
      key: 'hiking',
      data: t.hiking,
      icon: Mountain,
      image: 'https://images.unsplash.com/photo-1549880338-65ddcdfd017b?w=1200&q=80'
    },
    {
      key: 'kozjak',
      data: t.kozjak,
      icon: Compass,
      image: '/src/assets/images/kozjak_waterfall_soca_1791023759851.jpg'
    },
    {
      key: 'kobarid',
      data: t.kobarid,
      icon: Utensils,
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80'
    }
  ];

  return (
    <section id="experiences" className="py-20 md:py-[120px] px-6 md:px-16 bg-[#F7F4EE]">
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

        {/* Experiences Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {expList.map((exp, idx) => {
            const Icon = exp.icon;
            return (
              <motion.div
                key={exp.key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: idx * 0.1 }}
                className="group bg-[#F2EFE9] rounded-2xl overflow-hidden border border-[#E2DDD5] shadow-xs flex flex-col justify-between hover:border-[#0F5B4E]/40 transition-colors duration-300"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img
                    src={exp.image}
                    alt={exp.data.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-[#0F5B4E] text-white text-[11px] font-medium uppercase tracking-widest px-3.5 py-1.5 rounded-full shadow-xs">
                    {exp.data.tag}
                  </div>
                </div>

                <div className="p-8 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-9 h-9 rounded-full bg-[#0F5B4E]/10 flex items-center justify-center text-[#0F5B4E]">
                        <Icon size={18} />
                      </div>
                      <h3 className="font-serif text-2xl font-normal text-[#1E1E1E]">
                        {exp.data.title}
                      </h3>
                    </div>
                    <p className="font-sans text-sm text-[#2D2D2D]/80 font-light leading-relaxed mb-6">
                      {exp.data.desc}
                    </p>
                  </div>

                  <button
                    onClick={() => setSelectedExp(exp.data.title)}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0F5B4E] hover:text-[#1E1E1E] transition-colors"
                  >
                    <span>{t.inquireBtn}</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Inquiry Modal */}
      <AnimatePresence>
        {selectedExp && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedExp(null)}
            className="fixed inset-0 z-50 bg-[#1E1E1E]/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-[#F7F4EE] rounded-2xl p-8 max-w-lg w-full border border-[#E2DDD5] shadow-2xl relative"
            >
              <button
                onClick={() => setSelectedExp(null)}
                className="absolute top-4 right-4 text-[#1E1E1E]/60 hover:text-[#1E1E1E] transition-colors"
              >
                <X size={20} />
              </button>

              <span className="text-xs font-semibold uppercase tracking-widest text-[#0F5B4E] block mb-1">
                Experience Arrangement
              </span>
              <h3 className="font-serif text-2xl font-normal text-[#1E1E1E] mb-4">
                {selectedExp}
              </h3>

              {isSent ? (
                <div className="py-8 text-center bg-[#0F5B4E]/10 rounded-xl border border-[#0F5B4E]/20 text-[#0F5B4E]">
                  <p className="font-serif text-xl font-medium mb-1">Inquiry Sent!</p>
                  <p className="font-sans text-xs">Our host team will contact you shortly with personal guidance.</p>
                </div>
              ) : (
                <form onSubmit={handleInquiry} className="space-y-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#1E1E1E]/70 font-medium mb-1">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={inquiryName}
                      onChange={(e) => setInquiryName(e.target.value)}
                      placeholder="e.g. Eleanor Vance"
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E2DDD5] text-sm text-[#1E1E1E] focus:outline-none focus:border-[#0F5B4E]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#1E1E1E]/70 font-medium mb-1">
                      Your Email
                    </label>
                    <input
                      type="email"
                      required
                      value={inquiryEmail}
                      onChange={(e) => setInquiryEmail(e.target.value)}
                      placeholder="eleanor@example.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E2DDD5] text-sm text-[#1E1E1E] focus:outline-none focus:border-[#0F5B4E]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-[#0F5B4E] hover:bg-[#0c473d] text-white font-sans text-xs font-semibold uppercase tracking-wider rounded-xl transition-colors flex items-center justify-center gap-2"
                  >
                    <Send size={14} />
                    <span>Send Inquiry</span>
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
