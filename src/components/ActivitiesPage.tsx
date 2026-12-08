import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ActivitiesSection } from './ActivitiesSection';
import { PageHero } from '../home/PageHero';
import { raftingPartners } from '../data';

interface ActivitiesPageProps {
  onOpenInquiry?: (activityName?: string) => void;
}

export const StickyBackButton = ({ to = '/' }: { to?: string }) => (
  <div className="fixed top-24 left-4 md:left-8 z-40">
    <Link
      to={to}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-paper text-ink font-semibold text-xs uppercase tracking-[0.12em] border border-ink/15 hover:border-river hover:text-river transition-all backdrop-blur-md"
    >
      <ArrowLeft size={16} /> Back to Guide
    </Link>
  </div>
);

export const ActivitiesPage: React.FC<ActivitiesPageProps> = ({ onOpenInquiry }) => {
  return (
    <div className="bg-transparent min-h-screen text-ink">
      <StickyBackButton to="/#local-guide" />

      {/* Hero Banner Header */}
      <PageHero
        eyebrow="Local guide · Activities"
        title={<>Activities in <em className="italic text-larch-soft">Bovec</em></>}
        lead="Explore white-water rafting on the emerald Soča River, canyoning waterfall plunges, Europe's largest zipline park, and skydiving over the Julian Alps."
        image="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_387shkKkmXDrcfmHjvQKC7VHsui%2Fhf_20260222_214627_1bb348aa-0921-45b8-b0cd-7cba3b6debae.jpeg&w=1280&q=85"
        imageAlt="Bovec Activities & Adventures"
      />

      {/* Full Activities Showcase */}
      <div className="relative z-10">
        <ActivitiesSection onOpenInquiry={onOpenInquiry} />
      </div>

      {/* River partners (formerly on the separate Soča river page) */}
      <section className="bg-paper border-t hairline py-[clamp(72px,10vw,140px)]">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end mb-12">
            <div className="lg:col-span-7">
              <p className="eyebrow mb-6">On the river</p>
              <h2 className="display-lg">Rafting, kayaking &amp; canyoning <em className="italic text-river">partners</em></h2>
            </div>
            <p className="lead lg:col-span-5">
              Certified local outfitters we send our own guests to. Tell them you’re staying with us, or ask us to book for you.
            </p>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-[24px] border hairline bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
            {raftingPartners.map((p) => (
              <li key={p.name} className="bg-paper">
                <a
                  href={p.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col justify-between gap-8 p-7 md:p-8 transition-colors hover:bg-linen"
                >
                  <div>
                    <h3 className="font-display text-2xl tracking-tight text-ink">{p.name}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-soft">{p.description}</p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-river">
                    Visit website <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </a>
              </li>
            ))}
            <li className="bg-pine text-paper">
              <a href="tel:+38670316806" className="flex h-full flex-col justify-between gap-8 p-7 md:p-8">
                <div>
                  <h3 className="font-display text-2xl tracking-tight">Not sure which?</h3>
                  <p className="mt-3 text-sm leading-relaxed text-paper/70">Call us and we’ll match the trip to your group, level and the water that day.</p>
                </div>
                <span className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-glacier">+386 70 316 806</span>
              </a>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
};
