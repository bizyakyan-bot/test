import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, X } from 'lucide-react';
import { HashRouter, Routes, Route, useNavigate, useLocation, useNavigationType, Navigate } from 'react-router-dom';
import type { ShopProduct } from './data';
import { ProductDetailModal, CartItem } from './components/ShopSection';
import { ShopPage } from './components/ShopPage';
import { ExperienceInquiryModal } from './components/ExperienceInquiryModal';
import { ActivitiesPage } from './components/ActivitiesPage';
import { HikeAndCyclePage } from './components/HikeAndCyclePage';
import { RestaurantsAndShopsPage } from './components/RestaurantsAndShopsPage';
import { MobileStickyBar } from './components/MobileStickyBar';
import { CookieBanner } from './components/CookieBanner';
import { LegalPage } from './components/LegalPage';
import { LEGAL_LINKS } from './data/legal';
import { cancelRestore, getLenis, restoreScroll, scrollToId, settleToId, useIsoLayoutEffect, useSmoothScroll } from './lib/motion';
import { SiteHeader } from './home/SiteHeader';
import { HeroSection } from './home/HeroSection';
import { IntroSection } from './home/IntroSection';
import { StaysSection } from './home/StaysSection';
import { ValleySection } from './home/ValleySection';
import { EBikesBand } from './home/EBikesBand';
import { GuideSection } from './home/GuideSection';
import { ReviewsSection } from './home/ReviewsSection';
import { ContactSection } from './home/ContactSection';
import { SiteFooter } from './home/SiteFooter';
import { AccommodationsAllPage, ApartmentDetail, BookingPage } from './pages/StayPages';
import { NotFoundPage } from './pages/NotFoundPage';

// Scroll to top component that only scrolls on PUSH/REPLACE, not POP (back button)
const SCROLL_KEY = 'svh_scroll';

/**
 * Scroll position per history entry. New pages start at the top; going back or forward returns
 * to where the visitor was. The browser cannot do this reliably here because the page is rebuilt
 * on every route change and Lenis keeps its own scroll position.
 */
const ScrollManager = () => {
  const location = useLocation();
  const navigationType = useNavigationType();
  // Entries the router did not create itself (first visit, typed URLs) all share the key "default".
  const entryKey = location.key === 'default' ? `default:${location.pathname}${location.hash}` : location.key;
  const keyRef = useRef(entryKey);
  const positions = useRef<Record<string, number>>({});
  const prevPath = useRef(location.pathname);

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    try {
      positions.current = JSON.parse(sessionStorage.getItem(SCROLL_KEY) || '{}');
    } catch {
      /* storage blocked */
    }
    const onScroll = () => {
      positions.current[keyRef.current] = Math.round(window.scrollY);
    };
    const persist = () => {
      try {
        sessionStorage.setItem(SCROLL_KEY, JSON.stringify(positions.current));
      } catch {
        /* storage blocked */
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pagehide', persist);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pagehide', persist);
    };
  }, []);

  useIsoLayoutEffect(() => {
    keyRef.current = entryKey;
    const pathChanged = prevPath.current !== location.pathname;
    prevPath.current = location.pathname;

    if (navigationType === 'POP') {
      const saved = positions.current[entryKey];
      if (saved !== undefined) restoreScroll(saved);
      return;
    }
    if (pathChanged) {
      // Lenis keeps its own scroll target, so reset it too, or it glides back to the old position.
      cancelRestore();
      getLenis()?.scrollTo(0, { immediate: true, force: true });
      window.scrollTo(0, 0);
      positions.current[entryKey] = 0;
    }
  }, [entryKey]);

  return null;
};

const Home = ({ 
  setCurrentSection,
  onOpenExperienceInquiry,
  onOpenProductDetail,
  onAddToCart,
  totalCartItems,
  onOpenCart
}: { 
  setCurrentSection: (sec: string) => void;
  onOpenExperienceInquiry: (activityName?: string) => void;
  onOpenProductDetail: (product: ShopProduct) => void;
  onAddToCart: (product: ShopProduct, color: string, size: string, qty: number) => void;
  totalCartItems: number;
  onOpenCart: () => void;
}) => {
  const { hash, state } = useLocation();
  const navigationType = useNavigationType();
  const navigate = useNavigate();

  const justMounted = useRef(true);
  useEffect(() => {
    // If it's a back/forward navigation, let the browser handle scroll restoration
    if (navigationType === 'POP') return;

    if (state?.scrollTo) {
      setTimeout(() => scrollToId(state.scrollTo, true), 100);
    } else if (hash === '#izdelki') {
      // The shop moved to its own page; keep old links working.
      navigate('/shop', { replace: true });
    } else if (hash) {
      const id = hash.replace('#', '');
      // Arriving from another page: jump and hold while the page builds. Already here: glide.
      if (justMounted.current) setTimeout(() => settleToId(id), 50);
      else scrollToId(id);
    }
    justMounted.current = false;
  }, [hash, state, navigationType, navigate]);

  // Section visibility tracking utilizing standard IntersectionObserver
  useEffect(() => {
    const sections = ['about', 'accommodation', 'valley', 'najem-ekoles', 'local-guide', 'reviews', 'contact'];
    const observers = sections.map(id => {
      const el = document.getElementById(id);
      if (!el) return null;
      
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setCurrentSection(id);
          }
        });
      }, {
        rootMargin: '-30% 0px -40% 0px' // Focus intersection triggers
      });
      observer.observe(el);
      return { observer, el };
    });

    return () => {
      observers.forEach(obs => {
        if (obs) obs.observer.unobserve(obs.el);
      });
    };
  }, [setCurrentSection]);

  return (
    <>
      <HeroSection />
      <IntroSection />
      <StaysSection />
      <ValleySection />
      <GuideSection />
      <EBikesBand />
      <ReviewsSection />
      <ContactSection />
    </>
  );
};

const AboutModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="about-modal-wrapper"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        >
          <div
            onClick={onClose}
            className="absolute inset-0 bg-paper/90 backdrop-blur-md"
          />
          <motion.div
            key="about-modal-panel"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="relative w-full max-w-2xl bg-paper border border-ink/10 rounded-3xl shadow-3xl overflow-hidden max-h-[90svh] flex flex-col text-ink"
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-sand transition-colors z-10"
            >
              <X size={24} className="text-ink hover:text-river" />
            </button>
            
            <div className="p-8 md:p-12 overflow-y-auto">
              <div className="mb-8">
                <h2 className="font-display text-4xl md:text-5xl text-ink mb-2 tracking-tight">Soca Valley Hub</h2>
                <p className="text-river font-semibold tracking-widest uppercase text-xs">Apartments near Bovec, Slovenia</p>
              </div>
              
              <div className="max-w-none text-ink-soft">
                <p className="text-lg font-medium text-ink mb-6">Welcome to Soca Valley Hub.</p>
                <p className="mb-6 font-light leading-relaxed">
                  Nestled in the heart of the Soca Valley near Bovec, we offer comfortable and carefully designed apartments for guests seeking nature, adventure, and relaxation.
                </p>
                <p className="mb-6 font-light leading-relaxed">
                  Our mission is simple — to provide a welcoming place that feels like home while you explore one of Slovenia’s most beautiful regions.
                </p>
                <p className="mb-8 font-light leading-relaxed">
                  Located near Bovec, our apartments are the perfect starting point for hiking, cycling, rafting, skiing, and discovering the emerald Soca River.
                </p>
                
                <div className="bg-paper rounded-2xl p-6 border border-ink/10">
                  <p className="font-bold text-river mb-4 uppercase tracking-widest text-xs">We focus on:</p>
                  <ul className="space-y-3">
                    {['Clean and modern interiors', 'Fully equipped kitchens', 'Free WiFi', 'Private parking', 'Personal hospitality'].map((item, i) => (
                      <li key={i} className="flex items-center text-ink text-sm">
                        <Check size={16} className="text-river mr-3 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <p className="mt-8 text-ink font-bold italic">We look forward to welcoming you to Soca Valley.</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const AppContent = ({ onOpenAbout }: { onOpenAbout: () => void }) => {
  const [currentSection, setCurrentSection] = useState('about');

  const [isExperienceModalOpen, setIsExperienceModalOpen] = useState(false);
  const [selectedExperienceActivity, setSelectedExperienceActivity] = useState<string>('');

  const handleOpenExperienceModal = (activityName?: string) => {
    setSelectedExperienceActivity(activityName || '');
    setIsExperienceModalOpen(true);
  };

  // The guest shop has no online checkout, so the cart is not stored in the browser.
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<ShopProduct | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.removeItem('jbizjak_cart'); // left over from older versions of the site
    } catch {
      /* storage blocked */
    }
  }, []);

  const handleAddToCart = (product: ShopProduct, selectedColor: string, selectedSize: string, quantity: number) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        item => item.product.id === product.id && item.selectedColor === selectedColor && item.selectedSize === selectedSize
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      }
      return [...prev, { product, selectedColor, selectedSize, quantity }];
    });
  };

  const handleUpdateQty = (index: number, delta: number) => {
    setCart((prev) => {
      const updated = [...prev];
      const newQty = updated[index].quantity + delta;
      if (newQty <= 0) {
        return updated.filter((_, i) => i !== index);
      }
      updated[index].quantity = newQty;
      return updated;
    });
  };

  const handleRemoveItem = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleOpenProductDetail = (product: ShopProduct) => {
    setSelectedProduct(product);
    setIsDetailOpen(true);
  };

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const location = useLocation();

  // Set appropriate backdrop focal targets on route change
  useEffect(() => {
    if (location.pathname !== '/') {
      if (location.pathname.startsWith('/apartment') || location.pathname.startsWith('/accommodations')) {
        setCurrentSection('accommodation');
      } else if (location.pathname.startsWith('/hiking') || location.pathname.startsWith('/skydiving') || location.pathname.startsWith('/cycling') || location.pathname.startsWith('/soca-river')) {
        setCurrentSection('activities');
      } else if (location.pathname.startsWith('/shop')) {
        setCurrentSection('shop');
      } else if (location.pathname.startsWith('/booking')) {
        setCurrentSection('contact');
      } else {
        setCurrentSection('about');
      }
    }
  }, [location.pathname]);

  useSmoothScroll();
  const isHome = location.pathname === '/';

  return (
    <div className="min-h-[100svh] font-sans relative">
      <CookieBanner />

      <a
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          const main = document.getElementById('main');
          main?.focus({ preventScroll: true });
          main?.scrollIntoView();
        }}
        className="btn btn-dark sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:!px-5 focus:!py-3"
      >
        Skip to content
      </a>

      <SiteHeader />

      <main id="main" tabIndex={-1} className={`relative z-10 outline-none ${isHome ? '' : 'min-h-[100svh] bg-linen text-ink'}`}>
        <Routes>
          <Route 
            path="/" 
            element={
              <Home 
                setCurrentSection={setCurrentSection}
                onOpenExperienceInquiry={handleOpenExperienceModal}
                onOpenProductDetail={handleOpenProductDetail}
                onAddToCart={handleAddToCart}
                totalCartItems={totalCartItems}
                onOpenCart={() => setIsCartOpen(true)}
              />
            } 
          />
          <Route path="/rent-a-bike" element={<Navigate to="/#najem-ekoles" replace />} />
          <Route path="/accommodations/all" element={<AccommodationsAllPage />} />
          <Route path="/apartment/:id" element={<ApartmentDetail />} />
          <Route path="/booking/:id" element={<BookingPage />} />
          <Route path="/activities" element={<ActivitiesPage onOpenInquiry={handleOpenExperienceModal} />} />
          <Route path="/hike-and-cycle" element={<HikeAndCyclePage />} />
          <Route path="/hiking" element={<HikeAndCyclePage />} />
          <Route path="/cycling" element={<HikeAndCyclePage />} />
          <Route path="/restaurants-and-shops" element={<RestaurantsAndShopsPage />} />
          <Route path="/where-to-eat" element={<RestaurantsAndShopsPage />} />
          <Route path="/local-shops" element={<RestaurantsAndShopsPage />} />
          <Route path="/skydiving" element={<Navigate to="/activities" replace />} />
          <Route path="/soca-river" element={<Navigate to="/activities" replace />} />
          <Route path="/owner" element={<Navigate to="/" replace />} />
          {LEGAL_LINKS.map((l) => (
            <Route key={l.id} path={`/${l.id}`} element={<LegalPage id={l.id} />} />
          ))}
          <Route path="/privacy-policy" element={<Navigate to="/privacy" replace />} />
          <Route path="/imprint" element={<Navigate to="/legal-notice" replace />} />
          <Route path="/shop" element={<ShopPage onOpenProductDetail={handleOpenProductDetail} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <ProductDetailModal
        product={selectedProduct}
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
      />

      <ExperienceInquiryModal
        isOpen={isExperienceModalOpen}
        onClose={() => setIsExperienceModalOpen(false)}
        initialActivity={selectedExperienceActivity}
      />

      <MobileStickyBar
        onOpenExperienceModal={() => handleOpenExperienceModal('Rafting on the Soča River')}
      />

      <SiteFooter />
    </div>
  );
};

export default function App() {
  const [isAboutOpen, setIsAboutOpen] = useState(false);

  return (
    <HashRouter>
      <ScrollManager />
      <AppContent onOpenAbout={() => setIsAboutOpen(true)} />
      <AboutModal isOpen={isAboutOpen} onClose={() => setIsAboutOpen(false)} />
    </HashRouter>
  );
}
