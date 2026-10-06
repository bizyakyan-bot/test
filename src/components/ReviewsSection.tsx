import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { Language, translations } from '../translations';

interface Review {
  id: string;
  author: string;
  country: string;
  rating: number;
  date: string;
  stay: string;
  comment: string;
}

const reviews: Review[] = [
  {
    id: 'r1',
    author: 'Markus & Clara Steininger',
    country: 'Vienna, Austria',
    rating: 5,
    date: 'August 2026',
    stay: 'Apartment pr Fejtne',
    comment: 'An absolute oasis of peace. The larch timber balconies, the sound of the Soča River just a 3-minute walk away, and the incredible mountain backdrop made this our favorite holiday in Europe. The hosts are exceptionally attentive.'
  },
  {
    id: 'r2',
    author: 'Giulia & Matteo Bianchi',
    country: 'Milan, Italy',
    rating: 5,
    date: 'July 2026',
    stay: 'Apartment Flajs',
    comment: 'Pure luxury in simplicity. Waking up to garden views with fresh mountain air and renting high-end e-bikes directly from the property to explore Kobarid and Bovec was unforgettable.'
  },
  {
    id: 'r3',
    author: 'David & Sarah Jenkins',
    country: 'Bristol, UK',
    rating: 5,
    date: 'June 2026',
    stay: 'Apartment Kuhala',
    comment: 'Specious, immaculate, and situated in the quietest part of the valley. Perfect balance between high-end comfort and direct access to emerald rafting and hiking.'
  }
];

export const ReviewsSection: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = translations[lang].reviews;

  return (
    <section id="reviews" className="py-20 md:py-[120px] px-6 md:px-16 bg-[#F7F4EE]">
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

        {/* Reviews Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, index) => (
            <motion.div
              key={rev.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.1, ease: 'easeOut' }}
              className="bg-[#F2EFE9] p-8 rounded-2xl border border-[#E2DDD5] flex flex-col justify-between shadow-xs hover:border-[#0F5B4E]/40 transition-colors duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex text-[#0F5B4E] gap-1">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="#0F5B4E" />
                    ))}
                  </div>
                  <Quote size={28} className="text-[#0F5B4E]/20" />
                </div>
                <p className="font-serif text-lg text-[#1E1E1E] italic leading-relaxed mb-6 font-normal">
                  "{rev.comment}"
                </p>
              </div>

              <div className="pt-6 border-t border-[#E2DDD5] flex items-center justify-between">
                <div>
                  <h4 className="font-sans text-sm font-semibold text-[#1E1E1E]">
                    {rev.author}
                  </h4>
                  <p className="font-sans text-xs text-[#2D2D2D]/60">
                    {rev.country} · <span className="text-[#0F5B4E]">{rev.stay}</span>
                  </p>
                </div>
                <span className="text-[11px] font-mono text-[#2D2D2D]/50">
                  {rev.date}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
