import { Link } from 'react-router-dom';
import { ArrowUpRight, Bike, Phone } from 'lucide-react';

/** Mobile quick actions, shown on small screens only. */
export const MobileStickyBar = (_props: { onOpenExperienceModal?: () => void }) => {
  return (
    <div className="fixed inset-x-0 bottom-0 z-[110] md:hidden px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 bg-gradient-to-t from-linen via-linen/90 to-transparent">
      <div className="flex items-center gap-2 rounded-full bg-paper/95 backdrop-blur-xl p-1.5 shadow-[0_12px_40px_-12px_rgba(28,36,32,.35)] border hairline">
        <a href="tel:+38670316806" aria-label="Call us" className="grid h-12 w-12 shrink-0 place-items-center rounded-full text-ink active:scale-95 transition-transform">
          <Phone size={18} />
        </a>
        <Link to="/#najem-ekoles" aria-label="E-bike rental" className="grid h-12 w-12 shrink-0 place-items-center rounded-full text-ink active:scale-95 transition-transform">
          <Bike size={19} />
        </Link>
        <Link to="/accommodations/all" className="btn btn-primary min-w-0 flex-1 whitespace-nowrap !px-4 !py-3.5">
          Book a stay <ArrowUpRight size={16} />
        </Link>
      </div>
    </div>
  );
};
