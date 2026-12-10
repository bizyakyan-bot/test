import { FormConsent } from '../components/FormConsent';
import { useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Mail, MapPin, Phone } from 'lucide-react';
import { useReveal } from '../lib/motion';

const CONTACTS = [
  { icon: Phone, label: 'Phone & WhatsApp', value: '+386 70 316 806', href: 'tel:+38670316806' },
  { icon: Mail, label: 'Email', value: 'bizyakyan@gmail.com', href: 'mailto:bizyakyan@gmail.com?subject=Soča%20Valley%20Hub%20enquiry' },
  { icon: MapPin, label: 'Address', value: 'Brdo 24, 5230 Bovec, Slovenia', href: 'https://maps.google.com/?q=Brdo+24,+5230+Bovec,+Slovenia', external: true },
];

export function ContactSection() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get('_gotcha')) return; // honeypot
    setStatus('submitting');
    try {
      const res = await fetch('https://formspree.io/f/xnjblayq', {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        setStatus('success');
        form.reset();
      } else setStatus('error');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section ref={root} id="contact" className="relative bg-pine text-paper py-[clamp(56px,7vw,104px)] scroll-mt-20 overflow-hidden">
      <div className="container-x grid grid-cols-1 gap-10 lg:gap-16 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-5">
          <p data-reveal className="eyebrow !text-glacier mb-6">Contact</p>
          <h2 data-split className="display-lg">
            Plan your stay <em className="italic text-larch-soft">with us</em>
          </h2>
          <p data-reveal className="mt-6 text-paper/70 text-lg leading-relaxed max-w-md">
            Tell us your dates and who is coming, and we’ll get back to you with availability and a few local tips.
          </p>

          <ul className="mt-8 border-t border-paper/15" data-stagger>
            {CONTACTS.map(({ icon: Icon, label, value, href, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group flex items-center gap-4 sm:gap-5 py-5 sm:py-6 border-b border-paper/15"
                >
                  <span className="grid h-11 w-11 sm:h-12 sm:w-12 shrink-0 place-items-center rounded-full border border-paper/20 text-glacier transition-colors duration-500 group-hover:bg-paper group-hover:text-ink">
                    <Icon size={18} />
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-paper/60">{label}</span>
                    <span className="block font-display text-lg sm:text-xl md:text-2xl mt-1 break-words leading-snug">{value}</span>
                  </span>
                  <ArrowUpRight size={20} className="shrink-0 text-paper/40 transition-all duration-500 group-hover:text-paper group-hover:rotate-45" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal className="min-w-0 lg:col-span-6 lg:col-start-7 rounded-[24px] bg-pine-2 p-5 sm:p-7 md:p-12 border border-paper/10">
          {status === 'success' ? (
            <div className="flex h-full min-h-[420px] flex-col items-center justify-center text-center">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-river text-paper"><Check size={28} /></span>
              <p className="font-display text-3xl mt-6">Thank you!</p>
              <p className="text-paper/70 mt-3 max-w-xs">Your request is on its way. We’ll be in touch soon.</p>
              <button onClick={() => setStatus('idle')} className="mt-8 text-sm font-semibold uppercase tracking-[0.14em] text-glacier hover:text-paper">
                Send another request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid min-w-0 grid-cols-1 gap-6">
              <input type="hidden" name="_subject" value="New booking request – Soca Valley Hub" />
              <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" />
              <p className="font-display text-2xl md:text-3xl tracking-tight">Send a request</p>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <label className="grid min-w-0 gap-1">
                  <span className="field-label">First name</span>
                  <input name="firstName" required autoComplete="given-name" className="field" />
                </label>
                <label className="grid min-w-0 gap-1">
                  <span className="field-label">Last name</span>
                  <input name="lastName" required autoComplete="family-name" className="field" />
                </label>
              </div>
              <label className="grid min-w-0 gap-1">
                <span className="field-label">Email</span>
                <input type="email" name="email" required autoComplete="email" className="field" />
              </label>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <label className="grid min-w-0 gap-1">
                  <span className="field-label">Check-in</span>
                  <input type="date" name="checkin" required className="field [color-scheme:dark]" />
                </label>
                <label className="grid min-w-0 gap-1">
                  <span className="field-label">Check-out</span>
                  <input type="date" name="checkout" required className="field [color-scheme:dark]" />
                </label>
              </div>
              <label className="grid min-w-0 gap-1">
                <span className="field-label">Message</span>
                <textarea name="message" rows={3} required placeholder="Which apartment, how many guests, anything we should know" className="field resize-none" />
              </label>

              <FormConsent id="consent-contact" tone="dark" />

              {status === 'error' && <p className="text-sm text-[#f3a58a]">Something went wrong. Please try again or call us.</p>}

              <button type="submit" disabled={status === 'submitting'} className="btn btn-light mt-2 justify-self-start disabled:opacity-60">
                {status === 'submitting' ? 'Sending…' : 'Send request'} <ArrowUpRight size={16} />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
