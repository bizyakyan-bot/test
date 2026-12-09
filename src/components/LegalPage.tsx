import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { legal, LEGAL_LINKS, UPDATED, draftNote, type LegalId } from '../data/legal';

export const LegalPage = ({ id }: { id: LegalId }) => {
  const doc = legal[id];

  useEffect(() => {
    const prev = document.title;
    document.title = `${doc.title} | Soča Valley Hub`;
    return () => {
      document.title = prev;
    };
  }, [doc.title]);

  return (
    <div className="pt-[72px]">
      <article className="container-x max-w-3xl py-[clamp(48px,7vw,96px)]">
        <p className="eyebrow mb-5">Legal</p>
        <h1 className="display-lg">{doc.title}</h1>
        <p className="mt-4 text-sm text-ink-soft">Last updated: {UPDATED}</p>
        <p className="mt-5 inline-block rounded-xl border border-larch/30 bg-larch/10 px-4 py-2 text-sm text-ink">{draftNote}</p>
        {doc.intro && <p className="mt-8 text-lg leading-relaxed text-ink-soft">{doc.intro}</p>}

        <div className="mt-10 grid gap-10">
          {doc.sections.map((s) => (
            <section key={s.h}>
              <h2 className="font-display text-2xl tracking-tight">{s.h}</h2>
              <div className="mt-3 grid gap-3 leading-relaxed text-ink-soft">
                {s.p.map((p) => (
                  <p key={p} className="break-words">{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <nav aria-label="Legal pages" className="mt-14 flex flex-wrap gap-x-6 gap-y-3 border-t hairline pt-6 text-sm">
          {LEGAL_LINKS.filter((l) => l.id !== id).map((l) => (
            <Link key={l.id} to={`/${l.id}`} className="text-ink-soft underline underline-offset-4 hover:text-ink">
              {l.label}
            </Link>
          ))}
        </nav>
      </article>
    </div>
  );
};
