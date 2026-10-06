import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag, Bike, KeyRound, Globe } from 'lucide-react';
import { Language, translations } from '../translations';

interface HeaderProps {
  lang: Language;
  onSelectLang: (l: Language) => void;
  isOwnerUnlocked?: boolean;
}

export const BoutiqueHeader: React.FC<HeaderProps> = ({
  lang,
  onSelectLang,
  isOwnerUnlocked = false
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const t = translations[lang].nav;

  const languages: Language[] = ['SI', 'EN', 'DE', 'IT'];

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    if (location.pathname !== '/') {
      window.location.href = `/#${id}`;
      return;
    }
    const elem = document.getElementById(id);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#F7F4EE]/95 backdrop-blur-md border-b border-[#E2DDD5] py-4 shadow-xs'
          : 'bg-gradient-to-b from-[#1E1E1E]/80 via-[#1E1E1E]/30 to-transparent py-6 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Brand Zone */}
        <Link
          to="/"
          className="flex items-center gap-3 group"
        >
          <div className="flex flex-col">
            <span
              className={`font-serif text-xl sm:text-2xl font-semibold tracking-wider transition-colors ${
                isScrolled ? 'text-[#1E1E1E] group-hover:text-[#0F5B4E]' : 'text-white group-hover:text-[#F7F4EE]'
              }`}
            >
              SOČA VALLEY
            </span>
            <span
              className={`font-sans text-[9px] font-medium tracking-[0.25em] uppercase transition-colors ${
                isScrolled ? 'text-[#0F5B4E]' : 'text-white/80'
              }`}
            >
              Boutique Residencies
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-8 text-xs font-sans font-medium uppercase tracking-wider">
          <button
            onClick={() => scrollToSection('accommodations')}
            className={`transition-colors ${
              isScrolled ? 'text-[#1E1E1E]/80 hover:text-[#0F5B4E]' : 'text-white/90 hover:text-white'
            }`}
          >
            {t.accommodations}
          </button>
          <button
            onClick={() => scrollToSection('gallery')}
            className={`transition-colors ${
              isScrolled ? 'text-[#1E1E1E]/80 hover:text-[#0F5B4E]' : 'text-white/90 hover:text-white'
            }`}
          >
            {t.gallery}
          </button>
          <button
            onClick={() => scrollToSection('experiences')}
            className={`transition-colors ${
              isScrolled ? 'text-[#1E1E1E]/80 hover:text-[#0F5B4E]' : 'text-white/90 hover:text-white'
            }`}
          >
            {t.experiences}
          </button>
          <button
            onClick={() => scrollToSection('reviews')}
            className={`transition-colors ${
              isScrolled ? 'text-[#1E1E1E]/80 hover:text-[#0F5B4E]' : 'text-white/90 hover:text-white'
            }`}
          >
            {t.reviews}
          </button>
          <button
            onClick={() => scrollToSection('location')}
            className={`transition-colors ${
              isScrolled ? 'text-[#1E1E1E]/80 hover:text-[#0F5B4E]' : 'text-white/90 hover:text-white'
            }`}
          >
            {t.location}
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className={`transition-colors ${
              isScrolled ? 'text-[#1E1E1E]/80 hover:text-[#0F5B4E]' : 'text-white/90 hover:text-white'
            }`}
          >
            {t.contact}
          </button>

          {/* Secondary Features */}
          <Link
            to="/rent-a-bike"
            className={`flex items-center gap-1 transition-colors ${
              isScrolled ? 'text-[#1E1E1E]/70 hover:text-[#0F5B4E]' : 'text-white/80 hover:text-white'
            }`}
          >
            <Bike size={14} />
            <span>{t.rentBike}</span>
          </Link>

          <Link
            to="/shop"
            className={`flex items-center gap-1 transition-colors ${
              isScrolled ? 'text-[#1E1E1E]/70 hover:text-[#0F5B4E]' : 'text-white/80 hover:text-white'
            }`}
          >
            <ShoppingBag size={14} />
            <span>{t.shop}</span>
          </Link>
        </nav>

        {/* Action Zone: Language Switcher & Availability CTA */}
        <div className="flex items-center gap-4">
          {/* Language Switcher */}
          <div className="relative">
            <button
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-full border text-xs font-medium uppercase tracking-wider transition-colors ${
                isScrolled
                  ? 'border-[#E2DDD5] text-[#1E1E1E] hover:border-[#0F5B4E] bg-[#F2EFE9]'
                  : 'border-white/30 text-white hover:bg-white/10 bg-white/5'
              }`}
            >
              <Globe size={13} />
              <span>{lang}</span>
            </button>

            <AnimatePresence>
              {langDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute right-0 top-full mt-2 bg-[#F7F4EE] border border-[#E2DDD5] rounded-xl shadow-lg py-1 z-50 min-w-[100px]"
                >
                  {languages.map((l) => (
                    <button
                      key={l}
                      onClick={() => {
                        onSelectLang(l);
                        setLangDropdownOpen(false);
                      }}
                      className={`w-full px-4 py-2 text-left text-xs font-medium uppercase tracking-wider transition-colors ${
                        lang === l
                          ? 'bg-[#0F5B4E] text-white font-semibold'
                          : 'text-[#1E1E1E] hover:bg-[#EAE6DF]'
                      }`}
                    >
                      {l}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Availability Button */}
          <button
            onClick={() => scrollToSection('accommodations')}
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full text-xs font-sans font-semibold uppercase tracking-wider transition-all duration-300 shadow-xs ${
              isScrolled
                ? 'bg-[#0F5B4E] text-white hover:bg-[#0c473d]'
                : 'bg-white text-[#1E1E1E] hover:bg-[#F7F4EE]'
            }`}
          >
            {t.checkAvailability}
          </button>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`lg:hidden p-2 rounded-lg ${
              isScrolled ? 'text-[#1E1E1E]' : 'text-white'
            }`}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#F7F4EE] border-b border-[#E2DDD5] px-6 py-8 flex flex-col gap-4 text-sm font-sans font-medium uppercase tracking-wider text-[#1E1E1E]"
          >
            <button
              onClick={() => scrollToSection('accommodations')}
              className="text-left py-2 border-b border-[#E2DDD5]/60 hover:text-[#0F5B4E]"
            >
              {t.accommodations}
            </button>
            <button
              onClick={() => scrollToSection('gallery')}
              className="text-left py-2 border-b border-[#E2DDD5]/60 hover:text-[#0F5B4E]"
            >
              {t.gallery}
            </button>
            <button
              onClick={() => scrollToSection('experiences')}
              className="text-left py-2 border-b border-[#E2DDD5]/60 hover:text-[#0F5B4E]"
            >
              {t.experiences}
            </button>
            <button
              onClick={() => scrollToSection('reviews')}
              className="text-left py-2 border-b border-[#E2DDD5]/60 hover:text-[#0F5B4E]"
            >
              {t.reviews}
            </button>
            <button
              onClick={() => scrollToSection('location')}
              className="text-left py-2 border-b border-[#E2DDD5]/60 hover:text-[#0F5B4E]"
            >
              {t.location}
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-left py-2 border-b border-[#E2DDD5]/60 hover:text-[#0F5B4E]"
            >
              {t.contact}
            </button>

            <Link
              to="/rent-a-bike"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-[#E2DDD5]/60 hover:text-[#0F5B4E] flex items-center gap-2"
            >
              <Bike size={16} />
              <span>{t.rentBike}</span>
            </Link>

            <Link
              to="/shop"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-[#E2DDD5]/60 hover:text-[#0F5B4E] flex items-center gap-2"
            >
              <ShoppingBag size={16} />
              <span>{t.shop}</span>
            </Link>

            <button
              onClick={() => scrollToSection('accommodations')}
              className="mt-4 w-full py-3 bg-[#0F5B4E] text-white text-center font-semibold rounded-full uppercase tracking-wider text-xs"
            >
              {t.checkAvailability}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
