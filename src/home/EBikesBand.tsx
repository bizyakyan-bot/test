import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { EBikeOffer } from './EBikeOffer';
import { useReveal } from '../lib/motion';

const PERKS = ['Fat-tire e-bikes', 'Helmet & lock included', 'Delivered to your apartment'];

export function EBikesBand() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  return (
    <section ref={root} id="najem-ekoles" className="relative bg-pine text-paper pt-[clamp(56px,7vw,104px)] pb-[clamp(56px,7vw,104px)] scroll-mt-20">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end mb-10">
          <div className="lg:col-span-7">
            <p data-reveal className="eyebrow !text-glacier mb-6">E-bike rental</p>
            <h2 data-split className="display-lg">
              Ride the valley <em className="italic text-larch-soft">on our bikes</em>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p data-reveal className="text-paper/70 text-lg leading-relaxed">
              Two e-bikes of our own, just for our guests. Give us a call or send a message, and we’ll have one ready at
              your door in Čezsoča or Bovec.
            </p>
            <ul data-stagger className="mt-6 flex flex-wrap gap-2">
              {PERKS.map((p) => (
                <li key={p} className="rounded-full border border-paper/20 px-4 py-2 text-[0.8rem] text-paper/85">{p}</li>
              ))}
            </ul>
          </div>
        </div>

        <div data-reveal>
          <EBikeOffer />
        </div>

        {/* Guest extras: the shop lives on its own page now */}
        <Link
          to="/shop"
          data-reveal
          className="group mt-6 flex flex-col gap-5 rounded-[24px] border border-paper/15 p-6 md:p-8 transition-colors hover:bg-paper/[0.04] sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-center gap-5">
            <img src="/1st_e_cap_1.jpeg" alt="" loading="lazy" className="h-16 w-16 rounded-2xl object-cover" />
            <div>
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-glacier">Guest extras</p>
              <p className="font-display text-2xl tracking-tight mt-1">Soca Valley Hub caps &amp; tees</p>
              <p className="text-sm text-paper/60 mt-1">Try them on and buy them during your stay.</p>
            </div>
          </div>
          <span className="btn btn-outline-light self-start sm:self-auto">
            Visit the shop <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </Link>
      </div>
    </section>
  );
}
