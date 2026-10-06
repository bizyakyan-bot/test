import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { Language, translations } from '../translations';

interface GalleryItem {
  id: string;
  url: string;
  title: string;
  category: 'residences' | 'interiors' | 'socaRiver' | 'valleyNature';
  aspectRatio?: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: 'g1',
    url: '/src/assets/images/hero_soca_valley_1791023735237.jpg',
    title: 'Emerald Soča River Gorge',
    category: 'socaRiver'
  },
  {
    id: 'g2',
    url: '/src/assets/images/villa_soca_exterior_1791023747305.jpg',
    title: 'Alpine Boutique Residence',
    category: 'residences'
  },
  {
    id: 'g3',
    url: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_387shkKkmXDrcfmHjvQKC7VHsui%2Fhf_20260331_175531_ac1e7d07-e05a-4eab-a1c8-caa5924743de.png&w=1280&q=85',
    title: 'Warm Larch Wood Interior',
    category: 'interiors'
  },
  {
    id: 'g4',
    url: '/src/assets/images/kozjak_waterfall_soca_1791023759851.jpg',
    title: 'Kozjak Waterfall Cavern',
    category: 'valleyNature'
  },
  {
    id: 'g5',
    url: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_387shkKkmXDrcfmHjvQKC7VHsui%2Fhf_20260331_192421_fa85b98d-ca42-48e2-93ad-2cfb601f6461.png&w=1280&q=85',
    title: 'Panorama Terrace View',
    category: 'interiors'
  },
  {
    id: 'g6',
    url: 'https://images.unsplash.com/photo-1549880338-65ddcdfd017b?w=1200&q=80',
    title: 'Julian Alps Peaks',
    category: 'valleyNature'
  },
  {
    id: 'g7',
    url: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_387shkKkmXDrcfmHjvQKC7VHsui%2Fhf_20260601_164320_55f6c8e1-6470-44ba-ab44-564103d5c716.png&w=1280&q=85',
    title: 'Garden Studio Living Area',
    category: 'interiors'
  },
  {
    id: 'g8',
    url: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/561804589.jpg?k=5b18a18124f99c7405998022fb41a88e15bdd5db71c2d1adc411ac3d6dd3959f&o=',
    title: 'Spacious Family Lounge',
    category: 'residences'
  }
];

export const GallerySection: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = translations[lang].gallery;
  const [activeCategory, setActiveCategory] = useState<'all' | 'residences' | 'interiors' | 'socaRiver' | 'valleyNature'>('all');
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const filteredItems = activeCategory === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory);

  const openLightbox = (index: number) => {
    setSelectedIdx(index);
  };

  const closeLightbox = () => {
    setSelectedIdx(null);
  };

  const nextImage = () => {
    if (selectedIdx === null) return;
    setSelectedIdx((selectedIdx + 1) % filteredItems.length);
  };

  const prevImage = () => {
    if (selectedIdx === null) return;
    setSelectedIdx((selectedIdx - 1 + filteredItems.length) % filteredItems.length);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIdx === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIdx, filteredItems]);

  return (
    <section id="gallery" className="py-20 md:py-[120px] px-6 md:px-16 bg-[#F2EFE9] border-t border-b border-[#E2DDD5]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#0F5B4E] block mb-3">
            {t.title}
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-normal text-[#1E1E1E] leading-tight">
            {t.title}
          </h2>
          <p className="text-[#2D2D2D]/80 font-sans text-base md:text-lg mt-4 font-light leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {(['all', 'residences', 'interiors', 'socaRiver', 'valleyNature'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-medium uppercase tracking-wider transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-[#0F5B4E] text-white shadow-sm'
                  : 'bg-[#EAE6DF] text-[#1E1E1E]/80 hover:bg-[#0F5B4E]/10 hover:text-[#0F5B4E]'
              }`}
            >
              {t.categories[cat]}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              onClick={() => openLightbox(index)}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer bg-[#EAE6DF] border border-[#E2DDD5]"
            >
              <img
                src={item.url}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-[#1E1E1E]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-white font-serif text-xl font-medium drop-shadow-md">
                  {item.title}
                </span>
                <span className="text-white/80 font-sans text-xs flex items-center gap-1 mt-1">
                  <Maximize2 size={12} /> Expand view
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-[#1E1E1E]/95 backdrop-blur-md flex items-center justify-center p-4 md:p-12"
          >
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-white/70 hover:text-white p-2 rounded-full transition-colors z-50"
              aria-label="Close"
            >
              <X size={32} />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); prevImage(); }}
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all z-50"
              aria-label="Previous image"
            >
              <ChevronLeft size={28} />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); nextImage(); }}
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all z-50"
              aria-label="Next image"
            >
              <ChevronRight size={28} />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl max-h-[85vh] flex flex-col items-center"
            >
              <motion.img
                key={filteredItems[selectedIdx].id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                src={filteredItems[selectedIdx].url}
                alt={filteredItems[selectedIdx].title}
                className="max-w-full max-h-[75vh] object-contain rounded-lg shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <p className="mt-4 text-white font-serif text-2xl font-light text-center">
                {filteredItems[selectedIdx].title}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
