import { useRef, useState } from 'react';
import { ArrowUpRight, Check, Clock, Coffee, MapPin, ShoppingBag, Utensils } from 'lucide-react';
import { PageHero } from '../home/PageHero';
import { useReveal } from '../lib/motion';

export const RestaurantsAndShopsPage = () => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'coffee' | 'dining' | 'shops'>('all');

  // Featured Kavarna Julian (Host's #1 Pick)
  const kavarnaJulian = {
    name: 'Kavarna Julian',
    category: 'coffee',
    tag: 'Coffee & Pastries',
    recommendationNote: 'Host’s #1 top pick for morning Italian coffee, freshly baked croissants & local desserts in Bovec main square.',
    distance: 'Bovec Center Square (500m / 5 min walk)',
    hours: '07:30 – 21:00 daily',
    description: 'A vibrant, friendly café in the main square offering rich espresso, freshly baked morning croissants, traditional Slovenian Gibanica cake, and artisan ice cream on a sunny terrace.',
    highlights: ['Fresh morning croissants & pastries', 'Sun-drenched main square terrace', 'Artisan espresso & local cakes', 'Child & dog friendly'],
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kavarna+Julian+Bovec'
  };

  // Restaurants & Shops Data
  const spots = [
    {
      name: 'Gostilna Sovdat',
      category: 'dining',
      tag: 'Traditional Slovenian',
      distance: '450m from Bovec center',
      hours: '12:00 – 22:00',
      description: 'Authentic local tavern serving mouthwatering Slovenian meat dishes, wild game stews, and homemade Bovec frika cheese pie.',
      highlights: ['Local meat specialties', 'Bovec cheese appetizers', 'Warm alpine hospitality'],
      image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=600&q=80',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Gostilna+Sovdat+Bovec'
    },
    {
      name: 'Letni Vrt',
      category: 'dining',
      tag: 'Terrace & Grill',
      distance: '550m from center',
      hours: '11:30 – 22:00',
      description: 'Atmospheric garden restaurant featuring wood-fired pizzas, fresh Soča trout, and rich Mediterranean-Slovenian cuisine.',
      highlights: ['Shaded garden seating', 'Fresh Soča trout', 'Great local wines'],
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Letni+Vrt+Bovec'
    },
    {
      name: 'Gostišče Vančar',
      category: 'dining',
      tag: 'Village Inn in Čezsoča',
      distance: '250m from Apartment pr Fejtne',
      hours: '11:00 – 22:00',
      description: 'Traditional village inn located right in Čezsoča, serving authentic mountain meals just a 3-minute stroll from our apartments.',
      highlights: ['Walkable from Čezsoča apts', 'Authentic cottage feel', 'Local cheese & goulash'],
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Gostisce+Vancar+Cezsoca'
    },
    {
      name: 'Gostilna pod Lipco',
      category: 'dining',
      tag: 'Traditional & Grill',
      distance: '600m from center',
      hours: '12:00 – 21:30',
      description: 'Generous portions of classic Slovenian comfort food served under old linden trees in a friendly family setting.',
      highlights: ['Hearty portions', 'Grilled steaks & trout', 'Great family value'],
      image: 'https://images.unsplash.com/photo-1484156818044-c040038b0719?w=600&q=80',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Gostilna+pod+Lipco+Bovec'
    },
    {
      name: 'Bistro 9.45',
      category: 'dining',
      tag: 'Modern Alpine Bistro',
      distance: '400m from center',
      hours: '11:00 – 22:00',
      description: 'Stylish, contemporary dining offering creative seasonal menus, craft cocktails, and high-quality local ingredients.',
      highlights: ['Modern gastronomy', 'Creative vegetarian dishes', 'Craft beers & wines'],
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Bistro+9.45+Bovec'
    },
    {
      name: 'Od ovce do izdelka',
      category: 'shops',
      tag: 'Local Cheese & Wool',
      distance: '350m from center',
      hours: '09:00 – 18:00',
      description: 'Authentic local artisan boutique offering famous Bovec sheep cheese, cottage cheese, organic wool socks, and traditional crafts.',
      highlights: ['Famous Bovec sheep cheese', 'Handmade woolen goods', '100% regional delicacies'],
      image: 'https://www.slovenec.org/wp-content/uploads/2023/10/Rokodelski-atelje-ustanovljen-od-Drustva-od-ovce-do-izdelka-je-velika-pridobitev-za-Bovec-.jpg',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Od+ovce+do+izdelka+Bovec'
    },
    {
      name: 'SPAR Bovec (Polica)',
      category: 'shops',
      tag: 'Supermarket',
      distance: '700m from center',
      hours: '08:00 – 20:00 (Mon-Sat)',
      description: 'Large modern supermarket at the entrance of Bovec with fresh produce, complete bakery, local cheeses, and large parking lot.',
      highlights: ['Full grocery selection', 'Freshly baked bread', 'Spacious parking'],
      image: 'https://www.spar.si/content/dam/sparsiwebsite/mediji/v-bovcu-se-odpira-112-trgovina-spar/nova-trgovina-sparboveclarge.jpg/_jcr_content/renditions/responsive.665.337.0,113,1619,933.noborder.1e623b2782b81839.jpg',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=SPAR+Bovec'
    },
    {
      name: 'Mercator Bovec',
      category: 'shops',
      tag: 'Supermarket (Center)',
      distance: '400m from center square',
      hours: '07:30 – 19:30 daily',
      description: 'Convenient grocery market right in the center of Bovec for quick daily shopping, cold drinks, trail snacks, and essentials.',
      highlights: ['Central location', 'Snacks & drinks', 'Daily groceries'],
      image: 'https://upload.wikimedia.org/wikipedia/commons/c/c3/Bovec_-_Mercator.jpg',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Mercator+Bovec'
    },
    {
      name: 'Šport Tekstil Bovec',
      category: 'shops',
      tag: 'Outdoor Apparel',
      distance: '500m from center',
      hours: '08:30 – 19:00',
      description: 'High-quality technical hiking boots, waterproof rain jackets, cycling jerseys, and alpine apparel for all weather conditions.',
      highlights: ['Top outdoor brands', 'Hiking footwear', 'Weatherproof gear'],
      image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=600&q=80',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sport+Tekstil+Bovec'
    },
    {
      name: 'Alpska šola Bovec',
      category: 'shops',
      tag: 'Mountaineering & Ferrata',
      distance: '600m from center',
      hours: '08:00 – 18:00',
      description: 'Specialized mountain climbing and via ferrata shop offering equipment sales, rentals, topo maps, and alpine safety gear.',
      highlights: ['Via ferrata sets', 'Climbing helmets & harnesses', 'Expert route advice'],
      image: 'https://images.unsplash.com/photo-1522163182402-834f871fd851?w=600&q=80',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Alpska+sola+Bovec'
    }
  ];

  const filteredSpots = spots.filter(spot => {
    if (activeCategory === 'all') return true;
    if (activeCategory === 'coffee') return spot.category === 'coffee';
    if (activeCategory === 'dining') return spot.category === 'dining';
    if (activeCategory === 'shops') return spot.category === 'shops';
    return true;
  });

  const root = useRef<HTMLDivElement>(null);
  useReveal(root, [activeCategory]);

  const tabs = [
    { key: 'all' as const, label: 'Everything' },
    { key: 'coffee' as const, label: 'Coffee', icon: Coffee },
    { key: 'dining' as const, label: 'Restaurants', icon: Utensils },
    { key: 'shops' as const, label: 'Shops', icon: ShoppingBag },
  ];
  const k = kavarnaJulian;

  return (
    <div ref={root} className="w-full overflow-x-clip text-ink">
      <PageHero
        eyebrow="Local guide · Food & shops"
        title={<>Where we <em className="italic text-larch-soft">eat &amp; shop</em></>}
        lead="Our own list for Bovec and Čezsoča: coffee on the square, village inns, local cheese and the shops you'll need for the mountains."
        image="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1920&q=80"
        imageAlt="Café terrace in Bovec"
      />

      <div className="border-b hairline bg-linen">
        <div className="container-x flex gap-2 overflow-x-auto py-5">
          {tabs.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setActiveCategory(key)}
              className={`btn shrink-0 !px-4 !py-2.5 ${activeCategory === key ? 'btn-dark' : 'btn-ghost'}`}
              aria-pressed={activeCategory === key}
            >
              {Icon && <Icon size={15} />} {label}
            </button>
          ))}
        </div>
      </div>

      {(activeCategory === 'all' || activeCategory === 'coffee') && (
        <section className="bg-linen pt-[clamp(56px,7vw,104px)]">
          <div className="container-x">
            <article className="grid overflow-hidden rounded-[28px] bg-pine text-paper lg:grid-cols-12">
              <div data-reveal="clip" className="relative min-h-[280px] overflow-hidden lg:col-span-6 lg:min-h-[480px]">
                <img src={k.image} alt={`${k.name}, Bovec`} loading="lazy" referrerPolicy="no-referrer" className="absolute inset-0 h-full w-full object-cover" />
              </div>
              <div data-reveal className="flex flex-col justify-between gap-10 p-8 md:p-12 lg:col-span-6">
                <div>
                  <p className="eyebrow !text-glacier mb-5">Our first stop every morning</p>
                  <h2 className="font-display text-[clamp(2.2rem,3.6vw,3.2rem)] leading-[1.05] tracking-tight">
                    Kavarna <em className="italic text-larch-soft">Julian</em>
                  </h2>
                  <p className="mt-5 leading-relaxed text-paper/75">{k.description}</p>
                  <ul className="mt-6 grid gap-2 text-sm text-paper/75 sm:grid-cols-2">
                    {k.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2.5"><Check size={15} className="flex-none text-glacier" /> {h}</li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-paper/15 pt-6">
                  <div className="grid gap-1.5 text-sm text-paper/70">
                    <span className="flex items-center gap-2"><MapPin size={14} className="text-glacier" /> {k.distance}</span>
                    <span className="flex items-center gap-2"><Clock size={14} className="text-glacier" /> {k.hours}</span>
                  </div>
                  <a href={k.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-light">
                    Open in Maps <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            </article>
          </div>
        </section>
      )}

      {filteredSpots.length > 0 && (
        <section className="bg-linen py-[clamp(56px,7vw,104px)]">
          <div className="container-x">
            <div className="mb-12 grid gap-6 lg:grid-cols-12 lg:items-end md:mb-16">
              <div className="lg:col-span-7">
                <p data-reveal className="eyebrow mb-6">Around Bovec</p>
                <h2 data-split className="display-lg">
                  {activeCategory === 'shops' ? <>Shops &amp; <em className="italic text-river">supplies</em></> :
                   activeCategory === 'dining' ? <>Places <em className="italic text-river">to eat</em></> :
                   <>Inns, bistros <em className="italic text-river">&amp; shops</em></>}
                </h2>
              </div>
              <p data-reveal className="lead lg:col-span-5 lg:pb-2">
                Opening hours change with the season, so check before you go, or ask us.
              </p>
            </div>

            <div className="grid gap-x-6 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
              {filteredSpots.map((s) => (
                <article key={s.name} className="group flex flex-col">
                  <div data-reveal="clip" className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-sand">
                    <img
                      src={s.image}
                      alt={s.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.05]"
                    />
                  </div>
                  <div data-reveal className="mt-6 flex flex-1 flex-col">
                    <p className="text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-larch">{s.tag}</p>
                    <h3 className="mt-3 font-display text-[clamp(1.6rem,2.2vw,2rem)] leading-tight tracking-tight">{s.name}</h3>
                    <p className="mt-3 leading-relaxed text-ink-soft">{s.description}</p>
                    <div className="mt-5 grid gap-1.5 border-t hairline pt-4 text-sm text-ink-soft">
                      <span className="flex items-center gap-2"><MapPin size={14} className="text-river" /> {s.distance}</span>
                      <span className="flex items-center gap-2"><Clock size={14} className="text-river" /> {s.hours}</span>
                    </div>
                    <div className="mt-auto pt-6">
                      <a href={s.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !py-3">
                        Open in Maps <ArrowUpRight size={15} />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
