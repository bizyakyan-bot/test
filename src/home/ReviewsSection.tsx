import { useRef } from 'react';
import { Star } from 'lucide-react';
import { useReveal } from '../lib/motion';

const REVIEWS = [
  { text: 'Absolutely stunning location and the apartment was spotless. The hosts were incredibly welcoming and gave us great tips for hiking.', author: 'Sarah M.', country: 'United Kingdom' },
  { text: 'Perfect base for our rafting trip. The beds were so comfortable after a long day on the river. Will definitely return!', author: 'Markus T.', country: 'Germany' },
  { text: 'Beautiful modern design while keeping the cozy cabin feel. The view from the balcony in the morning is breathtaking.', author: 'Elena R.', country: 'Italy' },
];

export function ReviewsSection() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);
  // Two identical halves (each 2× the reviews) so the -50% loop never shows a gap on wide screens.
  const loop = [...REVIEWS, ...REVIEWS, ...REVIEWS, ...REVIEWS];

  return (
    <section ref={root} id="reviews" className="bg-paper py-[clamp(56px,7vw,104px)] overflow-hidden">
      <div className="container-x grid gap-10 lg:grid-cols-12 lg:items-end mb-10">
        <div className="lg:col-span-6">
          <p data-reveal className="eyebrow mb-6">Guests</p>
          <h2 data-split className="display-lg text-ink">Kind words from <em className="italic text-river">the river</em></h2>
        </div>
        <div data-reveal className="lg:col-span-6 lg:justify-self-end flex items-end gap-5">
          <span className="font-display text-[clamp(4rem,8vw,7rem)] leading-[0.8] font-light text-ink">4.9</span>
          <div className="pb-1">
            <div className="flex text-larch">
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={16} fill="currentColor" strokeWidth={0} />)}
            </div>
            <p className="mt-2 text-sm text-ink-soft">Average across Booking.com &amp; Airbnb</p>
          </div>
        </div>
      </div>

      <div className="marquee" data-reveal>
        <div className="marquee-track gap-5 pl-5">
          {loop.map((r, i) => (
            <figure
              key={i}
              aria-hidden={i >= REVIEWS.length || undefined}
              className="w-[min(86vw,460px)] shrink-0 rounded-[24px] border hairline bg-linen p-8 md:p-10 flex flex-col justify-between"
            >
              <blockquote className="font-display text-xl md:text-[1.4rem] leading-snug tracking-tight text-ink">
                {/* Hanging quote: the text lines up with the card edge, the mark sits in the margin. */}
                <span aria-hidden="true" className="-ml-[0.42em]">“</span>
                {r.text}”
              </blockquote>
              <figcaption className="mt-10 flex items-center justify-between text-sm">
                <span className="font-semibold text-ink">{r.author}</span>
                <span className="text-ink-soft">{r.country}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
