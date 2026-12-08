import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Utensils, 
  Coffee, 
  ShoppingBag, 
  MapPin, 
  Clock, 
  Check, 
  ExternalLink, 
  Star, 
  ArrowLeft,
  Compass,
  Heart
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHero } from '../home/PageHero';

export const StickyBackButton = ({ to = '/' }: { to?: string }) => (
  <div className="fixed top-24 left-4 md:left-8 z-40">
    <Link
      to={to}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-paper text-ink font-semibold text-xs uppercase tracking-[0.12em] border border-ink/15 hover:border-river hover:text-river transition-all backdrop-blur-md"
    >
      <ArrowLeft size={16} /> Back to Guide
    </Link>
  </div>
);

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

  return (
    <div className="bg-transparent min-h-screen text-ink">
      <StickyBackButton to="/#local-guide" />

      {/* Hero Header */}
      <PageHero
        eyebrow="Local guide · Food & shops"
        title={<>Restaurants & <em className="italic text-larch-soft">Shops</em></>}
        lead="Discover host-recommended dining, coffee spots like Kavarna Julian, local sheep cheese boutiques, and essential outdoor shops."
        image="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1920&q=80"
        imageAlt="Restaurants & Shops in Bovec"
      />

      {/* Main Content Area */}
      <div className="py-16 px-4 md:px-16 max-w-7xl mx-auto space-y-16">

        {/* Filter Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-6 py-2.5 rounded-full font-extrabold text-xs uppercase tracking-widest transition-all ${
              activeCategory === 'all'
                ? 'bg-river text-paper'
                : 'bg-linen border border-ink/10 text-ink-soft hover:text-ink hover:bg-sand'
            }`}
          >
            All Locations
          </button>
          <button
            onClick={() => setActiveCategory('coffee')}
            className={`px-6 py-2.5 rounded-full font-extrabold text-xs uppercase tracking-widest transition-all flex items-center gap-2 ${
              activeCategory === 'coffee'
                ? 'bg-river text-paper'
                : 'bg-linen border border-ink/10 text-ink-soft hover:text-ink hover:bg-sand'
            }`}
          >
            <Coffee size={14} /> Coffee & Pastries
          </button>
          <button
            onClick={() => setActiveCategory('dining')}
            className={`px-6 py-2.5 rounded-full font-extrabold text-xs uppercase tracking-widest transition-all flex items-center gap-2 ${
              activeCategory === 'dining'
                ? 'bg-river text-paper'
                : 'bg-linen border border-ink/10 text-ink-soft hover:text-ink hover:bg-sand'
            }`}
          >
            <Utensils size={14} /> Restaurants & Dining
          </button>
          <button
            onClick={() => setActiveCategory('shops')}
            className={`px-6 py-2.5 rounded-full font-extrabold text-xs uppercase tracking-widest transition-all flex items-center gap-2 ${
              activeCategory === 'shops'
                ? 'bg-river text-paper'
                : 'bg-linen border border-ink/10 text-ink-soft hover:text-ink hover:bg-sand'
            }`}
          >
            <ShoppingBag size={14} /> Markets & Gear Shops
          </button>
        </div>

        {/* HOST'S #1 FEATURED SPOT: KAVARNA JULIAN */}
        {(activeCategory === 'all' || activeCategory === 'coffee') && (
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-paper rounded-3xl overflow-hidden border border-river/30 bg-paper shadow-2xl"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
              <div className="lg:col-span-6 relative h-64 lg:h-full min-h-[300px]">
                <img 
                  src={kavarnaJulian.image} 
                  alt={kavarnaJulian.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-river text-paper font-semibold text-[11px] uppercase tracking-[0.12em] px-3.5 py-1.5 rounded-full flex items-center gap-1.5">
                  <Star size={14} className="fill-paper" /> Host’s #1 Coffee Pick
                </div>
              </div>

              <div className="lg:col-span-6 p-6 sm:p-8 md:p-10 space-y-6 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-xs text-river font-bold uppercase tracking-widest">
                    <Coffee size={16} /> Bovec Town Center Square
                  </div>

                  <h3 className="font-display text-3xl sm:text-4xl text-ink tracking-tight">
                    {kavarnaJulian.name}
                  </h3>

                  <div className="p-3.5 rounded-xl bg-river/10 border border-river/20 text-river text-xs font-medium leading-relaxed">
"{kavarnaJulian.recommendationNote}"
                  </div>

                  <p className="text-ink-soft text-sm font-light leading-relaxed">
                    {kavarnaJulian.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-ink-soft pt-2">
                    <div className="flex items-center gap-2">
                      <MapPin size={14} className="text-river flex-shrink-0" />
                      <span>{kavarnaJulian.distance}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock size={14} className="text-river flex-shrink-0" />
                      <span>{kavarnaJulian.hours}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-ink/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {kavarnaJulian.highlights.slice(0, 2).map((h, idx) => (
                      <span key={idx} className="bg-linen text-ink text-xs px-2.5 py-1 rounded-lg">
                        {h}
                      </span>
                    ))}
                  </div>
                  <a
                    href={kavarnaJulian.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-6 py-3 rounded-full bg-river hover:bg-river-deep text-paper font-semibold text-xs uppercase tracking-[0.12em] inline-flex items-center justify-center gap-2 transition-all"
                  >
                    <span>Open in Maps</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* SPOTS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredSpots.map((spot, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-paper rounded-3xl overflow-hidden border border-ink/10 hover:border-river/40 transition-all shadow-2xl flex flex-col justify-between group bg-linen"
            >
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={spot.image} 
                  alt={spot.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-pine/85 via-pine/30 to-transparent" />
                
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-paper/90 backdrop-blur-md text-river font-semibold text-[11px] uppercase tracking-[0.12em] border border-river/25">
                    {spot.tag}
                  </span>
                </div>

                <div className="absolute bottom-4 left-6 right-6">
                  <h3 className="font-display text-2xl text-paper tracking-tight group-hover:text-larch-soft transition-colors">
                    {spot.name}
                  </h3>
                </div>
              </div>

              <div className="p-6 space-y-6 flex-1 flex flex-col justify-between">
                <p className="text-ink-soft text-sm font-light leading-relaxed">
                  {spot.description}
                </p>

                <div className="space-y-2 text-xs text-ink-soft py-2 border-y border-ink/10">
                  <div className="flex items-center gap-2">
                    <MapPin size={14} className="text-river flex-shrink-0" />
                    <span>{spot.distance}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={14} className="text-river flex-shrink-0" />
                    <span>{spot.hours}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-[11px] uppercase font-bold text-ink-soft tracking-wider">Highlights:</p>
                  <ul className="space-y-1">
                    {spot.highlights.map((h, idx) => (
                      <li key={idx} className="flex items-center text-xs text-ink-soft">
                        <Check size={14} className="text-river mr-2 flex-shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-ink/10">
                  <a
                    href={spot.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 rounded-xl bg-linen hover:bg-river-deep hover:text-paper border border-ink/10 hover:border-river text-ink font-bold text-xs uppercase tracking-widest inline-flex items-center justify-center gap-2 transition-all"
                  >
                    <span>View Location on Map</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
};
