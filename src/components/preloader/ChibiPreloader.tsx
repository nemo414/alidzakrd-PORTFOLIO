'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { UI_COPY, type Locale } from '@/data/portfolio';
import { P5StarIcon } from '@/components/ui/P5Primitives';
import { p5Sfx } from '@/lib/sfx';

export function ChibiPreloader({
  locale,
  sceneReady,
  onComplete,
}: {
  locale: Locale;
  sceneReady: boolean;
  onComplete: () => void;
}) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const startTime = performance.now();
    const minDuration = 1650;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const timeRatio = Math.min(1, elapsed / minDuration);
      const maxAllowed = sceneReady ? 100 : 88;
      const eased = 1 - Math.pow(1 - timeRatio, 2.2);
      const next = Math.min(maxAllowed, Math.round(eased * 100));

      setProgress((prev) => (next > prev ? next : prev));

      if (next >= 100 && sceneReady) {
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [sceneReady]);

  // Safety fallback in case WebGL takes extra long to signal ready
  useEffect(() => {
    const fallback = setTimeout(() => {
      setProgress(100);
    }, 4500);
    return () => clearTimeout(fallback);
  }, []);

  useEffect(() => {
    if (progress < 100 || exiting) return;
    const t = setTimeout(() => {
      p5Sfx.playSlash();
      setExiting(true);
    }, 220);
    return () => clearTimeout(t);
  }, [progress, exiting]);

  useEffect(() => {
    if (!exiting) return;
    const done = setTimeout(() => {
      onComplete();
    }, 640);
    return () => clearTimeout(done);
  }, [exiting, onComplete]);

  const statusText =
    progress < 36
      ? UI_COPY.preloader.initializing[locale]
      : progress < 74
        ? UI_COPY.preloader.loadingAssets[locale]
        : progress < 100
          ? UI_COPY.preloader.calibrating[locale]
          : UI_COPY.preloader.ready[locale];

  const triggerSkip = () => {
    if (exiting) return;
    p5Sfx.playSlash();
    setProgress(100);
    setExiting(true);
  };

  return (
    <AnimatePresence>
      <motion.div
        key="preloader-root"
        initial={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
        animate={
          exiting
            ? { clipPath: 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)' }
            : { clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }
        }
        transition={{ duration: 0.62, ease: [0.76, 0, 0.24, 1] }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505] text-white overflow-hidden select-none"
      >
        {/* Subtle monochrome halftone corners & P5 graphic stripes (ZERO RED) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 p5-halftone-dark opacity-70 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -left-24 top-0 h-full w-72 bg-white/[0.04] -skew-x-[18deg] pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -right-24 bottom-0 h-full w-64 bg-white/[0.05] -skew-x-[18deg] pointer-events-none"
        />

        {/* Top subject stamp + skip button */}
        <div className="absolute top-5 left-5 right-5 flex items-center justify-between gap-4 z-10">
          <div className="inline-flex items-center gap-2 bg-white text-black px-3 py-1 p5-skew-box shadow-[4px_4px_0_#000]">
            <P5StarIcon className="w-3.5 h-3.5 text-black" />
            <span className="font-mono text-[10px] sm:text-[11px] font-black tracking-[0.12em] uppercase">
              {UI_COPY.preloader.subjectLine[locale]}
            </span>
          </div>

          <button
            onClick={triggerSkip}
            onMouseEnter={() => p5Sfx.playHover()}
            className="p-[2px] bg-white p5-skew-box cursor-pointer hover:-translate-y-0.5 transition-transform"
          >
            <span className="block bg-black text-white hover:bg-white hover:text-black transition-colors px-3.5 py-1 p5-skew-box font-mono text-[10px] sm:text-[11px] font-black tracking-[0.12em] uppercase">
              {UI_COPY.preloader.skip[locale]}
            </span>
          </button>
        </div>

        {/* Center Chibi Mascot (original colors intact, transparent cutout, floating/breathing) */}
        <div className="relative z-10 flex flex-col items-center w-full max-w-md px-6">
          <div className="relative mb-5">
            {/* Pure monochrome P5 star & diagonal backing aura */}
            <motion.div
              aria-hidden="true"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 -m-4 flex items-center justify-center opacity-15 pointer-events-none"
            >
              <P5StarIcon className="w-44 h-44 text-white" filled={false} />
            </motion.div>
            <div
              aria-hidden="true"
              className="absolute left-1/2 bottom-1 -translate-x-1/2 w-36 h-4 rounded-full bg-white/15 blur-md pointer-events-none"
            />
            <img
              src="/images/chibi-preloader.png"
              alt="Loading mascot"
              className="relative w-44 h-44 sm:w-52 sm:h-52 object-contain animate-chibi-float drop-shadow-[0_14px_24px_rgba(0,0,0,0.85)]"
            />
          </div>

          {/* Tilted jagged monochrome Persona 5 progress bar */}
          <div className="w-full -skew-x-[12deg]">
            <div className="flex items-end justify-between mb-2 px-1">
              <span className="font-mono text-[10px] sm:text-xs font-bold tracking-[0.12em] text-neutral-300 uppercase">
                {statusText}
              </span>
              <span className="font-display text-3xl sm:text-4xl leading-none text-white tracking-wider">
                {String(progress).padStart(3, '0')}%
              </span>
            </div>

            <div className="relative p-[3px] bg-white shadow-[6px_6px_0_#000000]">
              <div className="relative h-5 sm:h-6 w-full bg-[#0a0a0a] overflow-hidden">
                {/* Diagonal monochrome striped background track */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(-45deg, #ffffff 0px, #ffffff 6px, transparent 6px, transparent 14px)',
                  }}
                />
                {/* Filled monochrome bar */}
                <div
                  className="relative h-full bg-white transition-[width] duration-150 ease-out"
                  style={{ width: `${progress}%` }}
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 p5-halftone-light opacity-30"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Crisp white diagonal flash bar on exit */}
        {exiting && (
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-1/3 bg-white animate-p5-slash pointer-events-none z-20"
          />
        )}
      </motion.div>
    </AnimatePresence>
  );
}
