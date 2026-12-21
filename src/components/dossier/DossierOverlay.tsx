'use client';

import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { NODE_LABELS, UI_COPY, type Locale, type NodeId } from '@/data/portfolio';
import { NODE_ORDER } from '@/lib/cameraPath';
import { p5Sfx } from '@/lib/sfx';
import {
  ContactDossier,
  ExperienceDossier,
  ProfileDossier,
  ProjectsDossier,
  ResearchDossier,
} from './sections';

export function DossierOverlay({
  nodeId,
  locale,
  selectedCaseSlug,
  onClose,
  onSwitchNode,
  onSelectCase,
}: {
  nodeId: NodeId | null;
  locale: Locale;
  selectedCaseSlug: string | null;
  onClose: () => void;
  onSwitchNode: (target: NodeId, caseSlug?: string | null) => void;
  onSelectCase: (slug: string | null) => void;
}) {
  useEffect(() => {
    if (!nodeId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        p5Sfx.playClose();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [nodeId, onClose]);

  return (
    <AnimatePresence>
      {nodeId && (
        <motion.div
          key="dossier-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={() => {
            p5Sfx.playClose();
            onClose();
          }}
          className="fixed inset-0 z-40 flex items-center justify-center bg-black/82 backdrop-blur-sm p-3 sm:p-6 md:p-8"
        >
          <motion.div
            key={`dossier-panel-${nodeId}`}
            role="dialog"
            aria-modal="true"
            aria-label={NODE_LABELS[nodeId].title[locale]}
            initial={{
              opacity: 0,
              clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)',
              x: -24,
            }}
            animate={{
              opacity: 1,
              clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
              x: 0,
            }}
            exit={{
              opacity: 0,
              clipPath: 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)',
              x: 24,
            }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="relative w-full max-w-5xl max-h-[90vh] flex flex-col bg-[#080808] text-white border-[3px] border-white shadow-[10px_10px_0_#000000] overflow-hidden"
          >
            {/* Subtle B&W halftone overlay */}
            <div
              aria-hidden="true"
              className="absolute inset-0 p5-halftone-dark opacity-35 pointer-events-none"
            />

            {/* Top Dossier Bar */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-4 sm:px-6 py-3 bg-black border-b-2 border-white">
              <div className="flex flex-wrap items-center gap-1.5">
                {NODE_ORDER.map((id) => {
                  const active = id === nodeId;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => {
                        p5Sfx.playClick();
                        onSwitchNode(id, null);
                      }}
                      onMouseEnter={() => p5Sfx.playHover()}
                      className={`px-2.5 py-1 p5-skew-box font-mono text-[10px] font-black tracking-[0.1em] uppercase transition-colors cursor-pointer ${
                        active
                          ? 'bg-white text-black'
                          : 'bg-[#171717] text-neutral-300 hover:bg-white hover:text-black'
                      }`}
                    >
                      {NODE_LABELS[id].index} {NODE_LABELS[id].short[locale]}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => {
                  p5Sfx.playClose();
                  onClose();
                }}
                onMouseEnter={() => p5Sfx.playHover()}
                className="inline-flex items-center gap-1.5 bg-white text-black px-3 py-1 p5-skew-box font-mono text-[10px] sm:text-[11px] font-black tracking-[0.1em] uppercase cursor-pointer hover:bg-neutral-200 transition-colors"
              >
                <X className="w-3.5 h-3.5" />
                <span>{UI_COPY.hud.closeEsc[locale]}</span>
              </button>
            </div>

            {/* Scrollable Body */}
            <div
              data-lenis-prevent
              className="relative z-10 flex-1 overflow-y-auto p5-scroll p-5 sm:p-8"
            >
              {nodeId === 'profile' && (
                <ProfileDossier
                  locale={locale}
                  onNavigateNode={(target) => onSwitchNode(target, null)}
                />
              )}
              {nodeId === 'experience' && <ExperienceDossier locale={locale} />}
              {nodeId === 'projects' && (
                <ProjectsDossier
                  locale={locale}
                  selectedSlug={selectedCaseSlug}
                  onSelectCase={onSelectCase}
                />
              )}
              {nodeId === 'research' && (
                <ResearchDossier
                  locale={locale}
                  onOpenProject={(slug) => onSwitchNode('projects', slug)}
                />
              )}
              {nodeId === 'contact' && <ContactDossier locale={locale} />}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
