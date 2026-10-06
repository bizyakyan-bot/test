import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Tag, Check, X, Truck, ShieldCheck, Info } from 'lucide-react';
import { shopProducts, ShopProduct } from '../data';
import { ScrollReveal, StaggerContainer, StaggerItem } from './ScrollEffects';

export interface CartItem {
  product: ShopProduct;
  selectedColor: string;
  selectedSize: string;
  quantity: number;
}

const handleProductImgError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
  const target = e.currentTarget;
  const currentSrc = target.src || '';
  if (currentSrc.endsWith('.png')) {
    target.src = currentSrc.replace(/\.png$/, '.jpg');
  } else if (currentSrc.endsWith('.jpg')) {
    target.src = currentSrc.replace(/\.jpg$/, '.jpeg');
  } else if (currentSrc.endsWith('.jpeg')) {
    target.src = currentSrc.replace(/\.jpeg$/, '.webp');
  } else {
    if (currentSrc.includes('cap_1') || currentSrc.includes('cap_front') || currentSrc.includes('_1')) {
      target.src = '/images/cap_1st_ed_front_1785868180277.jpg';
    } else if (currentSrc.includes('cap_2') || currentSrc.includes('cap_angle') || currentSrc.includes('_2')) {
      target.src = '/images/cap_1st_ed_angle_1785868196018.jpg';
    } else if (currentSrc.includes('cap_3') || currentSrc.includes('cap_side') || currentSrc.includes('_3')) {
      target.src = '/images/cap_1st_ed_side_1785868209869.jpg';
    } else if (currentSrc.includes('cap_4') || currentSrc.includes('cap_back') || currentSrc.includes('_4')) {
      target.src = '/images/cap_1st_ed_back_1785868224168.jpg';
    } else {
      target.src = '/images/cap_1st_ed_front_1785868180277.jpg';
    }
  }
};

export const ShopSection = ({ 
  onOpenProductDetail, 
}: { 
  onOpenProductDetail: (product: ShopProduct) => void;
  onAddToCart?: any;
  cartItemsCount?: number;
  onOpenCart?: any;
}) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 't-shirts' | 'caps'>('all');

  const filteredProducts = shopProducts.filter(product => {
    if (activeCategory === 'all') return true;
    return product.category === activeCategory;
  });

  return (
    <section id="izdelki" className="py-28 px-4 md:px-16 bg-gradient-to-b from-[#061011] via-[#081719] to-[#050d0e] relative border-t border-emerald-500/10 text-white overflow-hidden scroll-mt-24">
      {/* Ambient lighting glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-teal-500/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-12 relative z-10">
        {/* Section Header */}
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold tracking-widest text-xs uppercase rounded-full flex items-center gap-1.5">
                <Tag size={12} /> Soca Valley Hub • Izdelki za goste
              </span>
              <span className="text-xs text-slate-400 uppercase tracking-widest font-semibold">Official Merchandise</span>
            </div>
            <h2 className="font-heading text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-white">
              Naši <span className="text-emerald-400 glow-text-emerald">Izdelki</span>
            </h2>
            <p className="text-slate-300 max-w-2xl text-base md:text-lg font-light leading-relaxed">
              Ekskluzivni spominki, oblačila in kape Soca Valley Hub (1st & 2nd Edition), ki jih gosti lahko kupijo neposredno v objektu ali pri gostitelju.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2.5 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl text-emerald-300 text-xs font-bold uppercase tracking-wider">
            <Info size={16} /> Na voljo v objektu
          </div>
        </ScrollReveal>

        {/* Category Filter Tabs */}
        <ScrollReveal delay={0.05} className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 p-1.5 bg-black/40 border border-white/10 rounded-2xl backdrop-blur-md">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all ${
                activeCategory === 'all'
                  ? 'bg-emerald-500 text-slate-950 shadow-md scale-105'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              Vsi izdelki ({shopProducts.length})
            </button>
            <button
              onClick={() => setActiveCategory('t-shirts')}
              className={`px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all ${
                activeCategory === 't-shirts'
                  ? 'bg-emerald-500 text-slate-950 shadow-md scale-105'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              Majice ({shopProducts.filter(p => p.category === 't-shirts').length})
            </button>
            <button
              onClick={() => setActiveCategory('caps')}
              className={`px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all ${
                activeCategory === 'caps'
                  ? 'bg-emerald-500 text-slate-950 shadow-md scale-105'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              Kape ({shopProducts.filter(p => p.category === 'caps').length})
            </button>
          </div>

          <div className="hidden lg:flex items-center gap-6 text-xs text-slate-400 font-medium">
            <span className="flex items-center gap-2">
              <Truck size={14} className="text-emerald-400" /> Osebni prevzem in pomerjanje v Čezsoči / Bovec
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck size={14} className="text-emerald-400" /> 100% Organski bombaž in vrhunska izdelava
            </span>
          </div>
        </ScrollReveal>

        {/* Products Grid with Stagger */}
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <StaggerItem key={product.id}>
              <div
                onClick={() => onOpenProductDetail(product)}
                className="group glass-panel rounded-3xl overflow-hidden border border-white/10 hover:border-emerald-500/40 transition-all duration-500 flex flex-col justify-between cursor-pointer hover:shadow-[0_10px_30px_rgba(16,185,129,0.15)] relative h-full"
              >
              <div>
                {/* Product Image Container */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900/60">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={handleProductImgError}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/20 opacity-60 group-hover:opacity-40 transition-opacity" />

                  {/* Badges */}
                  <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
                    {product.isBestseller && (
                      <span className="bg-emerald-500 text-slate-950 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">
                        Priljubljeno
                      </span>
                    )}
                    {product.isNew && (
                      <span className="bg-teal-400 text-slate-950 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">
                        Novo
                      </span>
                    )}
                  </div>

                  {/* Stamp Badge */}
                  <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md border border-white/20 p-1.5 rounded-full shadow-md">
                    <img src="/IMG_9899.png" alt="Soca Valley Hub Logo" className="w-6 h-6 object-contain" />
                  </div>

                  {/* Quick view hover button overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-xs">
                    <span className="bg-white/90 text-slate-950 font-bold text-xs uppercase tracking-widest px-5 py-2.5 rounded-full shadow-xl flex items-center gap-2 transform translate-y-2 group-hover:translate-y-0 transition-all">
                      <Info size={14} /> Poglej Podrobnosti
                    </span>
                  </div>
                </div>

                {/* Product Content Details */}
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold tracking-widest text-emerald-400 uppercase bg-emerald-500/10 px-2.5 py-0.5 rounded-md border border-emerald-500/20">
                      {product.category === 't-shirts' ? 'Majica' : 'Kapa'}
                    </span>
                    <span className="text-xl font-extrabold text-white">
                      €{product.price.toFixed(2)}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl font-bold text-white group-hover:text-emerald-300 transition-colors line-clamp-1">
                    {product.name}
                  </h3>

                  <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed font-light">
                    {product.description}
                  </p>

                  {/* Color Swatches preview & Sizes */}
                  <div className="pt-2 border-t border-white/5 flex items-center justify-between text-xs text-slate-400">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] uppercase font-semibold text-slate-400 mr-1">Barve:</span>
                      {product.colors.map((c, idx) => (
                        <span
                          key={idx}
                          title={c.name}
                          className="w-3.5 h-3.5 rounded-full border border-white/30 inline-block shadow-sm"
                          style={{ backgroundColor: c.hex }}
                        />
                      ))}
                    </div>

                    <div className="flex items-center gap-1 text-[11px] font-mono text-slate-300 font-semibold">
                      {product.sizes.slice(0, 3).join(', ')}
                      {product.sizes.length > 3 && '+'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Product Details Action */}
              <div className="p-6 pt-0">
                <button
                  onClick={() => onOpenProductDetail(product)}
                  className="w-full bg-emerald-500/15 hover:bg-emerald-500 text-emerald-300 hover:text-slate-950 border border-emerald-500/30 font-bold py-3 px-4 rounded-xl text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 group/btn shadow-md"
                >
                  <Info size={15} className="group-hover/btn:scale-110 transition-transform" />
                  <span>Poglej Podrobnosti</span>
                </button>
              </div>
            </div>
          </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Info Banner below grid */}
        <div className="glass-panel p-8 rounded-3xl border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 bg-gradient-to-r from-emerald-950/30 via-slate-900/60 to-teal-950/30">
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 bg-emerald-500/20 border border-emerald-500/40 rounded-2xl flex items-center justify-center flex-shrink-0">
              <img src="/IMG_9899.png" alt="Soca Valley Hub Logo" className="w-8 h-8 object-contain" />
            </div>
            <div>
              <h4 className="font-heading text-lg font-bold text-white uppercase">Nakup neposredno v objektu ali pri gostitelju</h4>
              <p className="text-slate-300 text-sm font-light">
                Izdelki, majice in kape Soca Valley Hub so za goste na voljo za nakup ali pomerjanje neposredno med vašim bivanjem. Povprašajte gostitelja.
              </p>
            </div>
          </div>
          <div className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold uppercase tracking-wider">
            <Check size={16} /> Na voljo v objektu
          </div>
        </div>
      </div>
    </section>
  );
};

export const ProductDetailModal = ({
  product,
  isOpen,
  onClose,
}: {
  product: ShopProduct | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart?: any;
}) => {
  const [selectedImage, setSelectedImage] = useState<string>(product?.images?.[0] || '');
  const [selectedColor, setSelectedColor] = useState<string>(product?.colors?.[0]?.name || '');
  const [selectedSize, setSelectedSize] = useState<string>(product?.sizes?.[0] || '');

  // Sync defaults when product changes
  React.useEffect(() => {
    if (product) {
      setSelectedImage(product.images[0] || '');
      setSelectedColor(product.colors[0]?.name || '');
      setSelectedSize(product.sizes[0] || '');
    }
  }, [product]);

  if (!product) return null;

  const activeImageSrc = selectedImage || product.images[0] || undefined;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="product-detail-modal-wrapper"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[110] flex items-center justify-center p-4"
        >
          <div
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          <motion.div
            key="product-modal-card"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-4xl glass-panel-heavy border border-white/10 rounded-3xl shadow-3xl overflow-hidden max-h-[92vh] flex flex-col md:flex-row text-white z-10"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2.5 rounded-full bg-slate-900/80 hover:bg-slate-800 text-white hover:text-emerald-400 transition-colors z-20 border border-white/10"
            >
              <X size={20} />
            </button>

            {/* Left: Image gallery */}
            <div className="md:w-1/2 p-6 bg-slate-950 flex flex-col justify-between border-b md:border-b-0 md:border-r border-white/10">
              <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-slate-900 border border-white/10">
                <img
                  src={activeImageSrc}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  onError={handleProductImgError}
                />
                <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 flex items-center gap-2">
                  <img src="/IMG_9899.png" alt="Logo" className="w-5 h-5 object-contain" />
                  <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Soca Valley Hub</span>
                </div>
              </div>

              {/* Thumbnails */}
              {product.images.length > 1 && (
                <div className="flex gap-3 mt-4 overflow-x-auto pb-1">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(img)}
                      className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 ${
                        selectedImage === img ? 'border-emerald-400 scale-105 shadow-lg' : 'border-white/10 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="Thumbnail" className="w-full h-full object-cover" onError={handleProductImgError} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Product specs and options */}
            <div className="md:w-1/2 p-6 md:p-8 overflow-y-auto space-y-6 flex flex-col justify-between">
              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-bold tracking-widest text-emerald-400 uppercase bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                      {product.category === 't-shirts' ? 'Majica' : 'Kapa'}
                    </span>
                    <span className="text-xs text-slate-400">SKU: {product.id}</span>
                  </div>
                  <h3 className="font-heading text-2xl md:text-3xl font-extrabold text-white tracking-tight">
                    {product.name}
                  </h3>
                  <p className="text-2xl font-black text-emerald-400 mt-2">
                    €{product.price.toFixed(2)}
                  </p>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed font-light">
                  {product.description}
                </p>

                {/* Color Selection */}
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex justify-between">
                    <span>Izbira barve:</span>
                    <span className="text-emerald-400 font-semibold">{selectedColor}</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.colors.map((color) => (
                      <button
                        key={color.name}
                        onClick={() => setSelectedColor(color.name)}
                        className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold border transition-all ${
                          selectedColor === color.name
                            ? 'bg-emerald-500/20 border-emerald-400 text-white shadow-md'
                            : 'bg-white/5 border-white/10 text-slate-300 hover:border-white/30'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-white/40"
                          style={{ backgroundColor: color.hex }}
                        />
                        <span>{color.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Size Selection */}
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex justify-between">
                    <span>Izbira velikosti:</span>
                    <span className="text-emerald-400 font-semibold">{selectedSize}</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                          selectedSize === size
                            ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-md scale-105'
                            : 'bg-white/5 border-white/10 text-slate-200 hover:border-white/30'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Features list */}
                <div className="space-y-2 pt-2 border-t border-white/10">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">Značilnosti izdelka:</h4>
                  <ul className="grid grid-cols-1 gap-1.5 text-xs text-slate-300">
                    {product.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <Check size={12} className="text-emerald-400 flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Purchase info for guests */}
              <div className="space-y-4 pt-6 border-t border-white/10 mt-6">
                <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl text-xs text-emerald-300 flex items-start gap-3">
                  <Info size={20} className="flex-shrink-0 text-emerald-400 mt-0.5" />
                  <div className="space-y-1">
                    <p className="font-bold text-white uppercase tracking-wider">Na voljo neposredno v objektu</p>
                    <p className="text-slate-300 leading-relaxed font-light">
                      Ta izdelek lahko pomerite ali kupite neposredno med vašim bivanjem v Soca Valley Hub. Za nakup stopite v stik z gostiteljem.
                    </p>
                  </div>
                </div>

                <button
                  onClick={onClose}
                  className="w-full py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-all shadow-lg"
                >
                  Zapri
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const CartModal = () => null;
