'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, FolderOpen, Globe, Maximize2, X } from 'lucide-react';
import {
  UI_COPY,
  WEB_SHOWCASE,
  type Locale,
  type WebsiteShowcaseItem,
} from '@/data/portfolio';
import { P5RibbonButton, P5Tag } from '@/components/ui/P5Primitives';
import { p5Sfx } from '@/lib/sfx';

function DetectiveFolderCard({
  site,
  index,
  locale,
  onOpen,
}: {
  site: WebsiteShowcaseItem;
  index: number;
  locale: Locale;
  onOpen: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const isLeft = index % 2 === 0;

  return (
    <div
      className="pt-8 pb-2 px-1"
      style={{ perspective: '1300px' }}
    >
      <motion.button
        type="button"
        onClick={() => {
          p5Sfx.playSlash();
          onOpen();
        }}
        onMouseEnter={() => {
          setHovered(true);
          p5Sfx.playHover();
        }}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        animate={
          hovered
            ? {
                rotateX: 2,
                rotateY: 0,
                rotateZ: 0,
                y: -6,
                scale: 1.02,
              }
            : {
                rotateX: 10,
                rotateY: isLeft ? -8 : 8,
                rotateZ: isLeft ? -1.8 : 1.8,
                y: 0,
                scale: 1,
              }
        }
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        style={{ transformStyle: 'preserve-3d' }}
        className="group relative w-full text-left cursor-pointer focus:outline-none"
      >
        {/* Back Folder Plate + Top-Left Index Tab */}
        <div
          className="relative h-[248px] sm:h-[264px] w-full bg-[#151515] border-2 border-white shadow-[8px_10px_0_rgba(255,255,255,0.92)]"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Manila-style Folder Tab sticking up on top-left */}
          <div className="absolute -top-7 left-0 flex items-center gap-2 bg-white text-black border-2 border-white px-3.5 py-1 font-mono text-[10px] font-black tracking-[0.14em] uppercase">
            <span>{site.code}</span>
            <span className="opacity-50">{'//'}</span>
            <span>{site.liveUrl ? 'LIVE' : site.isMobile ? 'ANDROID' : 'ARCHIVE'}</span>
          </div>

          {/* Subtle back-cover halftone */}
          <div
            aria-hidden="true"
            className="absolute inset-0 p5-halftone opacity-25 pointer-events-none"
          />

          {/* Inner Evidence Document Sheet (FULL ORIGINAL COLOR SCREENSHOT) */}
          <motion.div
            animate={
              hovered
                ? { y: -46, rotateZ: isLeft ? 0.8 : -0.8, scale: 1.02 }
                : { y: -12, rotateZ: isLeft ? -1.2 : 1.2, scale: 0.97 }
            }
            transition={{ type: 'spring', stiffness: 280, damping: 21 }}
            className="absolute left-3 right-3 top-2 h-[176px] sm:h-[190px] bg-white border-2 border-black shadow-[0_-6px_18px_rgba(0,0,0,0.65)] overflow-hidden"
            style={{ transform: 'translateZ(12px)' }}
          >
            {/* Mini browser chrome strip */}
            <div className="flex items-center justify-between px-2.5 py-1 bg-[#111111] text-white border-b border-black">
              <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-white inline-block" />
                <span className="w-1.5 h-1.5 bg-neutral-400 inline-block" />
                <span className="w-1.5 h-1.5 bg-neutral-600 inline-block" />
              </div>
              <span className="font-mono text-[9px] text-neutral-300 truncate max-w-[78%]">
                {site.domain}
              </span>
            </div>

            {/* Unfiltered, 100% Original Full-Color Screenshot */}
            <div className="relative w-full h-[calc(100%-22px)] bg-[#0b0b0b] overflow-hidden flex items-center justify-center">
              <img
                src={site.screenshotSrc}
                alt={site.title}
                loading="lazy"
                decoding="async"
                className={
                  site.isMobile
                    ? 'h-full w-auto object-contain'
                    : 'w-full h-full object-cover object-top'
                }
              />
            </div>
          </motion.div>

          {/* Front Folder Pocket Flap (opens forward in 3D on hover) */}
          <motion.div
            animate={
              hovered
                ? { rotateX: -16, y: 3 }
                : { rotateX: 0, y: 0 }
            }
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            style={{
              transformOrigin: 'bottom center',
              transform: 'translateZ(26px)',
            }}
            className="absolute inset-x-0 bottom-0 h-[142px] sm:h-[148px] bg-[#0c0c0c] border-t-2 border-white px-4 py-3.5 flex flex-col justify-between shadow-[0_-8px_20px_rgba(0,0,0,0.85)]"
          >
            {/* Subtle diagonal P5 corner stripe */}
            <div
              aria-hidden="true"
              className="absolute top-0 right-0 w-16 h-1.5 bg-white"
            />

            <div className="space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="bg-white text-black px-2 py-0.5 p5-skew-box font-mono text-[9px] font-black tracking-[0.12em] uppercase">
                  {site.role[locale]}
                </span>
                <span className="font-mono text-[10px] text-neutral-400 truncate">
                  {site.domain}
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-[26px] uppercase tracking-wide text-white leading-tight pt-1 truncate">
                {site.title}
              </h3>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-white/25">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-black tracking-[0.1em] uppercase text-white group-hover:translate-x-1 transition-transform">
                <FolderOpen className="w-3.5 h-3.5" />
                <span>{UI_COPY.projects.openFolder[locale]}</span>
              </span>
              <span className="font-mono text-[10px] font-bold text-neutral-400 uppercase">
                {site.stack[0]} · {site.stack[1]}
              </span>
            </div>
          </motion.div>
        </div>
      </motion.button>
    </div>
  );
}

export function WebsiteFoldersShowcase({ locale }: { locale: Locale }) {
  const [openedSite, setOpenedSite] = useState<WebsiteShowcaseItem | null>(null);
  const [zoomed, setZoomed] = useState(false);

  return (
    <div className="space-y-5">
      <AnimatePresence mode="wait">
        {!openedSite ? (
          <motion.div
            key="folders-grid"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-l-4 border-white pl-3">
              <span className="font-mono text-[11px] font-bold tracking-[0.1em] text-neutral-300 uppercase">
                {UI_COPY.projects.folderHint[locale]}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 pt-2">
              {WEB_SHOWCASE.map((site, idx) => (
                <DetectiveFolderCard
                  key={site.id}
                  site={site}
                  index={idx}
                  locale={locale}
                  onOpen={() => setOpenedSite(site)}
                />
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={`opened-${openedSite.id}`}
            initial={{ opacity: 0, scale: 0.96, rotateX: 8 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 280, damping: 26 }}
            className="space-y-5"
          >
            {/* Top Dossier Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <P5RibbonButton
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  setZoomed(false);
                  setOpenedSite(null);
                }}
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{UI_COPY.projects.backToFolders[locale]}</span>
              </P5RibbonButton>

              <div className="flex flex-wrap items-center gap-2">
                <P5Tag inverted>{openedSite.code}</P5Tag>
                <P5Tag>{openedSite.role[locale]}</P5Tag>
              </div>
            </div>

            {/* Opened Detective Evidence Folder Sheet */}
            <div className="bg-[#101010] border-2 border-white shadow-[8px_8px_0_#ffffff] overflow-hidden">
              {/* Browser Frame Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-white text-black border-b-2 border-black">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="w-2.5 h-2.5 bg-black inline-block" />
                    <span className="w-2.5 h-2.5 border border-black inline-block" />
                    <span className="w-2.5 h-2.5 border border-black inline-block" />
                  </div>
                  <span className="font-mono text-xs font-black truncate">
                    {openedSite.liveUrl ? `https://${openedSite.domain}` : openedSite.domain}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    p5Sfx.playClick();
                    setZoomed(true);
                  }}
                  className="inline-flex items-center gap-1.5 bg-black text-white px-2.5 py-1 font-mono text-[10px] font-black uppercase tracking-wider cursor-pointer hover:bg-neutral-800 transition-colors"
                >
                  <Maximize2 className="w-3 h-3" />
                  <span>{UI_COPY.projects.zoomShot[locale]}</span>
                </button>
              </div>

              {/* 100% Full Original-Color Website / Mobile Screenshot */}
              <button
                type="button"
                onClick={() => {
                  p5Sfx.playClick();
                  setZoomed(true);
                }}
                className={`group relative w-full bg-[#0b0b0b] overflow-hidden cursor-zoom-in border-b-2 border-white ${
                  openedSite.isMobile
                    ? 'flex items-center justify-center py-6 max-h-[520px]'
                    : 'block aspect-[16/10]'
                }`}
              >
                <img
                  src={openedSite.screenshotSrc}
                  alt={openedSite.title}
                  decoding="async"
                  className={
                    openedSite.isMobile
                      ? 'max-h-[470px] w-auto object-contain rounded-2xl border-2 border-white/30 shadow-[0_12px_32px_rgba(0,0,0,0.85)] transition-transform duration-300 group-hover:scale-[1.02]'
                      : 'w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]'
                  }
                />
              </button>

              {/* File Metadata & CTA */}
              <div className="p-5 sm:p-6 space-y-4">
                <div className="space-y-1.5">
                  <h3 className="font-display text-3xl sm:text-4xl uppercase tracking-wide text-white leading-none">
                    {openedSite.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-neutral-200 leading-relaxed max-w-3xl">
                    {openedSite.subtitle[locale]}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-white/20">
                  <div className="flex flex-wrap gap-1.5">
                    {openedSite.stack.map((tech) => (
                      <P5Tag key={tech}>{tech}</P5Tag>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    {openedSite.liveUrl && (
                      <a
                        href={openedSite.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onMouseEnter={() => p5Sfx.playHover()}
                        onClick={() => p5Sfx.playClick()}
                        className="inline-flex items-center gap-2 bg-white text-black border-2 border-black px-5 py-2.5 p5-skew-box shadow-[4px_4px_0_#ffffff] font-mono text-xs font-black uppercase tracking-[0.1em] hover:bg-black hover:text-white hover:border-white transition-colors"
                      >
                        <Globe className="w-4 h-4" />
                        <span>{UI_COPY.projects.liveSite[locale]}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                    {openedSite.repoUrl && (
                      <a
                        href={openedSite.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onMouseEnter={() => p5Sfx.playHover()}
                        onClick={() => p5Sfx.playClick()}
                        className="inline-flex items-center gap-2 bg-black text-white border-2 border-white px-5 py-2.5 p5-skew-box shadow-[4px_4px_0_#ffffff] font-mono text-xs font-black uppercase tracking-[0.1em] hover:bg-white hover:text-black transition-colors"
                      >
                        <span>{UI_COPY.projects.viewRepo[locale]}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fullscreen Lightbox for Original-Color Screenshot */}
      {zoomed && openedSite && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setZoomed(false)}
          className="fixed inset-0 z-50 bg-black/92 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full bg-[#101010] border-2 border-white shadow-[8px_8px_0_#ffffff] overflow-hidden"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b-2 border-white bg-black">
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-[10px] font-black bg-white text-black px-2 py-0.5">
                  {openedSite.code}
                </span>
                <span className="font-display text-lg uppercase tracking-wide text-white truncate">
                  {openedSite.title}
                </span>
              </div>
              <div className="flex items-center gap-2">
                {openedSite.liveUrl && (
                  <a
                    href={openedSite.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 bg-white text-black px-3 py-1 font-mono text-[10px] font-black uppercase hover:bg-neutral-200"
                  >
                    <span>{UI_COPY.projects.liveSite[locale]}</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setZoomed(false)}
                  className="bg-white text-black p-1 cursor-pointer hover:bg-neutral-200"
                  aria-label="Close preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <img
              src={openedSite.screenshotSrc}
              alt={openedSite.title}
              className="w-full max-h-[80vh] object-contain bg-black"
            />
          </div>
        </div>
      )}
    </div>
  );
}
