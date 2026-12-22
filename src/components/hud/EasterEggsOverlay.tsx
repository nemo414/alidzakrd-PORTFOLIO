'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import type { Locale, NodeId } from '@/data/portfolio';
import { P5RibbonButton, P5StarIcon } from '@/components/ui/P5Primitives';
import { p5Sfx } from '@/lib/sfx';

const CHIBI_QUIPS: { en: string; id: string }[] = [
  {
    en: 'Psst... try clicking the lamp above the board!',
    id: 'Psst... coba klik lampu di atas papan!',
  },
  {
    en: 'Try typing "joker" on your keyboard...',
    id: 'Coba ketik "joker" di keyboard kamu...',
  },
  {
    en: 'Did you know you can flip the sticky notes?',
    id: 'Tau gak? Sticky note di papan bisa dibalik!',
  },
  {
    en: 'Press [M] to boot The Machine HUD!',
    id: 'Tekan [M] buat nyalain HUD The Machine!',
  },
  {
    en: 'Check Visual Showcase in Projects!',
    id: 'Cek berkas semi-3D di Visual Showcase!',
  },
];

export function EasterEggsOverlay({
  locale,
  active3D,
  callingCardOpen,
  machineHudOpen,
  chibiVisible,
  onCloseCallingCard,
  onToggleMachineHud,
  onDismissChibi,
  onOpenContact,
  onTriggerCallingCard,
  onTriggerChibi,
}: {
  locale: Locale;
  active3D: boolean;
  callingCardOpen: boolean;
  machineHudOpen: boolean;
  chibiVisible: boolean;
  onCloseCallingCard: () => void;
  onToggleMachineHud: () => void;
  onDismissChibi: () => void;
  onOpenContact: (node: NodeId) => void;
  onTriggerCallingCard: () => void;
  onTriggerChibi: () => void;
}) {
  const [quipIndex, setQuipIndex] = useState(0);

  // Keyboard Easter Egg listeners: type "joker" for Calling Card, press "m" for The Machine HUD
  useEffect(() => {
    let buffer = '';
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === 'Escape' && callingCardOpen) {
        onCloseCallingCard();
        return;
      }

      if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const ch = e.key.toLowerCase();
        buffer = (buffer + ch).slice(-8);

        if (buffer.endsWith('joker')) {
          buffer = '';
          p5Sfx.playSlash();
          onTriggerCallingCard();
          return;
        }

        if (ch === 'm' && active3D) {
          p5Sfx.playClick();
          onToggleMachineHud();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [active3D, callingCardOpen, onCloseCallingCard, onToggleMachineHud, onTriggerCallingCard]);

  // Idle timer for Chibi Peek-a-Boo (22 seconds idle on 3D board)
  useEffect(() => {
    if (!active3D || chibiVisible || callingCardOpen) return;
    let timer = setTimeout(() => {
      setQuipIndex((i) => (i + 1) % CHIBI_QUIPS.length);
      onTriggerChibi();
    }, 22000);

    const resetTimer = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        setQuipIndex((i) => (i + 1) % CHIBI_QUIPS.length);
        onTriggerChibi();
      }, 22000);
    };

    window.addEventListener('scroll', resetTimer, { passive: true });
    window.addEventListener('pointerdown', resetTimer, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', resetTimer);
      window.removeEventListener('pointerdown', resetTimer);
    };
  }, [active3D, chibiVisible, callingCardOpen, onTriggerChibi]);

  const quip = CHIBI_QUIPS[quipIndex % CHIBI_QUIPS.length][locale];

  return (
    <>
      {/* Easter Egg #3: The Machine (Person of Interest) Monochrome Surveillance HUD */}
      <AnimatePresence>
        {machineHudOpen && active3D && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-30 pointer-events-none select-none overflow-hidden"
          >
            {/* Subtle CRT scanlines */}
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(0deg, rgba(255,255,255,0.12) 0px, rgba(255,255,255,0.12) 1px, transparent 1px, transparent 4px)',
              }}
            />

            {/* Center Targeting Reticle Box */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] h-[290px] sm:w-[320px] sm:h-[350px]">
              <span className="absolute top-0 left-0 w-7 h-7 border-t-[3px] border-l-[3px] border-white" />
              <span className="absolute top-0 right-0 w-7 h-7 border-t-[3px] border-r-[3px] border-white" />
              <span className="absolute bottom-0 left-0 w-7 h-7 border-b-[3px] border-l-[3px] border-white" />
              <span className="absolute bottom-0 right-0 w-7 h-7 border-b-[3px] border-r-[3px] border-white" />

              <div className="absolute -top-9 left-0 bg-black/90 border border-white px-2.5 py-0.5 font-mono text-[10px] font-black tracking-[0.14em] text-white uppercase">
                ADMIN // RELEVANT ASSET
              </div>
              <div className="absolute -bottom-11 right-0 bg-white text-black px-2.5 py-0.5 font-mono text-[10px] font-black tracking-[0.1em] uppercase text-right">
                MUHAMMAD ALI DZAKI · ID-00
              </div>
            </div>

            {/* Top-Right Telemetry Feed */}
            <div className="hidden sm:block fixed top-16 right-5 bg-black/85 border border-white/80 px-3.5 py-2.5 font-mono text-[10px] text-white space-y-1">
              <div className="font-black tracking-[0.14em]">THE MACHINE // LOCAL HUD</div>
              <div className="text-neutral-300">LOC: PALEMBANG (-2.9761, 104.7754)</div>
              <div className="text-neutral-300">CLASSIFICATION: ADMIN / ENGINEER</div>
              <button
                type="button"
                onClick={onToggleMachineHud}
                className="pointer-events-auto mt-1 inline-block bg-white text-black px-2 py-0.5 font-black uppercase cursor-pointer hover:bg-neutral-200"
              >
                [M] DISABLE HUD
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Easter Egg #4: Chibi Peek-a-Boo from bottom-right corner */}
      <AnimatePresence>
        {chibiVisible && active3D && !callingCardOpen && (
          <motion.div
            initial={{ y: 150, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 150, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className="fixed bottom-0 right-4 sm:right-8 z-30 flex flex-col items-end pointer-events-auto"
          >
            <div className="mb-1.5 max-w-[220px] bg-white text-black border-2 border-black px-3 py-1.5 p5-skew-box shadow-[4px_4px_0_#000] font-mono text-[10px] font-black leading-snug">
              {quip}
            </div>
            <button
              type="button"
              onClick={() => {
                p5Sfx.playClick();
                onDismissChibi();
              }}
              aria-label="Hide chibi assistant"
              className="group relative w-24 h-24 sm:w-28 sm:h-28 cursor-pointer focus:outline-none"
            >
              <img
                src="/images/chibi-preloader.png"
                alt="Chibi peek-a-boo"
                className="w-full h-full object-contain object-bottom drop-shadow-[0_6px_14px_rgba(0,0,0,0.85)] transition-transform duration-150 group-hover:-translate-y-1.5"
              />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Easter Egg #2: Secret Persona 5 Monochrome Calling Card */}
      <AnimatePresence>
        {callingCardOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCloseCallingCard}
            className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.5, rotate: -18, y: -60 }}
              animate={{ scale: 1, rotate: -2, y: 0 }}
              exit={{ scale: 0.6, rotate: 14, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 280, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full bg-white text-black border-4 border-black shadow-[12px_12px_0_#ffffff] p-6 sm:p-8 overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 p5-halftone-light opacity-25 pointer-events-none"
              />

              <button
                type="button"
                onClick={onCloseCallingCard}
                aria-label="Close calling card"
                className="absolute top-3 right-3 bg-black text-white p-1.5 cursor-pointer hover:bg-neutral-800 z-10"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative space-y-5">
                <div className="inline-flex items-center gap-2 bg-black text-white px-3 py-1 p5-skew-box font-mono text-[10px] font-black tracking-[0.16em] uppercase">
                  <P5StarIcon className="w-3.5 h-3.5 text-white" />
                  <span>CALLING CARD // SECRET FILE</span>
                </div>

                <div className="space-y-2">
                  <p className="font-mono text-xs font-black uppercase tracking-[0.1em] text-neutral-700">
                    {locale === 'en' ? 'TO: RECRUITER & ENGINEERING TEAM,' : 'KEPADA: REKRUTER & TIM ENGINEERING,'}
                  </p>
                  <h2 className="font-display text-4xl sm:text-5xl uppercase leading-[0.95] tracking-wide">
                    {locale === 'en'
                      ? 'WE WILL TAKE YOUR NEXT CHALLENGE.'
                      : 'SIAP MENGAMBIL TANTANGAN TIM ANDA.'}
                  </h2>
                </div>

                <p className="text-sm font-medium text-neutral-800 leading-relaxed border-l-4 border-black pl-3.5">
                  {locale === 'en'
                    ? 'You uncovered the hidden Calling Card. Whether it is software engineering, system analysis, or data analytics, the target is locked.'
                    : 'Kamu menemukan Calling Card tersembunyi. Baik untuk software engineering, system analysis, maupun data analytics, target sudah dikunci.'}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t-2 border-black">
                  <span className="font-mono text-xs font-black uppercase tracking-[0.12em]">
                    SIGNED: ALI DZAKI // #00
                  </span>

                  <P5RibbonButton
                    type="button"
                    variant="black"
                    size="sm"
                    onClick={() => {
                      onCloseCallingCard();
                      onOpenContact('contact');
                    }}
                  >
                    {locale === 'en' ? 'ACCEPT CALLING CARD ›' : 'HUBUNGI SEKARANG ›'}
                  </P5RibbonButton>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
