import { ArrowUpRight, Phone } from 'lucide-react';
import { ebikeModels } from '../data';

const FALLBACK = 'https://images.unsplash.com/photo-1544191696-102dbdaeeaa0?w=1280&q=80';
const PHONE = '+38670316806';

/** E-bike presentation with prices. Rentals are arranged by phone or inquiry, no online booking. */
export function EBikeOffer() {
  const bike = ebikeModels[0];
  const prices = [
    { label: 'Short ride', time: '1–2 hours', price: bike.shortCruisePrice },
    { label: 'Half day', time: 'up to 4 hours', price: bike.halfDayPrice },
    { label: 'Full day', time: '08:00–19:00', price: bike.fullDayPrice },
    { label: 'Multi-day', time: 'per day, 2+ days', price: bike.multiDayPricePerDay },
  ];

  return (
    <div className="grid overflow-hidden rounded-[28px] bg-linen text-ink lg:grid-cols-2">
      <div className="relative min-h-[260px] bg-sand">
        <img
          src={bike.image}
          alt={bike.name}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={(e) => {
            if (e.currentTarget.src !== FALLBACK) e.currentTarget.src = FALLBACK;
          }}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <span className="absolute left-5 top-5 rounded-full bg-paper/90 px-3.5 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink backdrop-blur">
          2 bikes · house fleet
        </span>
      </div>

      <div className="flex flex-col p-6 sm:p-8">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-larch">Our e-bike</p>
        <h3 className="mt-3 font-display text-3xl tracking-tight sm:text-4xl">Headeer BK20 fat-tire e-bike</h3>
        <p className="mt-4 leading-relaxed text-ink-soft">
          Wide 20″ fat tires, rear suspension and a 750 W motor with up to 70 km of range. Comfortable on the river
          paths, gravel roads and the climb to Slap Boka.
        </p>

        <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-ink/10">
          {prices.map((p) => (
            <div key={p.label} className="bg-paper p-4 sm:p-5">
              <dt className="text-sm text-ink-soft">
                {p.label} <span className="block text-xs opacity-70">{p.time}</span>
              </dt>
              <dd className="mt-2 font-display text-2xl text-ink">€{p.price}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 flex flex-wrap gap-3">
          <a href={`tel:${PHONE}`} className="btn btn-primary">
            <Phone size={16} /> Call to reserve
          </a>
          <a href="#/#contact" className="btn btn-ghost">
            Send an inquiry <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </div>
  );
}
