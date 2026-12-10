import type { Apartment } from '../data';

/** One-line pitch per apartment, shared by the home page and the stay pages. */
export const TAGLINES: Record<string, string> = {
  'Čezsoča': 'Two bedrooms, two terraces, five minutes on foot to the river beach.',
  'Soča': 'A cosy garden apartment in the upper valley, with the mountains right outside.',
  'Trnovo ob Soči': 'Room for the whole crew between Bovec and Kobarid.',
};

/** "€140 - €200 / night" → "€140" */
export const fromPrice = (apt: Apartment) => apt.price.match(/€\s?\d+/)?.[0].replace(/\s/, '') ?? apt.price;

/** "Apartment pr Fejtne" → "Pr Fejtne" */
export const shortName = (apt: Apartment) => {
  const n = apt.name.replace(/^Apartment\s+/i, '');
  return n.charAt(0).toUpperCase() + n.slice(1);
};

/** Hotlinked photos sometimes refuse to load: fall back to the apartment's next photo. */
export const imgFallback = (apt: Apartment) => (e: React.SyntheticEvent<HTMLImageElement>) => {
  const img = e.currentTarget;
  const next = Number(img.dataset.fallback || 0) + 1;
  if (next < apt.images.length) {
    img.dataset.fallback = String(next);
    img.src = apt.images[next];
  }
};
