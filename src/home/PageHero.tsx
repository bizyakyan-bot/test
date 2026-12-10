import { ReactNode, useRef } from 'react';
import { gsap, SplitText, prefersReducedMotion, useIsoLayoutEffect } from '../lib/motion';

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  image: string;
  imageAlt: string;
  children?: ReactNode;
  /** Shorter hero for utility pages. */
  compact?: boolean;
}

/** Shared editorial header for subpages: full-bleed photo, copy bottom-left, GSAP intro + scroll drift. */
export function PageHero({ eyebrow, title, lead, image, imageAlt, children, compact }: PageHeroProps) {
  const root = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const split = SplitText.create('[data-ph-title]', { type: 'lines', mask: 'lines' });
      gsap
        .timeline({ defaults: { ease: 'expo.out' } })
        .fromTo('[data-ph-media]', { scale: 1.15 }, { scale: 1, duration: 2.2 }, 0)
        .from(split.lines, { yPercent: 115, duration: 1.3, stagger: 0.08 }, 0.15)
        .from('[data-ph-fade]', { y: 20, opacity: 0, duration: 1.1, stagger: 0.08 }, 0.5);
      gsap.to('[data-ph-media]', {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      className={`relative flex flex-col overflow-hidden bg-pine text-paper ${compact ? 'min-h-[max(58svh,440px)]' : 'min-h-[max(76svh,540px)]'}`}
    >
      <div className="absolute inset-0 overflow-hidden">
        <img
          data-ph-media
          src={image}
          alt={imageAlt}
          referrerPolicy="no-referrer"
          fetchPriority="high"
          className="h-[115%] w-full object-cover will-change-transform"
        />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,22,19,.5)_0%,rgba(14,22,19,.05)_35%,rgba(14,22,19,.35)_60%,rgba(14,22,19,.85)_100%)]" />

      <div className="relative z-10 flex flex-1 flex-col justify-end container-x pt-28 pb-10 md:pb-14">
        <p data-ph-fade className="eyebrow !text-paper/85 mb-5">{eyebrow}</p>
        <h1 data-ph-title className="display-lg max-w-[18ch]">{title}</h1>
        {(lead || children) && (
          <div className="mt-8 grid gap-6 border-t border-paper/20 pt-6 md:grid-cols-[1fr_auto] md:items-end">
            {lead && <p data-ph-fade className="max-w-xl text-paper/80 text-base md:text-lg leading-relaxed">{lead}</p>}
            {children && <div data-ph-fade className="flex flex-wrap gap-3">{children}</div>}
          </div>
        )}
      </div>
    </section>
  );
}
