import { Link } from 'react-router-dom';
import { apartments } from '../data';
import { LEGAL_LINKS } from '../data/legal';
import { openCookieSettings } from '../lib/consent';

const COLS = [
  {
    title: 'Stay',
    links: [
      ...apartments.map((a) => ({ label: `${a.name.replace('Apartment ', '')} · ${a.location}`, to: `/apartment/${a.id}` })),
      { label: 'All apartments & prices', to: '/accommodations/all' },
    ],
  },
  {
    title: 'Explore',
    links: [
      { label: 'Activities', to: '/activities' },
      { label: 'Hike & cycle', to: '/hike-and-cycle' },
      { label: 'Restaurants & shops', to: '/restaurants-and-shops' },
      { label: 'E-bike rental', to: '/#najem-ekoles' },
      { label: 'Guest shop', to: '/shop' },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="relative bg-[#0f1a16] text-paper pt-14 pb-28 md:pb-8 overflow-hidden">
      <div className="container-x">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-3xl tracking-tight">Soča Valley Hub</p>
            <p className="mt-4 text-paper/60 max-w-sm leading-relaxed">
              Family-run apartments, e-bikes and local know-how in Bovec, Čezsoča and Trnovo ob Soči.
            </p>
            <a href="tel:+38670316806" className="mt-6 inline-block text-paper/90 hover:text-glacier transition-colors">+386 70 316 806</a>
          </div>
          {COLS.map((col) => (
            <div key={col.title} className="md:col-span-3">
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-paper/45">{col.title}</p>
              <ul className="mt-5 grid gap-3">
                {col.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="text-paper/80 hover:text-paper transition-colors">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p aria-hidden="true" className="mt-12 font-display font-light leading-[0.8] tracking-[-0.05em] text-[clamp(3.5rem,13vw,12rem)] text-paper/[0.06] select-none whitespace-nowrap">
          Soča Valley
        </p>

        <div className="mt-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between border-t border-paper/10 pt-6 text-xs text-paper/45">
          <p>© {new Date().getFullYear()} Soca Valley Hub · Brdo 24, 5230 Bovec, Slovenia</p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-5 gap-y-2">
            {LEGAL_LINKS.map((l) => (
              <Link key={l.id} to={`/${l.id}`} className="hover:text-paper transition-colors">{l.label}</Link>
            ))}
            <button type="button" onClick={openCookieSettings} className="hover:text-paper transition-colors">Cookie settings</button>
          </nav>
          <p>
            Design &amp; development{' '}
            <a href="https://bzcstudio.com" target="_blank" rel="noopener noreferrer" className="text-paper/70 hover:text-paper">BZC Studio</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
