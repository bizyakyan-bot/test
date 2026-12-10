import { useRef, useState } from 'react';
import { ArrowUpRight, Bike, Check, Clock, MapPin, Mountain } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHero } from '../home/PageHero';
import { useReveal } from '../lib/motion';

export const HikeAndCyclePage = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'hiking' | 'cycling'>('all');

  // Hiking Trails Data
  const hikingTrails = [
    {
      id: 'hike-soca-trail',
      name: 'Soča Trail (Soška Pot)',
      category: 'hiking',
      difficulty: 'Easy to Moderate',
      diffColor: 'bg-river/15 text-river border-river/30',
      distance: '25 km total (Modular 8 km sections)',
      duration: '2 - 7 hrs',
      elevation: '+350m',
      highlight: 'Great Soča Gorge & Suspension Bridges',
      description: 'The legendary river trail connecting Trenta spring to Bovec. Walk through ancient forests, emerald river pools, and wooden footbridges over deep gorges.',
      image: '/images/trail-sign.jpg',
      tips: ['Modular sections allow easy 2-hour family walks', 'Passes right by Kršovec gorges', 'Wear sturdy trail shoes']
    },
    {
      id: 'hike-virje',
      name: 'Slap Virje & Glijun Spring',
      category: 'hiking',
      difficulty: 'Easy Family Walk',
      diffColor: 'bg-river/15 text-river border-river/30',
      distance: '3.5 km roundtrip',
      duration: '1 - 1.5 hrs',
      elevation: '+110m',
      highlight: 'Fairytale Emerald Waterfall Pool',
      description: 'Fairytale waterfall dropping into an icy turquoise pool near Plužna village. Follow the path further to discover Izvir Glijuna karst spring.',
      image: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=800&q=80',
      tips: ['Great morning or evening stroll from Bovec', 'Picturesque photo spot', 'Shaded forest trail']
    },
    {
      id: 'hike-mangart',
      name: 'Mangartsko Sedlo Saddle',
      category: 'hiking',
      difficulty: 'Moderate Alpine',
      diffColor: 'bg-amber-50 text-amber-700 border-amber-300',
      distance: '5 - 8 km ridge loops',
      duration: '2.5 - 4 hrs',
      elevation: '+450m',
      highlight: 'Slovenia’s Highest Alpine Panorama',
      description: 'Drive up Slovenia’s highest road to Mangart Saddle (2,055m) and hike along panoramic alpine ridges overlooking Italy and Austria.',
      image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
      tips: ['Accessible by car/shuttle in summer', 'Uninterrupted 360° Alpine views', 'Bring warm windproof layer']
    },
    {
      id: 'hike-boka',
      name: 'Slap Boka Waterfall Viewpoint',
      category: 'hiking',
      difficulty: 'Moderate Climb',
      diffColor: 'bg-blue-50 text-blue-700 border-blue-200',
      distance: '4 km roundtrip',
      duration: '1.5 hrs',
      elevation: '+230m',
      highlight: '144m Vertical Waterfall',
      description: 'A rewarding climb to the upper wooden viewpoint of Slovenia’s most magnificent waterfall, cascading 144 meters down sheer limestone cliffs.',
      image: 'https://images.unsplash.com/photo-1434725039720-aaad6dd32dfe?w=800&q=80',
      tips: ['Most impressive in spring & after rain', 'Rocky trail with steps', 'Located 5 min drive from Bovec']
    }
  ];

  // Cycling Routes Data
  const cyclingRoutes = [
    {
      id: 'cycle-soca-trail',
      name: 'Soča River Valley Bike Path',
      category: 'cycling',
      difficulty: 'Easy / Leisure',
      diffColor: 'bg-river/15 text-river border-river/30',
      distance: '16 km',
      duration: '1.5 - 2 hrs',
      elevation: '+180m',
      highlight: 'Riverside Riding Čezsoča – Žaga',
      description: 'Gentle, picturesque ride along gravel and quiet paved backroads through Čezsoča and Žaga. Ideal for family e-bike excursions.',
      image: 'https://images.unsplash.com/photo-1471506480208-91b3a4cc78be?w=800&q=80',
      tips: ['Suitable for all bike types & E-bikes', 'Stops at beach picnic spots', 'Direct access from our apartments']
    },
    {
      id: 'cycle-lepena',
      name: 'Lepena Valley Scenic Ride',
      category: 'cycling',
      difficulty: 'Moderate',
      diffColor: 'bg-blue-50 text-blue-700 border-blue-200',
      distance: '24 km roundtrip',
      duration: '2.5 hrs',
      elevation: '+380m',
      highlight: 'Great Soča Gorge & Šumnik Grove',
      description: 'Scenic climb through romantic Lepena valley ending at Dom dr. Klementa Juga, featuring crystal clear stream pools.',
      image: 'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=800&q=80',
      tips: ['Very little traffic', 'Perfect for E-Bike battery range', 'Charming alpine mountain hut at top']
    },
    {
      id: 'cycle-predel',
      name: 'Predel Pass & Lake Predil Challenge',
      category: 'cycling',
      difficulty: 'Hard Road Cycling',
      diffColor: 'bg-amber-50 text-amber-700 border-amber-300',
      distance: '36 km roundtrip',
      duration: '3 - 4 hrs',
      elevation: '+980m',
      highlight: 'Cross-Border Alpine Lake Ride',
      description: 'Legendary road climb up Predel mountain pass (1,156m) into Tarvisio, Italy, descending to turquoise Lake Predil.',
      image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80',
      tips: ['Bring passport for Italian border', 'Exceptional road asphalt quality', 'Stop at Lake Predil beach cafe']
    },
    {
      id: 'cycle-stol',
      name: 'Mt. Stol Ridge MTB Singletrack',
      category: 'cycling',
      difficulty: 'Challenging Mountain Bike',
      diffColor: 'bg-red-50 text-red-700 border-red-200',
      distance: '28 km loop',
      duration: '3.5 - 5 hrs',
      elevation: '+1,150m',
      highlight: 'Longest Panoramic Ridge in Julian Alps',
      description: 'Epic mountain bike ascent up Mt. Stol ridge, rewarding riders with 360° views stretching from Kanin to the Adriatic Sea.',
      image: 'https://images.unsplash.com/photo-1544191696-102dbdaeeaa0?w=800&q=80',
      tips: ['Requires solid MTB technique or E-MTB', 'Unmatched ridge panoramas', 'Download offline GPS GPX track']
    }
  ];

  const root = useRef<HTMLDivElement>(null);
  useReveal(root, [activeTab]);

  const groups = [
    { key: 'hiking' as const, eyebrow: 'On foot', title: <>Hiking <em className="italic text-river">trails</em></>, lead: 'Gorges, waterfalls and alpine ridges, from easy family walks to big mountain days.', list: hikingTrails },
    { key: 'cycling' as const, eyebrow: 'On two wheels', title: <>Cycling &amp; <em className="italic text-river">MTB routes</em></>, lead: 'Quiet valley roads, a classic mountain pass and ridge singletrack.', list: cyclingRoutes },
  ];
  const tabs = [
    { key: 'all' as const, label: 'All routes' },
    { key: 'hiking' as const, label: 'Hiking', icon: Mountain },
    { key: 'cycling' as const, label: 'Cycling', icon: Bike },
  ];

  return (
    <div ref={root} className="w-full overflow-x-clip text-ink">
      <PageHero
        eyebrow="Local guide · Hike & cycle"
        title={<>Hike &amp; <em className="italic text-larch-soft">cycle</em></>}
        lead="Our favourite trails, river paths, road passes and singletrack in the Julian Alps, with tips from people who ride and walk them."
        image="/images/trail-river.jpg"
        imageAlt="Trail along the Soča river near Bovec"
      />

      <div className="border-b hairline bg-linen">
        <div className="container-x flex gap-2 overflow-x-auto py-5">
          {tabs.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`btn shrink-0 !px-4 !py-2.5 ${activeTab === key ? 'btn-dark' : 'btn-ghost'}`}
              aria-pressed={activeTab === key}
            >
              {Icon && <Icon size={15} />} {label}
            </button>
          ))}
        </div>
      </div>

      {groups
        .filter((g) => activeTab === 'all' || activeTab === g.key)
        .map((g, gi) => (
          <section key={g.key} className={`py-[clamp(56px,7vw,104px)] ${gi % 2 ? 'bg-paper' : 'bg-linen'}`}>
            <div className="container-x">
              <div className="mb-12 grid gap-6 lg:grid-cols-12 lg:items-end md:mb-16">
                <div className="lg:col-span-7">
                  <p data-reveal className="eyebrow mb-6">{g.eyebrow}</p>
                  <h2 data-split className="display-lg">{g.title}</h2>
                </div>
                <p data-reveal className="lead lg:col-span-5 lg:pb-2">{g.lead}</p>
              </div>

              <div className="grid gap-x-6 gap-y-16 md:grid-cols-2">
                {g.list.map((t) => (
                  <article key={t.id} className="group flex flex-col">
                    <div data-reveal="clip" className="relative aspect-[16/10] overflow-hidden rounded-[24px] bg-sand">
                      <img
                        src={t.image}
                        alt={t.name}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.05]"
                      />
                      <span className="absolute left-4 top-4 rounded-full bg-paper/90 px-3.5 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink backdrop-blur">
                        {t.difficulty}
                      </span>
                    </div>
                    <div data-reveal className="mt-6 flex flex-1 flex-col">
                      <p className="text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-larch">{t.highlight}</p>
                      <h3 className="mt-3 font-display text-[clamp(1.75rem,2.6vw,2.25rem)] leading-tight tracking-tight">{t.name}</h3>
                      <p className="mt-3 leading-relaxed text-ink-soft">{t.description}</p>
                      <dl className="mt-6 grid grid-cols-3 border-y hairline py-4">
                        {[
                          ['Distance', t.distance, MapPin],
                          ['Time', t.duration, Clock],
                          ['Climb', t.elevation, Mountain],
                        ].map(([label, value, Icon]: any) => (
                          <div key={label} className="pr-3">
                            <dt className="flex items-center gap-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.1em] text-ink-soft sm:text-[0.7rem] sm:tracking-[0.16em]">
                              <Icon size={13} className="text-river" /> {label}
                            </dt>
                            <dd className="mt-1.5 text-sm font-medium text-ink">{value}</dd>
                          </div>
                        ))}
                      </dl>
                      <ul className="mt-5 grid gap-2 text-sm text-ink-soft">
                        {t.tips.map((tip) => (
                          <li key={tip} className="flex items-start gap-2.5">
                            <Check size={15} className="mt-0.5 flex-none text-river" /> {tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        ))}

      <section className="bg-paper pb-[clamp(56px,7vw,104px)] pt-4">
        <div className="container-x">
          <div data-reveal className="grid items-center gap-8 overflow-hidden rounded-[28px] bg-pine p-8 text-paper md:p-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="eyebrow !text-glacier mb-4">Our e-bikes</p>
              <h3 className="font-display text-[clamp(1.9rem,3vw,2.6rem)] leading-tight tracking-tight">
                Ride the valley <em className="italic text-larch-soft">without the climb</em>
              </h3>
              <p className="mt-4 max-w-xl leading-relaxed text-paper/70">
                Our two fat-tyre e-bikes are delivered to your apartment, with helmets and locks included.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Link to="/#najem-ekoles" className="btn btn-light">
                Rent an e-bike <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
