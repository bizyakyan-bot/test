import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, Star } from 'lucide-react';
import { gsap, SplitText, prefersReducedMotion, useIsoLayoutEffect } from '../lib/motion';

export const HERO_IMAGE =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_387shkKkmXDrcfmHjvQKC7VHsui%2Fhf_20260219_225914_78050ddb-90c2-4464-bfbf-117e0c1c14b8.jpeg&w=1920&q=85';

export function HeroSection() {
  const root = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const split = SplitText.create('[data-hero-title]', { type: 'lines', mask: 'lines' });
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
      tl.fromTo('[data-hero-media]', { scale: 1.18 }, { scale: 1, duration: 2.4 }, 0)
        .from(split.lines, { yPercent: 115, duration: 1.4, stagger: 0.1 }, 0.25)
        .from('[data-hero-fade]', { y: 24, opacity: 0, duration: 1.2, stagger: 0.08 }, 0.7);

      // Scroll out: image drifts, copy lifts away
      gsap.to('[data-hero-media]', {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to('[data-hero-copy]', {
        yPercent: -30,
        opacity: 0,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: '70% top', scrub: true },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="about" className="relative flex min-h-[max(100svh,640px)] flex-col overflow-hidden bg-pine text-paper">
      <div className="absolute inset-0 overflow-hidden">
        <img
          data-hero-media
          src={HERO_IMAGE}
          alt="Bovec and Mount Svinjak at sunset in the Soča Valley"
          className="h-[115%] w-full object-cover will-change-transform"
          fetchPriority="high"
        />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,22,19,.55)_0%,rgba(14,22,19,.08)_30%,rgba(14,22,19,.4)_55%,rgba(14,22,19,.88)_100%)]" />

      <div data-hero-copy className="relative z-10 flex flex-1 flex-col justify-end container-x pt-28 pb-10 md:pb-14">
        <p data-hero-fade className="eyebrow !text-glacier mb-6">Apartments · Bovec, Čezsoča &amp; Trnovo</p>

        <h1 data-hero-title className="display-xl max-w-[14ch]">
          Stay where the river runs <em className="italic font-light text-larch-soft">emerald</em>
        </h1>

        <div className="mt-10 md:mt-14 grid gap-8 md:grid-cols-[1fr_auto] md:items-end border-t border-paper/20 pt-8">
          <p data-hero-fade className="max-w-xl text-paper/80 text-base md:text-lg leading-relaxed">
            Three family-run apartments in the heart of the Julian Alps, a five-minute walk from the Soča,
            with e-bikes delivered to your door and a host who knows every trail.
          </p>
          <div data-hero-fade className="flex flex-wrap items-center gap-3">
            <Link to="/accommodations/all" className="btn btn-light">
              Check availability <ArrowUpRight size={16} />
            </Link>
            <Link to="/#accommodation" className="btn btn-outline-light">
              Explore stays
            </Link>
          </div>
        </div>

        <div data-hero-fade className="mt-8 flex items-center justify-between text-[0.75rem] tracking-wide text-paper/70">
          <span className="flex items-center gap-2">
            <span className="flex text-larch-soft">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={13} fill="currentColor" strokeWidth={0} />
              ))}
            </span>
            4.9 guest rating on Booking.com &amp; Airbnb
          </span>
          <span className="hidden md:flex items-center gap-2 uppercase tracking-[0.2em]">
            Scroll <ArrowDown size={14} className="animate-bounce" />
          </span>
        </div>
      </div>
    </section>
  );
}
