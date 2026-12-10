import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { useReveal } from '../lib/motion';

interface ActivitiesSectionProps {
  onOpenInquiry?: (experienceTitle: string) => void;
}

const WATER_PARTNERS = [
  { name: 'Aqua Tours', url: 'https://aquatoursbovec.com/sl/' },
  { name: 'Soča Adventure', url: 'https://www.soca-adventure.com/' },
  { name: 'Everything Bovec', url: 'https://everythingbovec.com/' },
];

type Card = {
  label: string;
  title: string;
  text: string;
  facts: string[];
  image: string;
  alt: string;
  cta: { label: string; href?: string; to?: string };
};

const CARDS: Card[] = [
  {
    label: 'Učja canyon · Soča Rafting',
    title: 'Zipline over the canyon',
    text: 'Ten steel lines up to 200 m above the Učja canyon, at up to 60 km/h, with the Alps all around.',
    facts: ['10 lines, about 4 km in total', 'Up to 200 m above the canyon floor', 'Instructors on every line'],
    image: 'https://images.unsplash.com/photo-1533587851505-d119e13fa0d7?w=1200&q=80',
    alt: 'Zipline over the Učja canyon near Bovec',
    cta: { label: 'Book via Soča Rafting', href: 'https://www.socarafting.si/' },
  },
  {
    label: 'Bovec airfield · Skydive Bovec',
    title: 'Tandem skydive',
    text: 'About a minute of freefall from 4,000 m above the Bovec airfield, with Triglav on the horizon.',
    facts: ['Jump from 4,000 m', 'Around 60 s of freefall', 'Certified tandem master, photo and video'],
    image:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_387shkKkmXDrcfmHjvQKC7VHsui%2Fhf_20260222_215229_27d6bf17-7da2-4df9-8026-b33b2b90e9c1.jpeg&w=1280&q=85',
    alt: 'Tandem skydiving over the Bovec airfield',
    cta: { label: 'Book via Skydive Bovec', href: 'https://www.skydivebovec.com/sl/' },
  },
  {
    label: 'Our own · Delivered to your door',
    title: 'E-bike rental',
    text: 'Ride the river trails and villages on one of our two fat-tyre e-bikes, delivered to your apartment.',
    facts: ['750 W motor, up to 70 km range', 'Helmets, locks and repair kit included', 'Trail tips and GPX maps from us'],
    image: 'https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?w=1200&q=80',
    alt: 'Fat-tyre e-bike on a mountain trail',
    cta: { label: 'Rent an e-bike', to: '/#najem-ekoles' },
  },
];

const Facts = ({ list, dark }: { list: string[]; dark?: boolean }) => (
  <ul className={`grid gap-2 text-sm ${dark ? 'text-paper/75' : 'text-ink-soft'}`}>
    {list.map((f) => (
      <li key={f} className="flex items-center gap-2.5">
        <Check size={15} className={`flex-none ${dark ? 'text-glacier' : 'text-river'}`} /> {f}
      </li>
    ))}
  </ul>
);

export const ActivitiesSection = (_props: ActivitiesSectionProps) => {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  return (
    <section ref={root} id="activities" className="bg-linen py-[clamp(56px,7vw,104px)] text-ink">
      <div className="container-x">
        <div className="mb-12 grid gap-8 lg:grid-cols-12 lg:items-end md:mb-16">
          <div className="lg:col-span-7">
            <p data-reveal className="eyebrow mb-6">Out in the valley</p>
            <h2 data-split className="display-lg">
              Big days, <em className="italic text-river">booked with locals</em>
            </h2>
          </div>
          <p data-reveal className="lead lg:col-span-5 lg:pb-2">
            Rafting, canyoning, ziplines and skydiving with the Bovec outfitters we send our own guests to, plus
            our e-bikes for the days in between.
          </p>
        </div>

        {/* On the water: the big one */}
        <article className="grid overflow-hidden rounded-[28px] bg-pine text-paper lg:grid-cols-12">
          <div data-reveal="clip" className="relative min-h-[300px] overflow-hidden lg:col-span-7 lg:min-h-[520px]">
            <img
              src="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_387shkKkmXDrcfmHjvQKC7VHsui%2Fhf_20260222_214627_1bb348aa-0921-45b8-b0cd-7cba3b6debae.jpeg&w=1280&q=85"
              alt="Rafting on the emerald Soča river"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div data-reveal className="flex flex-col justify-between gap-10 p-8 md:p-12 lg:col-span-5">
            <div>
              <p className="eyebrow !text-glacier mb-5">On the Soča</p>
              <h3 className="font-display text-[clamp(2rem,3.2vw,2.8rem)] leading-[1.05] tracking-tight">
                Rafting &amp; <em className="italic text-larch-soft">canyoning</em>
              </h3>
              <p className="mt-5 leading-relaxed text-paper/75">
                Class II–IV rapids through limestone gorges, or jumps and slides into turquoise pools in the Sušec
                and Fratarica canyons.
              </p>
              <div className="mt-6">
                <Facts dark list={['Rapids for first-timers and old hands', 'Licensed local guides', 'Wetsuit and safety gear included']} />
              </div>
            </div>
            <div>
              <p className="mb-4 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-paper/55">Book with our partners</p>
              <div className="flex flex-wrap gap-2">
                {WATER_PARTNERS.map((p) => (
                  <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light !px-4 !py-3">
                    {p.name} <ArrowUpRight size={14} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </article>

        <div className="swipe-row mt-[clamp(48px,6vw,80px)] flex gap-4 overflow-x-auto snap-x snap-mandatory md:grid md:grid-cols-2 md:gap-x-6 md:gap-y-12 md:overflow-visible lg:grid-cols-3">
          {CARDS.map((c) => (
            <article key={c.title} className="group flex w-[84%] shrink-0 snap-start flex-col md:w-auto">
              <div data-reveal="clip" className="relative aspect-[4/3] overflow-hidden rounded-[24px]">
                <img
                  src={c.image}
                  alt={c.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.05]"
                />
              </div>
              <div data-reveal className="mt-6 flex flex-1 flex-col">
                <p className="text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-larch">{c.label}</p>
                <h3 className="mt-3 font-display text-[clamp(1.75rem,2.6vw,2.25rem)] leading-tight tracking-tight">{c.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{c.text}</p>
                <div className="mt-5">
                  <Facts list={c.facts} />
                </div>
                <div className="mt-auto pt-7">
                  {c.cta.to ? (
                    <Link to={c.cta.to} className="btn btn-primary">{c.cta.label} <ArrowUpRight size={15} /></Link>
                  ) : (
                    <a href={c.cta.href} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                      {c.cta.label} <ArrowUpRight size={15} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
