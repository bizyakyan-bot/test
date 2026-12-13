import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { getLenis } from '../lib/motion';

const NAV = [
  { label: 'Stays', href: '/#accommodation' },
  { label: 'The Valley', href: '/#valley' },
  { label: 'E-Bikes', href: '/#najem-ekoles' },
  { label: 'Local Guide', href: '/#local-guide' },
  { label: 'Contact', href: '/#contact' },
];

export function SiteHeader() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    // Browsers may restore scroll position after mount without a scroll event.
    const t = window.setTimeout(onScroll, 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  // Freeze the page behind the open menu.
  useEffect(() => {
    if (!open) return;
    const lenis = getLenis();
    lenis?.stop();
    document.documentElement.style.overflow = 'hidden';
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = '';
    };
  }, [open]);

  // Over the home hero the header is transparent with light text.
  const solid = scrolled || !isHome || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 ${open ? 'z-[120]' : 'z-50'} transition-[background-color,border-color,color,backdrop-filter] duration-500 ${
        solid
          ? 'bg-paper/80 backdrop-blur-xl border-b hairline text-ink'
          : 'bg-transparent border-b border-transparent text-paper'
      }`}
    >
      <div className="container-x flex h-[72px] items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-3 shrink-0" aria-label="Soca Valley Hub, home">
          <img
            src="/IMG_9899.png"
            alt=""
            className={`h-8 w-auto transition-[filter] duration-500 ${solid ? '' : 'brightness-0 invert'}`}
          />
          <span className="leading-none">
            <span className="block font-display text-[1.35rem] tracking-tight">Soča Valley</span>
            <span className="block text-[0.66rem] font-semibold uppercase tracking-[0.26em] opacity-80 mt-0.5">Hub · Bovec</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Main">
          {NAV.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className="relative px-3.5 py-2 text-[0.82rem] font-medium tracking-wide opacity-80 hover:opacity-100 transition-opacity after:absolute after:left-3.5 after:right-3.5 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-500 hover:after:scale-x-100"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/accommodations/all"
            className={`hidden sm:inline-flex btn !py-2.5 !px-5 ${solid ? 'btn-dark' : 'btn-light'}`}
          >
            Book a stay <ArrowUpRight size={15} />
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden grid place-items-center w-11 h-11 rounded-full border border-current/20"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'calc(100svh - 72px)' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-y-auto bg-paper border-t hairline"
            data-lenis-prevent
            aria-label="Mobile"
          >
            <div className="container-x py-6 flex flex-col">
              {NAV.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i + 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link to={item.href} onClick={() => setOpen(false)} className="flex items-center justify-between py-3.5 border-b hairline font-display text-2xl text-ink">
                    {item.label}
                    <ArrowUpRight size={18} className="text-river" />
                  </Link>
                </motion.div>
              ))}
              <Link to="/accommodations/all" onClick={() => setOpen(false)} className="btn btn-primary mt-6">
                Book a stay <ArrowUpRight size={15} />
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
