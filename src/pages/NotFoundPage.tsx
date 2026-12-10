import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const LINKS = [
  { to: '/accommodations/all', label: 'Our apartments' },
  { to: '/activities', label: 'Activities' },
  { to: '/hike-and-cycle', label: 'Hike & cycle' },
  { to: '/restaurants-and-shops', label: 'Food & shops' },
];

export const NotFoundPage = () => (
  <section className="container-x flex min-h-[80svh] flex-col justify-center pb-16 pt-[clamp(120px,14vw,160px)]">
    <p className="eyebrow mb-5">Page not found</p>
    <h1 className="display-lg max-w-3xl">
      This trail <em className="italic text-river">doesn't lead anywhere</em>
    </h1>
    <p className="lead mt-5 max-w-xl">The page may have moved. Try one of these instead, or head back to the start.</p>
    <div className="mt-10 flex flex-wrap gap-3">
      <Link to="/" className="btn btn-dark">Home <ArrowUpRight size={15} /></Link>
      {LINKS.map((l) => (
        <Link key={l.to} to={l.to} className="btn btn-ghost">{l.label}</Link>
      ))}
    </div>
  </section>
);
