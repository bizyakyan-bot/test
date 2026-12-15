import { useEffect, useLayoutEffect, type RefObject } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);
// iOS/Android show and hide the address bar while scrolling, which fires `resize`.
// Recomputing every trigger then makes the page jump, so only refresh on real resizes.
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger, SplitText };

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

let lenisInstance: Lenis | null = null;
export const getLenis = () => lenisInstance;

/** Lenis smooth scroll driven by the GSAP ticker (same setup as the other BZC sites). */
export function useSmoothScroll() {
  useEffect(() => {
    // Phones and tablets keep their native scrolling: Lenis can't smooth touch anyway, and on
    // iOS it fights momentum scrolling and the address bar, which makes the page hop.
    const touch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    if (touch) return touchRefresh();
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    lenisInstance = lenis;
    if (import.meta.env.DEV) (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Images and widgets load late and change the page height; keep trigger positions in sync.
    let t = 0;
    let lastH = document.body.scrollHeight;
    const refresh = () => {
      window.clearTimeout(t);
      t = window.setTimeout(() => {
        const h = document.body.scrollHeight;
        if (Math.abs(h - lastH) < 2) return; // nothing moved: skip a refresh that could nudge the scroll
        lastH = h;
        ScrollTrigger.refresh();
      }, 250);
    };
    const ro = new ResizeObserver(refresh);
    ro.observe(document.body);
    window.addEventListener('load', refresh);

    return () => {
      ro.disconnect();
      window.removeEventListener('load', refresh);
      window.clearTimeout(t);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisInstance = null;
    };
  }, []);
}

/**
 * Touch devices: never recompute scroll positions because the address bar moved (that is
 * what makes iOS pages jump); only when the width really changes (rotation) or content grows.
 */
function touchRefresh() {
  ScrollTrigger.config({ ignoreMobileResize: true, autoRefreshEvents: 'visibilitychange,DOMContentLoaded,load' });
  let w = window.innerWidth;
  let h = document.body.scrollHeight;
  let t = 0;
  const later = () => {
    window.clearTimeout(t);
    t = window.setTimeout(() => {
      const nw = window.innerWidth;
      const nh = document.body.scrollHeight;
      if (nw === w && Math.abs(nh - h) < 2) return;
      w = nw;
      h = nh;
      ScrollTrigger.refresh();
    }, 250);
  };
  const ro = new ResizeObserver(later);
  ro.observe(document.body);
  window.addEventListener('resize', later);
  return () => {
    ro.disconnect();
    window.removeEventListener('resize', later);
    window.clearTimeout(t);
  };
}

/** Smoothly scroll to an element id, accounting for the fixed header. */
export function scrollToId(id: string, immediate = false) {
  const el = document.getElementById(id);
  if (!el) return;
  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(el, { offset: -80, immediate });
  } else {
    const y = el.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top: y, behavior: immediate ? 'auto' : 'smooth' });
  }
}

/**
 * Jump to a section right after a page change. The home page keeps growing for a moment
 * (images, the pinned 3D valley), so keep the section in place until the layout settles,
 * unless the visitor starts scrolling.
 */
export function settleToId(id: string, ms = 2500) {
  let stop = false;
  const cancel = () => (stop = true);
  const opts = { passive: true } as const;
  window.addEventListener('wheel', cancel, opts);
  window.addEventListener('touchstart', cancel, opts);
  window.addEventListener('keydown', cancel);
  const start = performance.now();
  const step = () => {
    const el = document.getElementById(id);
    if (stop || !el) return done();
    // Same landing spot as scrollToId: 80px header offset plus the section's scroll-margin.
    const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
    const target = Math.round(el.getBoundingClientRect().top + window.scrollY - 80 - margin);
    if (Math.abs(window.scrollY - target) > 4) {
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(target, { immediate: true, force: true });
      else window.scrollTo(0, target);
    }
    if (performance.now() - start < ms) window.setTimeout(step, 150);
    else done();
  };
  function done() {
    window.removeEventListener('wheel', cancel);
    window.removeEventListener('touchstart', cancel);
    window.removeEventListener('keydown', cancel);
  }
  step();
}

/**
 * Back/forward: put the page back where the visitor left it. The page is rebuilt from scratch
 * and keeps growing for a moment (images, reveals, the pinned 3D valley), so keep jumping to the
 * saved position until the page is tall enough and the layout settles, unless the visitor scrolls.
 */
let restoreRun = 0;
export function restoreScroll(y: number, ms = 2500) {
  const run = ++restoreRun;
  let stop = false;
  const cancel = () => (stop = true);
  const opts = { passive: true } as const;
  window.addEventListener('wheel', cancel, opts);
  window.addEventListener('touchstart', cancel, opts);
  window.addEventListener('keydown', cancel);
  const start = performance.now();
  const step = () => {
    if (stop || run !== restoreRun) return done();
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const target = Math.min(y, Math.max(0, max));
    if (Math.abs(window.scrollY - target) > 2) {
      const lenis = getLenis();
      if (lenis) {
        lenis.resize();
        lenis.scrollTo(target, { immediate: true, force: true });
      }
      window.scrollTo(0, target);
    }
    if (performance.now() - start < ms) window.setTimeout(step, 100);
    else done();
  };
  function done() {
    window.removeEventListener('wheel', cancel);
    window.removeEventListener('touchstart', cancel);
    window.removeEventListener('keydown', cancel);
  }
  step();
}

/** Stop a running restore, e.g. when a new page should start at the top. */
export const cancelRestore = () => void ++restoreRun;

/**
 * Scoped reveal animations for a section.
 *  [data-reveal]        fade + rise
 *  [data-reveal="clip"] image clip-path reveal
 *  [data-split]         headline split into lines that slide up
 *  [data-parallax="n"]  scrubbed vertical parallax (n = yPercent)
 *  [data-stagger]       children rise in sequence
 */
export function useReveal(scope: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useIsoLayoutEffect(() => {
    const root = scope.current;
    if (!root) return;
    if (prefersReducedMotion()) return;

    // Phones: skip clip-path + image scale reveals (expensive repaints that stutter on iOS).
    const isPhone = window.matchMedia('(max-width: 767px), (pointer: coarse)').matches;
    const ctx = gsap.context(() => {
      root.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
        const split = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'split-line-inner' });
        gsap.from(split.lines, {
          yPercent: 110,
          duration: 1.2,
          ease: 'expo.out',
          stagger: 0.08,
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        });
      });

      root.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
        const kind = el.dataset.reveal;
        if (kind === 'clip' && !isPhone) {
          gsap.fromTo(
            el,
            { clipPath: 'inset(12% 8% 12% 8% round 24px)' },
            {
              clipPath: 'inset(0% 0% 0% 0% round 24px)',
              duration: 1.6,
              ease: 'expo.out',
              scrollTrigger: { trigger: el, start: 'top 85%', once: true },
            },
          );
          const img = el.querySelector('img');
          if (img) {
            gsap.fromTo(img, { scale: 1.25 }, {
              scale: 1, duration: 1.8, ease: 'expo.out',
              scrollTrigger: { trigger: el, start: 'top 85%', once: true },
            });
          }
        } else {
          gsap.from(el, {
            y: 40,
            opacity: 0,
            duration: 1.1,
            ease: 'expo.out',
            delay: Number(el.dataset.delay || 0),
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          });
        }
      });

      root.querySelectorAll<HTMLElement>('[data-stagger]').forEach((el) => {
        gsap.from(el.children, {
          y: 50,
          opacity: 0,
          duration: 1.1,
          ease: 'expo.out',
          stagger: 0.1,
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        });
      });

      root.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
        const amount = Number(el.dataset.parallax || 12);
        gsap.fromTo(
          el,
          { yPercent: -amount },
          {
            yPercent: amount,
            ease: 'none',
            scrollTrigger: { trigger: el.parentElement || el, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        );
      });
    }, root);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
