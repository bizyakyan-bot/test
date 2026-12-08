import React, { useState, useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, ArrowRight, Check, X, ArrowLeft, ChevronLeft, ChevronRight, ExternalLink, LayoutGrid, List } from 'lucide-react';
import { HashRouter, Routes, Route, Link, useParams, useNavigate, useLocation, useNavigationType, Navigate } from 'react-router-dom';
import { apartments, Apartment, ShopProduct } from './data';
import { ProductDetailModal, CartItem } from './components/ShopSection';
import { ShopPage } from './components/ShopPage';
import { ExperienceInquiryModal } from './components/ExperienceInquiryModal';
import { ActivitiesPage } from './components/ActivitiesPage';
import { HikeAndCyclePage } from './components/HikeAndCyclePage';
import { RestaurantsAndShopsPage } from './components/RestaurantsAndShopsPage';
import { MobileStickyBar } from './components/MobileStickyBar';
import { CookieBanner } from './components/CookieBanner';
import { scrollToId, useSmoothScroll } from './lib/motion';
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
import { PageHero } from './home/PageHero';

// Scroll to top component that only scrolls on PUSH/REPLACE, not POP (back button)
const ScrollToTop = () => {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (navigationType !== 'POP') {
      window.scrollTo(0, 0);
    }
  }, [pathname, navigationType]);

  return null;
};

const StickyBackButton = ({ to, onClick }: { to?: string, onClick?: () => void }) => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const handleBack = () => {
    if (onClick) {
      onClick();
    } else if (location.state?.from) {
      // We have a known return path within the app. 
      // navigate(-1) is preferred to restore the exact scroll position.
      navigate(-1);
    } else if (to) {
      // Fallback for direct links or when state is lost
      navigate(to);
    } else if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  return (
      <button 
        onClick={handleBack}
        className="fixed top-28 left-4 md:left-16 z-[45] flex items-center bg-paper/90 backdrop-blur-md text-river px-5 py-2.5 rounded-full border border-river/25 hover:bg-river-deep hover:text-paper hover:border-river transition-all font-semibold tracking-[0.12em] uppercase text-[10px] group"
      >
        <ArrowLeft size={18} className="mr-2 group-hover:-translate-x-1 transition-transform" />
        Back
      </button>
  );
};

interface AccommodationCardProps {
  apt: Apartment;
  viewMode?: 'grid' | 'list';
  origin?: 'home' | 'list';
  key?: React.Key;
}

const AccommodationCard = ({ apt, viewMode = 'grid', origin }: AccommodationCardProps) => {
  const isAvailable = apt.isAvailable;
  const location = useLocation();
  
  const CardContent = (
    <div className={`group bg-paper rounded-[22px] transition-all duration-500 border border-ink/10 hover:border-ink/20 ${
      viewMode === 'grid' 
        ? 'flex flex-col h-full overflow-hidden' 
        : 'flex flex-col md:flex-row w-full overflow-hidden'
    } ${!isAvailable ? 'cursor-default' : 'cursor-pointer hover:-translate-y-1'}`}>
      <div className={`relative overflow-hidden flex-shrink-0 ${
        viewMode === 'grid' 
          ? 'aspect-[16/10] sm:aspect-[4/3] w-full' 
          : 'w-full md:w-[40%] aspect-[16/10] md:aspect-auto'
      }`}>
        <motion.img 
          whileHover={isAvailable ? { scale: 1.05 } : {}}
          transition={{ duration: 0.5 }}
          src={apt.images[0]} 
          alt={apt.name} 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        {!isAvailable && (
          <div className="absolute top-3 right-3 md:top-4 md:right-4 bg-paper/90 backdrop-blur-sm text-river border border-river/25 text-[10px] md:text-xs font-semibold uppercase tracking-[0.12em] px-2.5 py-1 md:px-3 md:py-1.5 rounded-full z-10">
            Not Available
          </div>
        )}
      </div>

      <div className={`flex flex-col justify-between ${
        viewMode === 'grid' ? 'p-5 md:p-6 flex-1' : 'p-6 md:p-8 flex-1 md:w-[60%]'
      }`}>
        <div>
          <h3 className={`font-display font-bold mb-1.5 md:mb-2 transition-colors leading-tight text-ink ${
            viewMode === 'grid' ? 'text-lg md:text-2xl' : 'text-xl md:text-3xl'
          } ${isAvailable ? 'group-hover:text-river' : ''}`}>
            {apt.name}
          </h3>
          <div className="flex items-center text-river font-bold mb-2 uppercase tracking-widest text-xs md:text-xs">
            <MapPin size={14} className="mr-1 flex-shrink-0 text-river" />
            <span>{apt.location}</span>
          </div>
          <div className="flex flex-wrap gap-x-2 gap-y-1 md:gap-4 text-ink-soft mb-3 md:mb-4 font-medium text-xs md:text-sm">
            <span>{apt.size}</span>
            <span className="opacity-30">•</span>
            <span>{apt.beds}</span>
          </div>
          
          <ul className={`grid gap-x-2 gap-y-1.5 md:gap-x-4 md:gap-y-2 mb-4 md:mb-6 ${
            viewMode === 'grid' 
              ? 'grid grid-cols-1 sm:grid-cols-2' 
              : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}>
            {apt.amenities.slice(0, viewMode === 'grid' ? 4 : 6).map((amenity, i) => (
              <li key={i} className="flex items-center text-xs md:text-sm text-ink-soft">
                <Check size={15} className="text-river mr-1.5 md:mr-2 flex-shrink-0" />
                <span className="truncate">{amenity}</span>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="flex items-center justify-between gap-3 pt-3 md:pt-4 border-t border-ink/10">
          <div>
            <span className="text-[10px] uppercase tracking-wider text-ink-soft block font-semibold">From</span>
            <span className="font-display text-ink text-lg md:text-2xl whitespace-nowrap tracking-tight">{apt.price}</span>
          </div>
          {isAvailable ? (
            <button className="bg-ink group-hover:bg-river text-paper px-5 py-2.5 rounded-full transition-colors font-semibold text-xs uppercase tracking-[0.12em] whitespace-nowrap">
              View details
            </button>
          ) : (
            <button disabled className="bg-linen text-stone px-5 py-2.5 rounded-full font-semibold text-xs uppercase tracking-[0.12em] cursor-not-allowed whitespace-nowrap">
              Coming Soon
            </button>
          )}
        </div>
      </div>
    </div>
  );

  return isAvailable ? (
    <Link to={`/apartment/${apt.id}`} state={{ from: location.pathname + location.hash }} key={apt.id} className={viewMode === 'grid' ? 'h-full block' : 'block'}>
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.5 }}
        className="h-full"
      >
        {CardContent}
      </motion.div>
    </Link>
  ) : (
    <motion.div
      key={apt.id}
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5 }}
      className={viewMode === 'grid' ? 'h-full' : ''}
    >
      {CardContent}
    </motion.div>
  );
};

const AccommodationsAllPage = () => {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  return (
    <div className="bg-transparent min-h-screen w-full overflow-x-hidden text-ink">
      <StickyBackButton to="/#accommodation" />

      {/* 1. HERO SECTION */}
      <PageHero
        eyebrow="Our stays"
        title={<>Three homes in the <em className="italic text-larch-soft">Soča Valley</em></>}
        lead="Family-run apartments in Čezsoča, Soča and Trnovo ob Soči. Compare them and check live availability."
        image="https://images.unsplash.com/photo-1549880338-65ddcdfd017b?w=1920&q=80"
        imageAlt="Soca Valley Accommodations"
      />

      {/* 2. CONTENT SECTION */}
      <section className="py-24 px-4 md:px-16 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center space-x-4">
              <div className="bg-linen p-1 rounded-xl border border-ink/10 flex">
                <button 
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-river text-paper shadow-md' : 'text-ink-soft hover:text-river'}`}
                >
                  <LayoutGrid size={18} />
                </button>
                <button 
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-river text-paper shadow-md' : 'text-ink-soft hover:text-river'}`}
                >
                  <List size={18} />
                </button>
              </div>
              <p className="text-sm text-ink-soft font-medium">{apartments.length} properties found</p>
            </div>
          </div>
        </div>

        <div className="w-full">
          {/* Results Grid/List */}
          <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8' : 'space-y-6 max-w-4xl mx-auto'}>
            {apartments.map((apt) => (
              <AccommodationCard 
                key={apt.id} 
                apt={apt} 
                viewMode={viewMode} 
                origin="list"
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const Lightbox = ({ images, currentIndex, onClose, onNext, onPrev }: { 
  images: string[], 
  currentIndex: number, 
  onClose: () => void,
  onNext: () => void,
  onPrev: () => void
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [onClose, onNext, onPrev]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-pine/60 flex items-center justify-center p-4 md:p-12"
      onClick={onClose}
    >
      <div className="relative w-full h-full flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentIndex}
            src={images[currentIndex]}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="max-w-full max-h-full object-contain shadow-2xl cursor-grab active:cursor-grabbing z-10"
            referrerPolicy="no-referrer"
            onClick={(e) => e.stopPropagation()}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(_, info) => {
              if (info.offset.x > 100) onPrev();
              else if (info.offset.x < -100) onNext();
            }}
          />
        </AnimatePresence>
      </div>

      <button 
        onClick={(e) => { e.stopPropagation(); onClose(); }}
        className="absolute top-8 right-8 text-ink-soft hover:text-ink transition-colors z-[120] cursor-pointer"
        aria-label="Close Lightbox"
      >
        <X size={32} />
      </button>

      <button 
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 md:w-16 md:h-16 bg-sand hover:bg-sand rounded-full flex items-center justify-center text-ink transition-all z-[120] cursor-pointer"
        aria-label="Previous Image"
      >
        <ChevronLeft size={32} />
      </button>

      <button 
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 md:w-16 md:h-16 bg-sand hover:bg-sand rounded-full flex items-center justify-center text-ink transition-all z-[120] cursor-pointer"
        aria-label="Next Image"
      >
        <ChevronRight size={32} />
      </button>
    </motion.div>
  );
};

const Slideshow = ({ images }: { images: string[] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const next = () => setCurrentIndex((prev) => (prev + 1) % images.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);

  return (
    <>
      <div className="relative w-full aspect-[16/9] md:aspect-[21/9] rounded-2xl overflow-hidden shadow-2xl group">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentIndex}
            src={images[currentIndex]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full h-full object-cover cursor-zoom-in"
            referrerPolicy="no-referrer"
            onClick={() => setIsLightboxOpen(true)}
          />
        </AnimatePresence>

        <button 
          onClick={(e) => { e.stopPropagation(); prev(); }}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-sand backdrop-blur-md rounded-full flex items-center justify-center text-ink opacity-0 group-hover:opacity-100 transition-opacity hover:bg-paper/70"
        >
          <ChevronLeft size={24} />
        </button>
        <button 
          onClick={(e) => { e.stopPropagation(); next(); }}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-sand backdrop-blur-md rounded-full flex items-center justify-center text-ink opacity-0 group-hover:opacity-100 transition-opacity hover:bg-paper/70"
        >
          <ChevronRight size={24} />
        </button>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2">
          {images.map((_, i) => (
            <div 
              key={i} 
              className={`w-2 h-2 rounded-full transition-all ${i === currentIndex ? 'bg-paper w-6' : 'bg-paper/80'}`}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {isLightboxOpen && (
          <Lightbox 
            key="gallery-lightbox-modal"
            images={images} 
            currentIndex={currentIndex} 
            onClose={() => setIsLightboxOpen(false)}
            onNext={next}
            onPrev={prev}
          />
        )}
      </AnimatePresence>
    </>
  );
};

const BentralWidget = ({ scriptUrl, height = '1200px' }: { scriptUrl: string, height?: string }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Create an iframe to host the script safely. This is often necessary for 
    // third-party embed scripts that use document.write or expect a clean environment.
    const iframe = document.createElement('iframe');
    iframe.style.width = '100%';
    iframe.style.height = height;
    iframe.style.border = 'none';
    iframe.setAttribute('scrolling', 'auto');
    iframe.title = "Bentral Booking Widget";
    
    containerRef.current.innerHTML = '';
    containerRef.current.appendChild(iframe);

    const doc = iframe.contentDocument || iframe.contentWindow?.document;
    if (doc) {
      // Ensure we use https
      const fullUrl = scriptUrl.startsWith('//') ? 'https:' + scriptUrl : scriptUrl;
      
      doc.open();
      doc.write(`
        <!DOCTYPE html>
        <html lang="en">
          <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1">
            <style>
              body { margin: 0; padding: 0; background: transparent; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; }
              /* Hide any powered by if the script doesn't respect the param */
              .powered-by { display: none !important; }
            </style>
          </head>
          <body>
            <script src="${fullUrl}"></script>
          </body>
        </html>
      `);
      doc.close();
    }

    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
    };
  }, [scriptUrl, height]);

  return <div ref={containerRef} id="booking-widget" className="bentral-container w-full mt-8 overflow-hidden rounded-2xl bg-paper border border-ink/10" />;
};

const ExpandableDescription = ({ description }: { description: string }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [shouldShowButton, setShouldShowButton] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (contentRef.current) {
      // If content height is more than 300px, we should show the expand button
      setShouldShowButton(contentRef.current.scrollHeight > 300);
    }
  }, [description]);

  return (
    <div className="relative mb-12">
      <div 
        ref={contentRef}
        className={`markdown-body prose prose-lg max-w-none text-ink-soft prose-headings:font-display prose-headings:font-normal prose-headings:tracking-tight prose-headings:text-ink prose-strong:text-ink prose-a:text-river transition-all duration-500 ease-in-out overflow-hidden ${
          !isExpanded && shouldShowButton ? 'max-h-[300px]' : 'max-h-[5000px]'
        }`}
      >
        <ReactMarkdown>{description}</ReactMarkdown>
      </div>
      
      {!isExpanded && shouldShowButton && (
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-linen via-linen/90 to-transparent flex items-end justify-center pb-2">
          <button 
            onClick={() => setIsExpanded(true)}
            className="bg-river hover:bg-river-deep text-paper px-8 py-3 rounded-full font-semibold uppercase tracking-[0.12em] text-xs transition-all"
          >
            Read More
          </button>
        </div>
      )}

      {isExpanded && shouldShowButton && (
        <div className="flex justify-center mt-6">
          <button 
            onClick={() => setIsExpanded(false)}
            className="text-river hover:text-river font-bold uppercase tracking-wider text-xs transition-all"
          >
            Show Less
          </button>
        </div>
      )}
    </div>
  );
};

const ExpandableAmenities = ({ amenities }: { amenities: string[] }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const initialCount = 8;
  const hasMore = amenities.length > initialCount;
  const displayedAmenities = isExpanded ? amenities : amenities.slice(0, initialCount);

  return (
    <div className="border-t border-ink/10 pt-12">
      <h3 className="font-display text-2xl text-ink mb-8 tracking-tight">Amenities</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {displayedAmenities.map((amenity, i) => (
          <div key={i} className="flex items-center text-ink-soft font-light">
            <div className="w-10 h-10 bg-river/10 border border-river/20 rounded-xl flex items-center justify-center mr-4">
              <Check size={18} className="text-river" />
            </div>
            <span className="font-medium text-ink">{amenity}</span>
          </div>
        ))}
      </div>
      
      {hasMore && (
        <div className="mt-8 flex justify-center">
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="bg-river hover:bg-river-deep text-paper px-8 py-3 rounded-full font-semibold uppercase tracking-[0.12em] text-xs transition-all"
          >
            {isExpanded ? 'Show Less' : 'View All Amenities'}
          </button>
        </div>
      )}
    </div>
  );
};

const ApartmentDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const apartment = apartments.find(a => a.id === id);

  if (!apartment) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-transparent text-ink">
        <div className="text-center bg-paper p-12 rounded-3xl border border-ink/10 shadow-2xl">
          <h2 className="text-4xl mb-4 font-display text-ink tracking-tight">Apartment not found</h2>
          <StickyBackButton to="/accommodations/all" />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-transparent min-h-screen pb-20 text-ink">
      <StickyBackButton to="/accommodations/all" />
      
      <div className="max-w-7xl mx-auto px-4 md:px-16 pt-28 md:pt-32">
        <Slideshow images={apartment.images} />

        <div className="mt-12 grid lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2">
            <h1 className="font-display text-4xl md:text-6xl text-ink mb-4 tracking-tight">
              {apartment.name}
            </h1>
            <div className="flex items-center text-river font-bold mb-4 uppercase tracking-widest text-sm">
              <MapPin size={18} className="mr-2 flex-shrink-0" />
              <span>{apartment.location}</span>
            </div>
            <p className="text-xl text-ink-soft mb-8 font-medium">
              {apartment.size} • {apartment.beds}
            </p>
            
            <ExpandableDescription description={apartment.description} />

            <ExpandableAmenities amenities={apartment.amenities} />
          </div>

          <div className="lg:col-span-1">
            <div className="bg-paper p-8 border border-ink/10 rounded-[24px] sticky top-28 text-ink">
              <div className="mb-8">
                <p className="text-sm text-ink-soft uppercase tracking-widest mb-1">Price from</p>
                <p className="font-display text-5xl text-ink">{apartment.price.split(' ')[0]}</p>
                <p className="text-sm text-ink-soft">per night</p>
              </div>

              <div className="space-y-4">
                {apartment.bookingScript ? (
                  <button 
                    onClick={() => navigate(`/booking/${id}`, { state: { from: location.pathname } })}
                    className="w-full bg-river text-paper font-bold py-4 rounded-xl hover:bg-river-deep transition-all shadow-lg shadow-ink/5 uppercase tracking-widest text-sm"
                  >
                    Book Now
                  </button>
                ) : apartment.bookingUrl ? (
                  <a 
                    href={apartment.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-river text-paper font-bold py-4 rounded-xl hover:bg-river-deep transition-all shadow-lg shadow-ink/5 uppercase tracking-widest text-sm text-center block"
                  >
                    Book Now
                  </a>
                ) : (
                  <button className="w-full bg-river text-paper font-bold py-4 rounded-xl hover:bg-river-deep transition-all shadow-lg shadow-ink/5 uppercase tracking-widest text-sm">
                    Book Now
                  </button>
                )}
                
                <button 
                  onClick={() => {
                    if (apartment.calendarScript) {
                      navigate(`/booking/${id}`, { state: { from: location.pathname } });
                    } else {
                      // Fallback if no script
                      const element = document.getElementById('amenities');
                      if (element) {
                        const yOffset = -100;
                        const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
                        window.scrollTo({ top: y, behavior: 'smooth' });
                      }
                    }
                  }}
                  className="w-full border border-river/25 text-river font-bold py-4 rounded-xl hover:bg-river-deep hover:text-paper hover:border-river transition-all uppercase tracking-widest text-sm"
                >
                  Check Availability
                </button>
              </div>

              <div className="mt-8 pt-8 border-t border-ink/10 space-y-4">
                <div className="flex items-center text-sm text-ink-soft">
                  <Check size={16} className="text-river mr-3" />
                  <span>Free cancellation up to 7 days</span>
                </div>
                <div className="flex items-center text-sm text-ink-soft">
                  <Check size={16} className="text-river mr-3" />
                  <span>No prepayment required</span>
                </div>
                <div className="flex items-center text-sm text-ink-soft">
                  <Check size={16} className="text-river mr-3" />
                  <span>Instant confirmation</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const BookingPage = () => {
  const { id } = useParams();
  const apartment = apartments.find(a => a.id === id);

  if (!apartment) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-transparent">
        <div className="text-center">
          <h2 className="text-4xl font-bold mb-4 text-ink">Apartment not found</h2>
          <StickyBackButton to="/accommodations/all" />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-transparent min-h-screen pb-20 text-ink">
      <StickyBackButton to={`/apartment/${id}`} />
      
      <div className="max-w-7xl mx-auto px-4 md:px-16 pt-32">
        <div className="mb-12 text-center">
          <h1 className="font-display text-4xl md:text-5xl text-ink mb-2 tracking-tight">
            {apartment.name}
          </h1>
          <div className="flex items-center justify-center text-river font-bold mb-4 uppercase tracking-widest text-xs">
            <MapPin size={14} className="mr-1 flex-shrink-0" />
            <span>{apartment.location}</span>
          </div>
          <p className="text-river font-bold uppercase tracking-widest text-sm">Booking & Availability</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Left Side: Booking */}
          <div id="booking-section" className="lg:col-span-1 bg-paper p-6 md:p-8 rounded-3xl shadow-2xl border border-ink/10 h-fit">
            <h3 className="font-display text-xl md:text-2xl text-ink mb-6 border-b border-ink/10 pb-4 tracking-tight">
              Pricing & Booking
            </h3>
            {apartment.bookingScript ? (
              <BentralWidget scriptUrl={apartment.bookingScript} height="1100px" />
            ) : (
              <div className="flex items-center justify-center h-[400px] text-ink-soft italic">
                Booking system not available for this property.
              </div>
            )}
          </div>

          {/* Right Side: Calendar */}
          <div id="calendar-section" className="lg:col-span-1 bg-paper p-6 md:p-8 rounded-3xl shadow-2xl border border-ink/10 h-fit">
            <h3 className="font-display text-xl md:text-2xl text-ink mb-6 border-b border-ink/10 pb-4 tracking-tight">
              Availability Calendar
            </h3>
            {apartment.calendarScript ? (
              <BentralWidget scriptUrl={apartment.calendarScript} height="1850px" />
            ) : (
              <div className="flex items-center justify-center h-[400px] text-ink-soft italic">
                Calendar not available for this property.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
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
      setTimeout(() => scrollToId(id), 100);
    }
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
            className="relative w-full max-w-2xl bg-paper border border-ink/10 rounded-3xl shadow-3xl overflow-hidden max-h-[90vh] flex flex-col text-ink"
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

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('jbizjak_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [selectedProduct, setSelectedProduct] = useState<ShopProduct | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('jbizjak_cart', JSON.stringify(cart));
    } catch (e) {
      console.error('Failed to save cart to localStorage', e);
    }
  }, [cart]);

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
    <div className="min-h-screen font-sans relative">
      <CookieBanner />

      <SiteHeader />

      <main className={`relative z-10 ${isHome ? '' : 'min-h-screen bg-linen text-ink'}`}>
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
          <Route path="/shop" element={<ShopPage onOpenProductDetail={handleOpenProductDetail} />} />
          <Route 
            path="*" 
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
      <ScrollToTop />
      <AppContent onOpenAbout={() => setIsAboutOpen(true)} />
      <AboutModal isOpen={isAboutOpen} onClose={() => setIsAboutOpen(false)} />
    </HashRouter>
  );
}
