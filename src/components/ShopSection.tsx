import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { shopProducts, ShopProduct } from '../data';
import { useReveal } from '../lib/motion';

export interface CartItem {
  product: ShopProduct;
  selectedColor: string;
  selectedSize: string;
  quantity: number;
}

const FALLBACKS = [
  '/images/cap_1st_ed_front_1785868180277.jpg',
  '/images/cap_1st_ed_angle_1785868196018.jpg',
  '/images/cap_1st_ed_side_1785868209869.jpg',
  '/images/cap_1st_ed_back_1785868224168.jpg',
];

/** Try other extensions first, then fall back to a known product photo. */
const handleProductImgError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
  const target = e.currentTarget;
  const src = target.src || '';
  if (target.dataset.fallbackDone) return;
  if (src.endsWith('.png')) target.src = src.replace(/\.png$/, '.jpg');
  else if (src.endsWith('.jpg') && !src.includes('/images/cap_1st_ed')) target.src = src.replace(/\.jpg$/, '.jpeg');
  else if (src.endsWith('.jpeg')) target.src = src.replace(/\.jpeg$/, '.webp');
  else {
    const m = src.match(/_(\d)\./);
    target.dataset.fallbackDone = '1';
    target.src = FALLBACKS[m ? (Number(m[1]) - 1) % FALLBACKS.length : 0];
  }
};

const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 't-shirts', label: 'T-shirts' },
  { id: 'caps', label: 'Caps' },
] as const;

export const ShopSection = ({
  onOpenProductDetail,
  asPage = false,
}: {
  onOpenProductDetail: (product: ShopProduct) => void;
  /** On its own page the section title is the page's h1. */
  asPage?: boolean;
  onAddToCart?: unknown;
  cartItemsCount?: number;
  onOpenCart?: unknown;
}) => {
  const Heading = asPage ? 'h1' : 'h2';
  const ItemHeading = asPage ? 'h2' : 'h3';
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState<(typeof CATEGORIES)[number]['id']>('all');
  useReveal(root);

  // Hide a product whose main photo no longer loads (rather than showing another product's photo).
  const [broken, setBroken] = useState<Set<string>>(() => new Set());
  useEffect(() => {
    shopProducts.forEach((p) => {
      const im = new Image();
      im.referrerPolicy = 'no-referrer';
      im.onerror = () => setBroken((b) => new Set(b).add(p.id));
      im.src = p.images[0];
    });
  }, []);
  const available = shopProducts.filter((p) => !broken.has(p.id));
  const products = available.filter((p) => active === 'all' || p.category === active);

  return (
    <section ref={root} id="izdelki" className="bg-paper py-[clamp(56px,7vw,104px)] scroll-mt-20">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end mb-12 md:mb-16">
          <div className="lg:col-span-7">
            <p data-reveal className="eyebrow mb-6">Guest shop</p>
            <Heading data-split className="display-lg text-ink">
              Take a piece of <em className="italic text-river">the valley</em> home
            </Heading>
          </div>
          <p data-reveal className="lead lg:col-span-5">
            Our own Soca Valley Hub caps and organic-cotton tees. Try them on and buy them during your stay, just ask your host.
          </p>
        </div>

        <div data-reveal className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b hairline pb-5">
          <div className="flex gap-1" role="tablist" aria-label="Product category">
            {CATEGORIES.map((c) => {
              const count = c.id === 'all' ? available.length : available.filter((p) => p.category === c.id).length;
              const on = active === c.id;
              return (
                <button
                  key={c.id}
                  role="tab"
                  aria-selected={on}
                  onClick={() => setActive(c.id)}
                  className={`rounded-full px-4 py-2 text-sm transition-colors duration-300 ${on ? 'bg-ink text-paper' : 'text-ink-soft hover:text-ink'}`}
                >
                  {c.label} <span className="opacity-60">({count})</span>
                </button>
              );
            })}
          </div>
          <p className="text-sm text-ink-soft">Pick-up &amp; fitting in Čezsoča or Bovec</p>
        </div>

        <motion.div layout className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {products.map((p) => (
              <motion.button
                layout
                key={p.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => onOpenProductDetail(p)}
                className="group text-left"
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] bg-sand">
                  <img
                    src={p.images[0]}
                    alt={p.name}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={handleProductImgError}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105"
                  />
                  <div className="absolute left-4 top-4 flex gap-2">
                    {p.isBestseller && <span className="rounded-full bg-paper px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-ink">Favourite</span>}
                    {p.isNew && <span className="rounded-full bg-larch px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-paper">New</span>}
                  </div>
                  <span className="absolute bottom-4 right-4 grid h-11 w-11 place-items-center rounded-full bg-paper text-ink opacity-0 translate-y-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink-soft">
                      {p.category === 't-shirts' ? 'T-shirt' : 'Cap'}
                    </p>
                    <ItemHeading className="font-display text-[1.4rem] leading-tight tracking-tight text-ink mt-1.5">{p.name}</ItemHeading>
                  </div>
                  <p className="font-display text-[1.4rem] text-ink whitespace-nowrap">€{p.price.toFixed(0)}</p>
                </div>
                <div className="mt-3 flex items-center gap-1.5">
                  {p.colors.map((c) => (
                    <span key={c.name} title={c.name} className="h-3.5 w-3.5 rounded-full ring-1 ring-ink/15" style={{ backgroundColor: c.hex }} />
                  ))}
                  <span className="ml-2 text-xs text-ink-soft">{p.sizes.join(' · ')}</span>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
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
  onAddToCart?: unknown;
}) => {
  const [image, setImage] = useState('');
  const [color, setColor] = useState('');
  const [size, setSize] = useState('');

  useEffect(() => {
    if (product) {
      setImage(product.images[0] || '');
      setColor(product.colors[0]?.name || '');
      setSize(product.sizes[0] || '');
    }
  }, [product]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!product) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="product-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[130] flex items-end md:items-center justify-center md:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={product.name}
        >
          <div onClick={onClose} className="absolute inset-0 bg-pine/60 backdrop-blur-sm" />
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            data-lenis-prevent
            className="relative z-10 grid w-full max-w-5xl max-h-[92svh] overflow-y-auto rounded-t-[28px] md:rounded-[28px] bg-paper text-ink md:grid-cols-2"
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-paper/90 backdrop-blur border hairline hover:bg-ink hover:text-paper transition-colors"
            >
              <X size={18} />
            </button>

            <div className="bg-sand p-4 md:p-6">
              <div className="relative aspect-square overflow-hidden rounded-[20px]">
                <img src={image || product.images[0]} alt={product.name} onError={handleProductImgError} className="h-full w-full object-cover" />
              </div>
              {product.images.length > 1 && (
                <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                  {product.images.map((img) => (
                    <button
                      key={img}
                      onClick={() => setImage(img)}
                      className={`h-16 w-16 shrink-0 overflow-hidden rounded-xl ring-2 transition-all ${image === img ? 'ring-river' : 'ring-transparent opacity-60 hover:opacity-100'}`}
                    >
                      <img src={img} alt="" onError={handleProductImgError} className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-col p-6 md:p-10">
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-larch">
                {product.category === 't-shirts' ? 'T-shirt' : 'Cap'}
              </p>
              <h2 className="font-display text-3xl md:text-4xl tracking-tight mt-3 pr-10">{product.name}</h2>
              <p className="font-display text-2xl text-river mt-3">€{product.price.toFixed(2)}</p>
              <p className="mt-5 text-ink-soft leading-relaxed">{product.description}</p>

              <div className="mt-7">
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink-soft">Colour · <span className="text-ink normal-case tracking-normal">{color}</span></p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {product.colors.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setColor(c.name)}
                      className={`flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm transition-colors ${color === c.name ? 'border-ink' : 'hairline hover:border-ink/40'}`}
                    >
                      <span className="h-3.5 w-3.5 rounded-full ring-1 ring-ink/15" style={{ backgroundColor: c.hex }} />
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink-soft">Size</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSize(s)}
                      className={`min-w-12 rounded-full border px-4 py-2 text-sm transition-colors ${size === s ? 'bg-ink text-paper border-ink' : 'hairline hover:border-ink/40'}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <ul className="mt-7 grid gap-2 border-t hairline pt-6 text-sm text-ink-soft">
                {product.features.map((f) => (
                  <li key={f} className="flex gap-2.5"><Check size={15} className="mt-0.5 shrink-0 text-river" />{f}</li>
                ))}
              </ul>

              <div className="mt-8 rounded-2xl bg-linen p-5 text-sm leading-relaxed text-ink-soft">
                <span className="font-semibold text-ink">Available at the apartments.</span> Try it on or buy it during your stay, just let your host know.
              </div>
              <a href="tel:+38670316806" className="btn btn-dark mt-4">Ask your host <ArrowUpRight size={16} /></a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const CartModal = () => null;
