import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight, BedDouble, Bike, CalendarDays, Check, ChevronLeft, ChevronRight, Images, MapPin, Maximize2,
  MessageCircle, Phone, Tag, X,
} from 'lucide-react';
import { apartments, type Apartment } from '../data';
import { PageHero } from '../home/PageHero';
import { TAGLINES, fromPrice, imgFallback, shortName } from '../home/stayInfo';
import { useReveal } from '../lib/motion';

const PHONE = '+386 70 316 806';
const TEL = 'tel:+38670316806';

const BENEFITS = [
  { icon: Tag, title: 'Our best rate', text: 'No platform service fees on top.' },
  { icon: MessageCircle, title: 'Talk to us', text: 'Questions and special requests go straight to your hosts.' },
  { icon: Bike, title: 'E-bikes to your door', text: 'Guests can rent our e-bikes, delivered to the apartment.' },
];

const useTitle = (title: string) =>
  useEffect(() => {
    const prev = document.title;
    document.title = `${title} | Soča Valley Hub`;
    return () => {
      document.title = prev;
    };
  }, [title]);

const NotFound = () => (
  <section className="container-x flex min-h-[70svh] flex-col items-start justify-center pt-[72px]">
    <p className="eyebrow mb-5">Stays</p>
    <h1 className="display-lg">This apartment <em className="italic text-river">isn't here</em></h1>
    <p className="lead mt-5 max-w-lg">The link may be old. All our apartments are on one page.</p>
    <Link to="/accommodations/all" className="btn btn-dark mt-8">
      All apartments <ArrowUpRight size={16} />
    </Link>
  </section>
);

/* ─────────────────────────── All apartments ─────────────────────────── */

const StayRow = ({ apt, index }: { apt: Apartment; index: number }) => {
  const flip = index % 2 === 1;
  return (
    <article className="grid items-center gap-8 md:gap-12 lg:grid-cols-12">
      <Link
        to={`/apartment/${apt.id}`}
        data-reveal="clip"
        aria-label={`View ${apt.name}`}
        className={`group relative block aspect-[4/3] overflow-hidden rounded-[24px] lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}
      >
        <img
          src={apt.images[0]}
          alt={`${apt.name}, ${apt.location}`}
          loading={index ? 'lazy' : 'eager'}
          onError={imgFallback(apt)}
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.05]"
        />
        <span className="absolute left-4 top-4 rounded-full bg-paper/90 px-3.5 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink backdrop-blur">
          0{index + 1} / 0{apartments.length}
        </span>
        {!apt.isAvailable && (
          <span className="absolute right-4 top-4 rounded-full bg-ink/80 px-3.5 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-paper backdrop-blur">
            Coming soon
          </span>
        )}
      </Link>

      <div data-reveal className={`lg:col-span-5 ${flip ? 'lg:order-1' : ''}`}>
        <p className="flex items-center gap-2 text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-larch">
          <MapPin size={14} /> {apt.location}
        </p>
        <h2 className="display-md mt-3 !text-[clamp(2rem,3.4vw,3rem)] text-ink">{shortName(apt)}</h2>
        <p className="lead mt-4">{TAGLINES[apt.location] ?? apt.amenities.slice(0, 3).join(' · ')}</p>
        <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink">
          <li className="flex items-center gap-2"><Maximize2 size={15} className="text-river" /> {apt.size}</li>
          <li className="flex items-center gap-2"><BedDouble size={15} className="text-river" /> {apt.beds}</li>
        </ul>
        <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-2 border-t hairline pt-6 text-sm text-ink-soft">
          {apt.amenities.slice(0, 6).map((a) => (
            <li key={a} className="flex items-center gap-2"><Check size={14} className="flex-none text-river" /> {a}</li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <p className="text-sm text-ink-soft">
            from <span className="font-display text-3xl text-ink">{fromPrice(apt)}</span> / night
          </p>
          <div className="flex gap-2">
            {apt.isAvailable && (
              <Link to={`/booking/${apt.id}`} className="btn btn-primary !px-4">
                <CalendarDays size={15} /> Check dates
              </Link>
            )}
            <Link to={`/apartment/${apt.id}`} className="btn btn-ghost !px-4">
              Details <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
};

const BookDirectBand = () => (
  <div data-reveal className="overflow-hidden rounded-[28px] bg-pine text-paper">
    <div className="grid gap-10 p-8 md:p-12 lg:grid-cols-12 lg:items-center">
      <div className="lg:col-span-4">
        <p className="eyebrow !text-glacier mb-4">Book direct</p>
        <h3 className="font-display text-[clamp(1.9rem,3vw,2.6rem)] leading-tight tracking-tight">
          Book with us, <em className="italic text-larch-soft">not the platform</em>
        </h3>
      </div>
      <ul className="grid gap-4 sm:grid-cols-3 sm:gap-6 lg:col-span-5">
        {BENEFITS.map(({ icon: Icon, title, text }) => (
          <li key={title}>
            <Icon size={20} className="text-glacier" />
            <p className="mt-2 font-semibold sm:mt-3">{title}</p>
            <p className="mt-1 hidden text-sm leading-relaxed text-paper/65 sm:block">{text}</p>
          </li>
        ))}
      </ul>
      <div className="flex flex-col gap-3 lg:col-span-3 lg:items-end">
        <a href={TEL} className="btn btn-light">
          <Phone size={15} /> Call us
        </a>
        <p className="text-sm text-paper/70">{PHONE}, also on WhatsApp</p>
      </div>
    </div>
  </div>
);

export const AccommodationsAllPage = () => {
  const root = useRef<HTMLDivElement>(null);
  useReveal(root);
  useTitle('Apartments');

  return (
    <div ref={root} className="w-full overflow-x-hidden text-ink">
      <PageHero
        eyebrow="Our stays"
        title={<>Three homes in the <em className="italic text-larch-soft">Soča Valley</em></>}
        lead="Family-run apartments in Čezsoča, Soča and Trnovo ob Soči. Compare them and check live availability."
        image="https://images.unsplash.com/photo-1549880338-65ddcdfd017b?w=1920&q=80"
        imageAlt="Julian Alps above the Soča Valley at sunset"
      />

      <section className="bg-paper py-[clamp(56px,7vw,104px)]">
        <div className="container-x grid gap-[clamp(56px,8vw,112px)]">
          {apartments.map((apt, i) => (
            <StayRow key={apt.id} apt={apt} index={i} />
          ))}
        </div>
      </section>

      <section className="pb-[clamp(56px,7vw,104px)] bg-paper">
        <div className="container-x">
          <BookDirectBand />
        </div>
      </section>
    </div>
  );
};

/* ─────────────────────────── Gallery ─────────────────────────── */

const Lightbox = ({ images, index, setIndex, onClose, alt }: {
  images: string[]; index: number; setIndex: (i: number) => void; onClose: () => void; alt: string;
}) => {
  const next = () => setIndex((index + 1) % images.length);
  const prev = () => setIndex((index - 1 + images.length) % images.length);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  });

  const ctrl =
    'grid h-12 w-12 place-items-center rounded-full border border-paper/25 text-paper transition-colors hover:bg-paper hover:text-ink';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[160] flex flex-col bg-pine/95 text-paper backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Photo gallery"
      data-lenis-prevent
      onClick={onClose}
    >
      <div className="container-x flex items-center justify-between py-5" onClick={(e) => e.stopPropagation()}>
        <p className="text-sm tracking-[0.16em] text-paper/70">
          {String(index + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
        </p>
        <button autoFocus onClick={onClose} className={ctrl} aria-label="Close gallery"><X size={20} /></button>
      </div>
      <div className="relative flex flex-1 items-center justify-center px-4 pb-6 md:px-24">
        <AnimatePresence mode="wait">
          <motion.img
            key={index}
            src={images[index]}
            alt={`${alt}, photo ${index + 1}`}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            referrerPolicy="no-referrer"
            onClick={(e) => e.stopPropagation()}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(_, info) => {
              if (info.offset.x > 80) prev();
              else if (info.offset.x < -80) next();
            }}
            className="max-h-[78svh] max-w-full rounded-[16px] object-contain"
          />
        </AnimatePresence>
        <button onClick={(e) => { e.stopPropagation(); prev(); }} className={`${ctrl} absolute left-4 hidden md:grid`} aria-label="Previous photo">
          <ChevronLeft size={20} />
        </button>
        <button onClick={(e) => { e.stopPropagation(); next(); }} className={`${ctrl} absolute right-4 hidden md:grid`} aria-label="Next photo">
          <ChevronRight size={20} />
        </button>
      </div>
    </motion.div>
  );
};

const Gallery = ({ apt }: { apt: Apartment }) => {
  const [open, setOpen] = useState<number | null>(null);
  const imgs = apt.images;
  const tile = (i: number, className: string) => (
    <button
      key={i}
      onClick={() => setOpen(i)}
      className={`group relative overflow-hidden rounded-[20px] bg-sand ${className}`}
      aria-label={`Open photo ${i + 1}`}
    >
      <img
        src={imgs[i]}
        alt={`${apt.name}, photo ${i + 1}`}
        loading={i ? 'lazy' : 'eager'}
        referrerPolicy="no-referrer"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]"
      />
    </button>
  );

  return (
    <>
      {/* Phones: swipe through every photo */}
      <div className="swipe-row flex gap-3 overflow-x-auto snap-x snap-mandatory md:hidden">
        {imgs.map((_, i) => tile(i, 'aspect-[4/3] w-[86%] shrink-0 snap-start'))}
      </div>

      {/* Larger screens: one big photo and four small ones */}
      <div className="relative hidden h-[clamp(380px,46vw,600px)] grid-cols-4 grid-rows-2 gap-3 md:grid">
        {tile(0, 'col-span-2 row-span-2')}
        {imgs.slice(1, 5).map((_, k) => tile(k + 1, ''))}
        {imgs.length > 1 && (
          <button onClick={() => setOpen(0)} className="btn btn-light absolute bottom-4 right-4 !py-3 shadow-[0_10px_30px_-12px_rgba(28,36,32,.4)]">
            <Images size={16} /> All {imgs.length} photos
          </button>
        )}
      </div>

      <AnimatePresence>
        {open !== null && (
          <Lightbox images={imgs} index={open} setIndex={setOpen} onClose={() => setOpen(null)} alt={apt.name} />
        )}
      </AnimatePresence>
    </>
  );
};

/* ─────────────────────────── Apartment detail ─────────────────────────── */

const Description = ({ text }: { text: string }) => {
  const [open, setOpen] = useState(false);
  const [long, setLong] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (ref.current) setLong(ref.current.scrollHeight > 420);
  }, [text]);

  return (
    <div>
      <div
        ref={ref}
        className={`stay-prose relative overflow-hidden transition-[max-height] duration-700 ease-[cubic-bezier(.16,1,.3,1)] ${
          !open && long ? 'max-h-[420px]' : 'max-h-[6000px]'
        }`}
      >
        <ReactMarkdown>{text}</ReactMarkdown>
        {!open && long && <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-linen to-transparent" />}
      </div>
      {long && (
        <button onClick={() => setOpen((v) => !v)} className="btn btn-ghost mt-6 !py-3">
          {open ? 'Show less' : 'Read the full description'}
        </button>
      )}
    </div>
  );
};

const Amenities = ({ list }: { list: string[] }) => {
  const [all, setAll] = useState(false);
  const shown = all ? list : list.slice(0, 12);
  return (
    <div>
      <ul className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
        {shown.map((a) => (
          <li key={a} className="flex items-center gap-3 border-b hairline py-3.5 text-ink">
            <Check size={16} className="flex-none text-river" /> {a}
          </li>
        ))}
      </ul>
      {list.length > 12 && (
        <button onClick={() => setAll((v) => !v)} className="btn btn-ghost mt-6 !py-3">
          {all ? 'Show less' : `Show all ${list.length} amenities`}
        </button>
      )}
    </div>
  );
};

const BookingCard = ({ apt }: { apt: Apartment }) => (
  <div className="rounded-[24px] border hairline bg-paper p-7 md:p-8">
    <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink-soft">Price from</p>
    <p className="mt-1 text-ink-soft">
      <span className="font-display text-5xl tracking-tight text-ink">{fromPrice(apt)}</span> / night
    </p>
    <p className="mt-2 text-sm text-ink-soft">Exact price for your dates in the booking calendar.</p>

    <div className="mt-7 grid gap-3">
      {apt.isAvailable && apt.bookingScript ? (
        <Link to={`/booking/${apt.id}`} className="btn btn-primary w-full">
          <CalendarDays size={16} /> Check dates &amp; book
        </Link>
      ) : apt.bookingUrl ? (
        <a href={apt.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full">
          <CalendarDays size={16} /> Check dates &amp; book
        </a>
      ) : (
        <span className="btn w-full cursor-not-allowed bg-sand text-ink-soft">Coming soon</span>
      )}
      <a href={TEL} className="btn btn-ghost w-full">
        <Phone size={15} /> Call or WhatsApp
      </a>
    </div>

    <ul className="mt-7 grid gap-4 border-t hairline pt-6">
      {BENEFITS.map(({ icon: Icon, title, text }) => (
        <li key={title} className="flex gap-3">
          <Icon size={18} className="mt-0.5 flex-none text-river" />
          <span className="text-sm leading-relaxed text-ink-soft">
            <strong className="font-semibold text-ink">{title}.</strong> {text}
          </span>
        </li>
      ))}
    </ul>
  </div>
);

export const ApartmentDetail = () => {
  const { id } = useParams();
  const apt = apartments.find((a) => a.id === id);
  const root = useRef<HTMLDivElement>(null);
  useReveal(root, [id]);
  useTitle(apt?.name ?? 'Apartment');
  if (!apt) return <NotFound />;

  const others = apartments.filter((a) => a.id !== apt.id);

  return (
    <div ref={root} key={apt.id} className="text-ink">
      <section className="container-x pt-[clamp(104px,12vw,140px)] pb-10">
        <div className="mb-8 grid gap-6 md:mb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow mb-5">
              <Link to="/accommodations/all" className="hover:text-ink">Stays</Link> · {apt.location}
            </p>
            <h1 className="display-lg">
              Apartment <em className="italic text-river">{apt.name.replace(/^Apartment\s+/i, '')}</em>
            </h1>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink lg:col-span-4 lg:justify-end lg:pb-3">
            <li className="flex items-center gap-2"><MapPin size={15} className="text-river" /> {apt.location}</li>
            <li className="flex items-center gap-2"><Maximize2 size={15} className="text-river" /> {apt.size}</li>
            <li className="flex items-center gap-2"><BedDouble size={15} className="text-river" /> {apt.beds}</li>
          </ul>
        </div>
        <Gallery apt={apt} />
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-[20px] border hairline bg-paper p-4 pl-6 lg:hidden">
          <p className="text-sm text-ink-soft">
            from <span className="font-display text-3xl text-ink">{fromPrice(apt)}</span> / night
          </p>
          {apt.isAvailable && apt.bookingScript ? (
            <Link to={`/booking/${apt.id}`} className="btn btn-primary">
              <CalendarDays size={15} /> Check dates
            </Link>
          ) : (
            <a href={TEL} className="btn btn-ghost"><Phone size={15} /> Call us</a>
          )}
        </div>
      </section>

      <section className="container-x grid gap-12 pb-[clamp(56px,7vw,104px)] pt-6 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <h2 data-reveal className="font-display text-[clamp(1.5rem,2.4vw,2rem)] font-normal leading-snug tracking-tight">
            {TAGLINES[apt.location] ?? `About ${apt.name}`}
          </h2>
          <div data-reveal className="mt-8">
            <Description text={apt.description} />
          </div>
          <div data-reveal className="mt-16">
            <h2 className="eyebrow mb-6">Amenities</h2>
            <Amenities list={apt.amenities} />
          </div>
        </div>
        <aside className="lg:col-span-5 xl:col-span-4 xl:col-start-9">
          <div className="lg:sticky lg:top-28">
            <BookingCard apt={apt} />
          </div>
        </aside>
      </section>

      <section className="bg-paper py-[clamp(56px,7vw,104px)]">
        <div className="container-x">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p data-reveal className="eyebrow mb-5">Also in the valley</p>
              <h2 data-split className="display-lg">Our <em className="italic text-river">other homes</em></h2>
            </div>
            <Link data-reveal to="/accommodations/all" className="btn btn-ghost">All apartments <ArrowUpRight size={15} /></Link>
          </div>
          <div className="grid gap-x-6 gap-y-12 md:grid-cols-2">
            {others.map((o) => (
              <Link key={o.id} to={`/apartment/${o.id}`} className="group block">
                <div data-reveal="clip" className="relative aspect-[16/10] overflow-hidden rounded-[24px]">
                  <img
                    src={o.images[0]}
                    alt={`${o.name}, ${o.location}`}
                    loading="lazy"
                    onError={imgFallback(o)}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.05]"
                  />
                  <span className="absolute bottom-4 right-4 rounded-full bg-ink/80 px-4 py-2 text-sm text-paper backdrop-blur">
                    from <span className="font-display text-lg">{fromPrice(o)}</span> / night
                  </span>
                </div>
                <div data-reveal className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <p className="flex items-center gap-2 text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-larch"><MapPin size={14} /> {o.location}</p>
                    <h3 className="mt-2 font-display text-[clamp(1.6rem,2.4vw,2rem)] leading-tight tracking-tight">{shortName(o)}</h3>
                  </div>
                  <span className="mt-1 grid h-11 w-11 flex-none place-items-center rounded-full border hairline transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
                    <ArrowUpRight size={16} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

/* ─────────────────────────── Booking ─────────────────────────── */

/** Bentral's embed scripts use document.write, so each one runs inside its own blank iframe. */
const BentralWidget = ({ scriptUrl, height, title }: { scriptUrl: string; height: string; title: string }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current;
    if (!box) return;
    const iframe = document.createElement('iframe');
    iframe.style.cssText = `width:100%;height:${height};border:0;display:block`;
    iframe.title = title;
    box.innerHTML = '';
    box.appendChild(iframe);
    const doc = iframe.contentDocument || iframe.contentWindow?.document;
    if (doc) {
      const src = scriptUrl.startsWith('//') ? `https:${scriptUrl}` : scriptUrl;
      doc.open();
      doc.write(`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>body{margin:0;background:transparent;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}.powered-by{display:none!important}</style></head><body><script src="${src}"></script></body></html>`);
      doc.close();
    }
    return () => {
      box.innerHTML = '';
    };
  }, [scriptUrl, height, title]);

  return <div ref={ref} className="w-full overflow-hidden rounded-[16px]" />;
};

export const BookingPage = () => {
  const { id } = useParams();
  const apt = apartments.find((a) => a.id === id);
  useTitle(apt ? `Book ${apt.name}` : 'Booking');
  if (!apt) return <NotFound />;

  const panel = 'rounded-[24px] border hairline bg-paper p-4 sm:p-6 md:p-8';
  const panelHead = (step: string, title: string, note: string) => (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b hairline pb-5">
      <div>
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-larch">{step}</p>
        <h2 className="mt-2 font-display text-[clamp(1.6rem,2.4vw,2rem)] leading-tight tracking-tight">{title}</h2>
      </div>
      <p className="text-sm text-ink-soft">{note}</p>
    </div>
  );

  return (
    <div className="text-ink">
      <section className="container-x pt-[clamp(104px,12vw,140px)] pb-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow mb-5">
              <Link to={`/apartment/${apt.id}`} className="hover:text-ink">{apt.name}</Link> · Booking
            </p>
            <h1 className="display-lg">
              Book <em className="italic text-river">{shortName(apt)}</em>
            </h1>
            <p className="lead mt-5 max-w-2xl">
              Live prices and availability from our booking system. Your request comes straight to us, with no platform fees.
            </p>
          </div>
          <div className="flex flex-col gap-2 text-sm text-ink-soft lg:col-span-4 lg:items-end lg:pb-2">
            <p className="flex items-center gap-2"><MapPin size={15} className="text-river" /> {apt.location} · {apt.size}</p>
            <a href={TEL} className="flex items-center gap-2 text-ink hover:text-river"><Phone size={15} className="text-river" /> Questions? {PHONE}</a>
          </div>
        </div>
      </section>

      <section className="container-x grid items-start gap-6 pb-[clamp(56px,7vw,104px)] lg:grid-cols-2">
        <div className={panel}>
          {panelHead('Step 1', 'Dates & price', 'Pick dates, guests and send')}
          {apt.bookingScript ? (
            <BentralWidget scriptUrl={apt.bookingScript} height="1100px" title={`Booking form for ${apt.name}`} />
          ) : (
            <p className="py-16 text-center text-ink-soft">Online booking is not available yet. Please call us.</p>
          )}
        </div>
        <div className={panel}>
          {panelHead('Availability', 'Calendar', 'Live from our booking system')}
          {apt.calendarScript ? (
            <BentralWidget scriptUrl={apt.calendarScript} height="1850px" title={`Availability calendar for ${apt.name}`} />
          ) : (
            <p className="py-16 text-center text-ink-soft">The calendar is not available yet. Please call us.</p>
          )}
        </div>
      </section>
    </div>
  );
};
