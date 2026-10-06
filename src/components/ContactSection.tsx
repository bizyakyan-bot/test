import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageCircle, Calendar, Users, CheckCircle2 } from 'lucide-react';
import { Language, translations } from '../translations';

export const ContactSection: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = translations[lang].contact;
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    dates: '',
    guests: '2',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 md:py-[120px] px-6 md:px-16 bg-[#F2EFE9] border-t border-[#E2DDD5]">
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

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Host Details & WhatsApp Button */}
          <div className="lg:col-span-5 space-y-8">
            {/* Host Contacts Box */}
            <div className="bg-[#F7F4EE] p-8 rounded-2xl border border-[#E2DDD5] shadow-xs">
              <h3 className="font-serif text-2xl font-normal text-[#1E1E1E] mb-6">
                Host Direct Access
              </h3>

              <div className="space-y-6">
                <a
                  href="tel:+38670316806"
                  className="flex items-center gap-4 p-4 rounded-xl bg-[#F2EFE9] border border-[#E2DDD5] hover:border-[#0F5B4E]/40 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-full bg-[#0F5B4E]/10 flex items-center justify-center text-[#0F5B4E] group-hover:bg-[#0F5B4E] group-hover:text-white transition-colors">
                    <Phone size={18} />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-[#2D2D2D]/60 uppercase tracking-wider block">
                      {t.directPhone}
                    </span>
                    <span className="font-sans font-semibold text-sm text-[#1E1E1E]">
                      +386 70 316 806
                    </span>
                  </div>
                </a>

                <a
                  href="mailto:bizyakyan@gmail.com"
                  className="flex items-center gap-4 p-4 rounded-xl bg-[#F2EFE9] border border-[#E2DDD5] hover:border-[#0F5B4E]/40 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-full bg-[#0F5B4E]/10 flex items-center justify-center text-[#0F5B4E] group-hover:bg-[#0F5B4E] group-hover:text-white transition-colors">
                    <Mail size={18} />
                  </div>
                  <div className="truncate">
                    <span className="text-[11px] font-mono text-[#2D2D2D]/60 uppercase tracking-wider block">
                      {t.directEmail}
                    </span>
                    <span className="font-sans font-semibold text-sm text-[#1E1E1E] truncate block">
                      bizyakyan@gmail.com
                    </span>
                  </div>
                </a>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-[#F2EFE9] border border-[#E2DDD5]">
                  <div className="w-10 h-10 rounded-full bg-[#0F5B4E]/10 flex items-center justify-center text-[#0F5B4E] flex-shrink-0 mt-0.5">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-[#2D2D2D]/60 uppercase tracking-wider block">
                      {t.addressTitle}
                    </span>
                    <span className="font-sans font-normal text-xs text-[#1E1E1E] leading-relaxed block mt-0.5">
                      {t.addressText}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Callout Button */}
            <a
              href="https://wa.me/38640123456?text=Hello!%20I%20would%20like%20to%20inquire%20about%20booking%20a%20stay%20in%20So%C4%8Da%20Valley."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full py-4 px-6 bg-[#25D366] hover:bg-[#20bd5a] text-white font-sans text-xs font-semibold uppercase tracking-wider rounded-2xl shadow-sm transition-all duration-300 hover:scale-[1.01]"
            >
              <MessageCircle size={20} />
              <span>{t.whatsapp}</span>
            </a>
          </div>

          {/* Right Column: Booking Inquiry Form */}
          <div className="lg:col-span-7 bg-[#F7F4EE] p-8 md:p-12 rounded-2xl border border-[#E2DDD5] shadow-xs">
            <h3 className="font-serif text-3xl font-normal text-[#1E1E1E] mb-2">
              Check Availability
            </h3>
            <p className="font-sans text-xs text-[#2D2D2D]/70 mb-8 font-light">
              Fill out your details for direct personal booking confirmation with guaranteed best prices.
            </p>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 px-6 text-center bg-[#0F5B4E]/10 rounded-xl border border-[#0F5B4E]/20 text-[#0F5B4E]"
              >
                <CheckCircle2 size={48} className="mx-auto mb-4" />
                <h4 className="font-serif text-2xl font-medium mb-2">Inquiry Received</h4>
                <p className="font-sans text-xs max-w-md mx-auto text-[#2D2D2D]/80">
                  Thank you, {formData.name}. Our host team will review availability for {formData.dates || 'your dates'} and reply to {formData.email} within 2 hours.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#1E1E1E] font-medium mb-2">
                      {t.nameLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Julian Vance"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#E2DDD5] text-sm text-[#1E1E1E] focus:outline-none focus:border-[#0F5B4E]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#1E1E1E] font-medium mb-2">
                      {t.emailLabel}
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="julian@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#E2DDD5] text-sm text-[#1E1E1E] focus:outline-none focus:border-[#0F5B4E]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#1E1E1E] font-medium mb-2">
                      {t.datesLabel}
                    </label>
                    <input
                      type="text"
                      value={formData.dates}
                      onChange={(e) => setFormData({ ...formData, dates: e.target.value })}
                      placeholder="e.g. Aug 12 - Aug 18"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#E2DDD5] text-sm text-[#1E1E1E] focus:outline-none focus:border-[#0F5B4E]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#1E1E1E] font-medium mb-2">
                      {t.guestsLabel}
                    </label>
                    <select
                      value={formData.guests}
                      onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#E2DDD5] text-sm text-[#1E1E1E] focus:outline-none focus:border-[#0F5B4E]"
                    >
                      <option value="1">1 Guest</option>
                      <option value="2">2 Guests</option>
                      <option value="3">3 Guests</option>
                      <option value="4">4 Guests</option>
                      <option value="5">5+ Guests</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#1E1E1E] font-medium mb-2">
                    {t.messageLabel}
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your trip or special requirements..."
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#E2DDD5] text-sm text-[#1E1E1E] focus:outline-none focus:border-[#0F5B4E]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#0F5B4E] hover:bg-[#0c473d] text-white font-sans text-xs font-semibold uppercase tracking-wider rounded-xl transition-all duration-300 shadow-sm flex items-center justify-center gap-2"
                >
                  <Send size={16} />
                  <span>{t.sendBtn}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
