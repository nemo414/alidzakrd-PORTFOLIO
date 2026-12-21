'use client';

import React, { useState } from 'react';
import { IDENTITY, NODE_LABELS, UI_COPY, type Locale, type NodeId } from '@/data/portfolio';
import { NODE_ORDER } from '@/lib/cameraPath';
import { P5PortraitFrame, P5RibbonButton, P5StarIcon } from '@/components/ui/P5Primitives';
import {
  ContactDossier,
  ExperienceDossier,
  ProfileDossier,
  ProjectsDossier,
  ResearchDossier,
} from './sections';

export function Mobile2DDossierView({
  locale,
  selectedCaseSlug,
  onSelectCase,
  onSwitchTo3D,
}: {
  locale: Locale;
  selectedCaseSlug: string | null;
  onSelectCase: (slug: string | null) => void;
  onSwitchTo3D: () => void;
}) {
  const [revealed, setRevealed] = useState(false);

  const jumpTo = (id: NodeId) => {
    const el = document.getElementById(`dossier-section-${id}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white relative overflow-x-hidden">
      <div
        aria-hidden="true"
        className="fixed inset-0 p5-halftone-dark opacity-45 pointer-events-none"
      />

      <main className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-24 pb-20 space-y-20">
        {/* Hero */}
        <header className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center border-b-2 border-white/25 pb-12">
          <div className="md:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 bg-white text-black px-3 py-1 p5-skew-box shadow-[4px_4px_0_#000]">
              <P5StarIcon className="w-3.5 h-3.5 text-black" />
              <span className="font-mono text-[10px] sm:text-[11px] font-black tracking-[0.12em] uppercase">
                {UI_COPY.mode2d.heroTag[locale]}
              </span>
            </div>

            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl uppercase leading-[0.9] tracking-[0.02em]">
              <span className="inline-block bg-white text-black px-3 py-1 -rotate-1 mr-2 shadow-[6px_6px_0_#000]">
                ALI
              </span>
              <span className="inline-block">DZAKI</span>
            </h1>

            <p className="font-mono text-xs sm:text-sm font-bold tracking-[0.08em] text-neutral-300 uppercase">
              {IDENTITY.roles[locale]}
            </p>
            <p className="text-sm text-neutral-400 max-w-xl">
              {IDENTITY.institution[locale]}
            </p>

            <div className="flex flex-wrap gap-2.5 pt-2">
              {NODE_ORDER.map((id) => (
                <P5RibbonButton
                  key={id}
                  type="button"
                  size="sm"
                  variant={id === 'projects' ? 'white' : 'black'}
                  onClick={() => jumpTo(id)}
                >
                  {NODE_LABELS[id].index} {NODE_LABELS[id].short[locale]}
                </P5RibbonButton>
              ))}
            </div>

            <div className="pt-2">
              <P5RibbonButton
                type="button"
                variant="outline"
                size="sm"
                withShard
                onClick={onSwitchTo3D}
              >
                {UI_COPY.mode2d.backToBoard[locale]}
              </P5RibbonButton>
            </div>
          </div>

          <div className="md:col-span-5 flex flex-col items-center">
            <P5PortraitFrame
              revealed={revealed}
              alt={IDENTITY.fullName}
              onToggle={() => setRevealed((v) => !v)}
              sizeClassName="w-64 sm:w-72"
            />
          </div>
        </header>

        <section id="dossier-section-profile" className="scroll-mt-24">
          <ProfileDossier locale={locale} onNavigateNode={jumpTo} />
        </section>

        <section id="dossier-section-experience" className="scroll-mt-24">
          <ExperienceDossier locale={locale} />
        </section>

        <section id="dossier-section-projects" className="scroll-mt-24">
          <ProjectsDossier
            locale={locale}
            selectedSlug={selectedCaseSlug}
            onSelectCase={onSelectCase}
          />
        </section>

        <section id="dossier-section-research" className="scroll-mt-24">
          <ResearchDossier
            locale={locale}
            onOpenProject={(slug) => {
              onSelectCase(slug);
              jumpTo('projects');
            }}
          />
        </section>

        <section id="dossier-section-contact" className="scroll-mt-24">
          <ContactDossier locale={locale} />
        </section>

        <footer className="border-t-2 border-white/25 pt-6 flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-neutral-400">
          <span>© 2026 {IDENTITY.fullName}</span>
          <span>{IDENTITY.location}</span>
        </footer>
      </main>
    </div>
  );
}
