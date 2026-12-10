import { useRef } from 'react';
import { gsap, prefersReducedMotion, useIsoLayoutEffect, useReveal } from '../lib/motion';

const STATS = [
  { value: 250, suffix: ' m', label: 'to the Soča river beach from Pr Fejtne' },
  { value: 3, suffix: '', label: 'hand-kept apartments across the valley' },
  { value: 4.9, suffix: '', label: 'average rating from our guests', decimals: 1 },
  { value: 0, suffix: '€', label: 'e-bike delivery straight to your door', prefix: '' },
];

export function IntroSection() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  useIsoLayoutEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      el.querySelectorAll<HTMLElement>('[data-count]').forEach((node) => {
        const target = Number(node.dataset.count);
        const decimals = Number(node.dataset.decimals || 0);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 2,
          ease: 'power3.out',
          scrollTrigger: { trigger: node, start: 'top 90%', once: true },
          onUpdate: () => { node.textContent = obj.v.toFixed(decimals); },
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative bg-linen py-[clamp(56px,7vw,104px)]">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <p data-reveal className="eyebrow">Welcome</p>
        </div>
        <div className="lg:col-span-9">
          <h2 data-split className="display-lg text-ink max-w-[20ch]">
            A small, personal base for big days in the <em className="italic text-river">Julian Alps</em>.
          </h2>
          <p data-reveal className="lead mt-8 max-w-[52ch]">
            Rafting in the morning, a mountain pass by afternoon, dinner on your own balcony with the peaks turning pink.
          </p>

          <dl className="mt-10 md:mt-14 grid grid-cols-2 lg:grid-cols-4 border-t hairline" data-stagger>
            {STATS.map((s, i) => (
              <div key={i} className={`pt-8 pb-2 pr-4 sm:pr-6 ${i > 0 ? 'lg:border-l lg:pl-8 hairline' : ''} ${i % 2 === 1 ? 'border-l pl-4 sm:pl-6 hairline lg:pl-8' : ''}`}>
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="whitespace-nowrap font-display text-[clamp(2rem,11.5vw,2.75rem)] md:text-[clamp(2.75rem,5vw,4.5rem)] font-light leading-none text-river tracking-tight">
                    {s.value === 0 ? (
                      'Free'
                    ) : (
                      <>
                        <span data-count={s.value} data-decimals={s.decimals || 0}>
                          {s.decimals ? s.value.toFixed(s.decimals) : s.value}
                        </span>
                        {s.suffix}
                      </>
                    )}
                  </span>
                  <p className="mt-3 text-sm text-ink-soft max-w-[22ch] leading-relaxed">{s.label}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
