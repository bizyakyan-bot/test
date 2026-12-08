import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, BedDouble, Bike, CalendarDays, MapPin, Maximize2, MessageCircle, Tag } from 'lucide-react';
import { apartments } from '../data';
import { useReveal } from '../lib/motion';

const TAGLINES: Record<string, string> = {
  'Čezsoča': 'Two bedrooms, two terraces, five minutes on foot to the river beach.',
  'Soča': 'A cosy garden apartment in the upper valley, with the mountains right outside.',
  'Trnovo ob Soči': 'Room for the whole crew between Bovec and Kobarid.',
};

const BENEFITS = [
  { icon: Tag, title: 'Our best rate', text: 'No platform service fees on top.' },
  { icon: MessageCircle, title: 'Talk to us', text: 'Questions and special requests go straight to your hosts.' },
  { icon: Bike, title: 'E-bikes to your door', text: 'Guests can rent our e-bikes, delivered to the apartment.' },
];

export function StaysSection() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  return (
    <section ref={root} id="accommodation" className="relative bg-paper py-[clamp(56px,7vw,104px)] scroll-mt-20">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end mb-10 md:mb-14">
          <div className="lg:col-span-7">
            <p data-reveal className="eyebrow mb-6">The stays</p>
            <h2 data-split className="display-lg text-ink">
              Three homes, <em className="italic text-river">one valley</em>
            </h2>
          </div>
          <p data-reveal className="lead lg:col-span-5 lg:pb-2">
            Each apartment is our own: cleaned and checked by us, stocked with local tips, and close to the Soča,
            the trails and the bakery.
          </p>
        </div>

        <div className="swipe-row flex gap-4 overflow-x-auto snap-x snap-mandatory md:grid md:overflow-visible md:gap-x-6 md:gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {apartments.map((apt, i) => {
            const from = apt.price.match(/€\s?\d+/)?.[0].replace(/\s/, '') ?? apt.price;
            const name = apt.name.replace(/^Apartment\s+/i, '');
            return (
              <article key={apt.id} className="group flex w-[84%] shrink-0 snap-start flex-col md:w-auto">
                <Link
                  to={`/apartment/${apt.id}`}
                  state={{ from: '/#accommodation' }}
                  data-reveal="clip"
                  className="relative block overflow-hidden rounded-[24px] aspect-[4/3]"
                  aria-label={`View ${apt.name}`}
                >
                  <img
                    src={apt.images[0]}
                    alt={`${apt.name}, ${apt.location}`}
                    loading="lazy"
                    onError={(e) => {
                      // Some hotlinked photos refuse to load; fall back to the next photo.
                      const img = e.currentTarget;
                      const next = Number(img.dataset.fallback || 0) + 1;
                      if (next < apt.images.length) {
                        img.dataset.fallback = String(next);
                        img.src = apt.images[next];
                      }
                    }}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.05]"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-paper/90 backdrop-blur px-3.5 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink">
                    0{i + 1} / 0{apartments.length}
                  </span>
                  <span className="absolute right-4 bottom-4 rounded-full bg-ink/80 backdrop-blur px-4 py-2 text-sm text-paper">
                    from <span className="font-display text-lg">{from}</span> / night
                  </span>
                </Link>

                <div data-reveal className="mt-6 flex flex-1 flex-col">
                  <p className="flex items-center gap-2 text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-larch">
                    <MapPin size={14} /> {apt.location}
                  </p>
                  <h3 className="font-display text-[clamp(1.75rem,2.6vw,2.25rem)] leading-tight tracking-tight text-ink mt-3">
                    {name.charAt(0).toUpperCase() + name.slice(1)}
                  </h3>
                  <p className="mt-3 text-ink-soft leading-relaxed">
                    {TAGLINES[apt.location] ?? apt.amenities.slice(0, 3).join(' · ')}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink">
                    <li className="flex items-center gap-2"><Maximize2 size={15} className="text-river" /> {apt.size}</li>
                    <li className="flex items-center gap-2"><BedDouble size={15} className="text-river" /> {apt.beds}</li>
                  </ul>
                  <div className="mt-auto pt-6 flex gap-2">
                    <Link to={`/booking/${apt.id}`} className="btn btn-primary !px-4 whitespace-nowrap">
                      <CalendarDays size={15} /> Check dates
                    </Link>
                    <Link to={`/apartment/${apt.id}`} state={{ from: '/#accommodation' }} className="btn btn-ghost !px-4 whitespace-nowrap">
                      Details <ArrowUpRight size={15} />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Book direct */}
        <div data-reveal className="mt-[clamp(48px,6vw,80px)] overflow-hidden rounded-[28px] bg-pine text-paper">
          <div className="grid gap-10 p-8 md:p-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-4">
              <p className="eyebrow !text-glacier mb-4">Book direct</p>
              <h3 className="font-display text-[clamp(1.9rem,3vw,2.6rem)] leading-tight tracking-tight">
                Book with us, <em className="italic text-larch-soft">not the platform</em>
              </h3>
            </div>
            <ul className="grid gap-4 sm:gap-6 sm:grid-cols-3 lg:col-span-5">
              {BENEFITS.map(({ icon: Icon, title, text }) => (
                <li key={title}>
                  <Icon size={20} className="text-glacier" />
                  <p className="mt-2 font-semibold sm:mt-3">{title}</p>
                  <p className="mt-1 hidden text-sm leading-relaxed text-paper/65 sm:block">{text}</p>
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-3 lg:col-span-3 lg:items-end">
              <Link to="/accommodations/all" state={{ from: '/#accommodation' }} className="btn btn-light">
                Check availability <ArrowUpRight size={16} />
              </Link>
              <a href="tel:+38670316806" className="text-sm text-paper/70 hover:text-paper transition-colors">or call +386 70 316 806</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
