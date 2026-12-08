import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useReveal } from '../lib/motion';

const GUIDES = [
  {
    no: '01',
    title: 'Rafting, canyons & sky',
    kicker: 'Activities',
    text: 'White water on the Soča, canyoning in Sušec, the Učja zipline and tandem jumps over the Julian Alps, with the partners we trust.',
    image:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_387shkKkmXDrcfmHjvQKC7VHsui%2Fhf_20260222_214627_1bb348aa-0921-45b8-b0cd-7cba3b6debae.jpeg&w=1280&q=85',
    link: '/activities',
  },
  {
    no: '02',
    title: 'Trails & mountain passes',
    kicker: 'Hike & cycle',
    text: 'The Soča Trail, Virje waterfall, the road up to Mangart Saddle, Predel Pass and the ridge rides of Stol.',
    image: '/images/trail-heather.jpg',
    link: '/hike-and-cycle',
  },
  {
    no: '03',
    title: 'Where we eat & shop',
    kicker: 'Food & local',
    text: 'Our morning coffee spot, the gostilna we send everyone to, Bovec sheep cheese and where to buy what you forgot.',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1280&q=80',
    link: '/restaurants-and-shops',
  },
];

export function GuideSection() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  return (
    <section ref={root} id="local-guide" className="bg-linen py-[clamp(56px,7vw,104px)] scroll-mt-20">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end mb-10 md:mb-14">
          <div className="lg:col-span-7">
            <p data-reveal className="eyebrow mb-6">Local guide</p>
            <h2 data-split className="display-lg text-ink">The valley, the way <em className="italic text-river">we live it</em></h2>
          </div>
          <p data-reveal className="lead lg:col-span-5">
            The places we actually send our friends to, not a list copied from a brochure.
          </p>
        </div>

        <div className="swipe-row flex gap-4 overflow-x-auto snap-x snap-mandatory md:grid md:overflow-visible md:gap-5 md:grid-cols-3" data-stagger>
          {GUIDES.map((g, i) => (
            <Link
              key={g.no}
              to={g.link}
              className="group relative flex w-[84%] shrink-0 snap-start flex-col overflow-hidden rounded-[24px] bg-paper md:w-auto"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={g.image}
                  alt=""
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-pine/80 via-pine/10 to-transparent" />
                <span className="absolute left-5 top-5 font-display text-paper/90 text-lg">{g.no}</span>
                <span className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-paper text-ink transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight size={18} />
                </span>
                <div className="absolute inset-x-5 bottom-5 text-paper">
                  <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-glacier">{g.kicker}</p>
                  <h3 className="font-display text-[1.75rem] leading-tight mt-2 tracking-tight">{g.title}</h3>
                </div>
              </div>
              <p className="p-6 text-sm text-ink-soft leading-relaxed">{g.text}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
