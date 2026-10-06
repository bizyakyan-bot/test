import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Globe } from 'lucide-react';
import { Language, translations } from '../translations';

export const BoutiqueFooter: React.FC<{ lang: Language; onSelectLang: (l: Language) => void }> = ({ lang, onSelectLang }) => {
  const t = translations[lang].nav;

  const scrollToSection = (id: string) => {
    const elem = document.getElementById(id);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#1E1E1E] text-[#F7F4EE] py-16 px-6 md:px-16 border-t border-[#E2DDD5]/20 font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-[#F7F4EE]/10">
        {/* Brand Column */}
        <div className="md:col-span-5 space-y-4">
          <h3 className="font-serif text-3xl font-normal tracking-wide text-[#F7F4EE]">
            SOČA VALLEY
          </h3>
          <p className="font-sans text-xs uppercase tracking-[0.2em] text-[#0F5B4E] font-medium">
            Boutique Residencies · Slovenia
          </p>
          <p className="font-sans text-xs text-[#F7F4EE]/70 font-light max-w-sm leading-relaxed pt-2">
            Direct boutique accommodations in Čezsoča & Bovec. Surrounded by pure alpine nature, emerald waters, and personalized Slovenian hospitality.
          </p>
        </div>

        {/* Quick Links Column */}
        <div className="md:col-span-3 space-y-3">
          <h4 className="font-serif text-lg font-normal text-[#F7F4EE] mb-4">
            Navigation
          </h4>
          <ul className="space-y-2 text-xs uppercase tracking-wider text-[#F7F4EE]/80">
            <li>
              <button onClick={() => scrollToSection('accommodations')} className="hover:text-[#0F5B4E] transition-colors">
                {t.accommodations}
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('gallery')} className="hover:text-[#0F5B4E] transition-colors">
                {t.gallery}
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('experiences')} className="hover:text-[#0F5B4E] transition-colors">
                {t.experiences}
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('reviews')} className="hover:text-[#0F5B4E] transition-colors">
                {t.reviews}
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('location')} className="hover:text-[#0F5B4E] transition-colors">
                {t.location}
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('contact')} className="hover:text-[#0F5B4E] transition-colors">
                {t.contact}
              </button>
            </li>
          </ul>
        </div>

        {/* Portals & Shop Links Column */}
        <div className="md:col-span-4 space-y-4">
          <h4 className="font-serif text-lg font-normal text-[#F7F4EE] mb-4">
            Services & Portal
          </h4>
          <div className="flex flex-col gap-2 text-xs uppercase tracking-wider text-[#F7F4EE]/80">
            <Link to="/rent-a-bike" className="hover:text-[#0F5B4E] transition-colors">
              {t.rentBike}
            </Link>
            <Link to="/shop" className="hover:text-[#0F5B4E] transition-colors">
              {t.shop}
            </Link>
            <Link to="/owner" className="hover:text-[#0F5B4E] transition-colors text-amber-300/80">
              Host / Owner Login
            </Link>
          </div>

          <div className="pt-4 flex items-center gap-2">
            <Globe size={14} className="text-[#0F5B4E]" />
            <span className="text-xs uppercase tracking-wider text-[#F7F4EE]/60">Language:</span>
            {(['SI', 'EN', 'DE', 'IT'] as const).map((l) => (
              <button
                key={l}
                onClick={() => onSelectLang(l)}
                className={`text-xs px-2 py-0.5 rounded transition-colors ${
                  lang === l ? 'bg-[#0F5B4E] text-white font-semibold' : 'text-[#F7F4EE]/70 hover:text-white'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F7F4EE]/50 font-light">
        <p>© 2026 Soča Valley Boutique Stays. All rights reserved.</p>
        <p className="font-serif italic text-sm text-[#F7F4EE]/80">
          Soča Valley · Julian Alps · Slovenia
        </p>
      </div>
    </footer>
  );
};
