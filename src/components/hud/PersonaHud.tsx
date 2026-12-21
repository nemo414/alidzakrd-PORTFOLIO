'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Volume2, VolumeX, LayoutGrid, Box } from 'lucide-react';
import {
  IDENTITY,
  NODE_LABELS,
  UI_COPY,
  type CameraStopId,
  type Locale,
  type NodeId,
} from '@/data/portfolio';
import { CAMERA_STOPS, NODE_ORDER } from '@/lib/cameraPath';
import { p5Sfx } from '@/lib/sfx';
import { P5StarIcon } from '@/components/ui/P5Primitives';

export function PersonaHud({
  locale,
  onToggleLocale,
  activeStop,
  viewMode,
  onToggleViewMode,
  sfxMuted,
  onToggleSfx,
  onJumpToStop,
  onOpenNode,
}: {
  locale: Locale;
  onToggleLocale: () => void;
  activeStop: CameraStopId;
  viewMode: '3d' | '2d';
  onToggleViewMode: () => void;
  sfxMuted: boolean;
  onToggleSfx: () => void;
  onJumpToStop: (stopId: CameraStopId) => void;
  onOpenNode: (nodeId: NodeId) => void;
}) {
  const [menuState, setMenuState] = useState<'auto' | 'open' | 'closed'>('auto');
  const menuVisibilityClass =
    menuState === 'auto'
      ? 'hidden sm:flex'
      : menuState === 'open'
        ? 'flex'
        : 'hidden';
  const toggleMenu = () => {
    p5Sfx.playClick();
    setMenuState((prev) => {
      if (prev === 'auto') {
        const currentlyVisible =
          typeof window !== 'undefined' && window.innerWidth >= 640;
        return currentlyVisible ? 'closed' : 'open';
      }
      return prev === 'open' ? 'closed' : 'open';
    });
  };

  const stopLabel =
    activeStop === 'overview'
      ? `00 // ${UI_COPY.hud.overview[locale]}`
      : activeStop === 'finale'
        ? `06 // ${UI_COPY.hud.overview[locale]}`
        : `${NODE_LABELS[activeStop].index} // ${NODE_LABELS[activeStop].short[locale]}`;

  return (
    <div className="pointer-events-none fixed inset-0 z-30 flex flex-col justify-between p-3 sm:p-5">
      {/* Top Bar */}
      <div className="flex items-start justify-between gap-3">
        {/* Top-Left Subject Stamp */}
        <div className="pointer-events-auto flex flex-col items-start gap-1.5">
          <button
            type="button"
            onClick={() => {
              p5Sfx.playClick();
              onJumpToStop('overview');
            }}
            onMouseEnter={() => p5Sfx.playHover()}
            className="group p-[2px] bg-white p5-skew-box shadow-[4px_4px_0_#000] cursor-pointer hover:-translate-y-0.5 transition-transform"
          >
            <div className="bg-black text-white px-3 sm:px-4 py-1.5 p5-skew-box flex items-center gap-2">
              <P5StarIcon className="w-3.5 h-3.5 text-white shrink-0" />
              <span className="font-display text-base sm:text-lg tracking-[0.08em] uppercase leading-none">
                {IDENTITY.shortName}
              </span>
              <span className="hidden sm:inline font-mono text-[10px] font-bold tracking-[0.12em] text-neutral-400">
                {'// PORTFOLIO'}
              </span>
            </div>
          </button>

          {viewMode === '3d' && (
            <div className="bg-white text-black px-2.5 py-0.5 p5-skew-box border border-black shadow-[3px_3px_0_#000] font-mono text-[10px] font-black tracking-[0.1em] uppercase">
              {stopLabel}
            </div>
          )}
        </div>

        {/* Top-Right Compact Utility Controls (Strictly Monochrome B&W) */}
        <div className="pointer-events-auto flex flex-wrap items-center justify-end gap-2">
          {/* Bilingual Switch */}
          <button
            type="button"
            onClick={() => {
              p5Sfx.playClick();
              onToggleLocale();
            }}
            onMouseEnter={() => p5Sfx.playHover()}
            aria-label="Toggle language EN / ID"
            className="p-[2px] bg-white p5-skew-box shadow-[3px_3px_0_#000] cursor-pointer hover:-translate-y-0.5 transition-transform"
          >
            <span className="flex items-center bg-black text-white font-mono text-[10px] sm:text-[11px] font-black tracking-[0.08em] p5-skew-box">
              <span
                className={`px-2 py-1 transition-colors ${
                  locale === 'en' ? 'bg-white text-black' : 'text-neutral-300'
                }`}
              >
                EN
              </span>
              <span
                className={`px-2 py-1 transition-colors ${
                  locale === 'id' ? 'bg-white text-black' : 'text-neutral-300'
                }`}
              >
                ID
              </span>
            </span>
          </button>

          {/* Optional SFX Toggle (muted by default) */}
          <button
            type="button"
            onClick={onToggleSfx}
            onMouseEnter={() => p5Sfx.playHover()}
            aria-label={sfxMuted ? 'Unmute UI SFX' : 'Mute UI SFX'}
            className="p-[2px] bg-white p5-skew-box shadow-[3px_3px_0_#000] cursor-pointer hover:-translate-y-0.5 transition-transform"
          >
            <span
              className={`flex items-center gap-1.5 px-2.5 py-1 p5-skew-box font-mono text-[10px] sm:text-[11px] font-black tracking-[0.08em] uppercase transition-colors ${
                sfxMuted
                  ? 'bg-black text-white hover:bg-white hover:text-black'
                  : 'bg-white text-black'
              }`}
            >
              {sfxMuted ? (
                <VolumeX className="w-3.5 h-3.5" />
              ) : (
                <Volume2 className="w-3.5 h-3.5" />
              )}
              <span className="hidden sm:inline">
                {sfxMuted ? UI_COPY.hud.sfxOff[locale] : UI_COPY.hud.sfxOn[locale]}
              </span>
            </span>
          </button>

          {/* 3D Board <-> 2D Dossier Switch */}
          <button
            type="button"
            onClick={() => {
              p5Sfx.playSlash();
              onToggleViewMode();
            }}
            onMouseEnter={() => p5Sfx.playHover()}
            className="p-[2px] bg-white p5-skew-box shadow-[3px_3px_0_#000] cursor-pointer hover:-translate-y-0.5 transition-transform"
          >
            <span className="flex items-center gap-1.5 bg-black text-white hover:bg-white hover:text-black transition-colors px-2.5 sm:px-3 py-1 p5-skew-box font-mono text-[10px] sm:text-[11px] font-black tracking-[0.08em] uppercase">
              {viewMode === '3d' ? (
                <>
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>{UI_COPY.hud.mode2d[locale]}</span>
                </>
              ) : (
                <>
                  <Box className="w-3.5 h-3.5" />
                  <span>{UI_COPY.hud.mode3d[locale]}</span>
                </>
              )}
            </span>
          </button>
        </div>
      </div>

      {/* Bottom Bar (3D mode only) */}
      {viewMode === '3d' && (
        <div className="flex items-end justify-between gap-3">
          {/* Bottom-Left Collapsible Persona 5 Command Menu */}
          <div className="pointer-events-auto flex flex-col items-start gap-1.5">
            <div className={`${menuVisibilityClass} flex-col items-start gap-1 mb-1`}>
              <button
                type="button"
                onClick={() => {
                  p5Sfx.playClick();
                  onJumpToStop('overview');
                }}
                onMouseEnter={() => p5Sfx.playHover()}
                className="group p-[1.5px] bg-white p5-skew-box shadow-[3px_3px_0_#000] cursor-pointer transition-transform hover:translate-x-1"
              >
                <span
                  className={`flex items-center gap-2 px-3 py-1 p5-skew-box font-mono text-[10px] sm:text-[11px] font-black tracking-[0.1em] uppercase transition-colors ${
                    activeStop === 'overview' || activeStop === 'finale'
                      ? 'bg-white text-black'
                      : 'bg-black text-white group-hover:bg-white group-hover:text-black'
                  }`}
                >
                  <span className="opacity-65">00</span>
                  <span>{UI_COPY.hud.overview[locale]}</span>
                </span>
              </button>

              {NODE_ORDER.map((nodeId, idx) => {
                const isActive = activeStop === nodeId;
                return (
                  <button
                    key={nodeId}
                    type="button"
                    onClick={() => {
                      p5Sfx.playClick();
                      if (isActive) {
                        onOpenNode(nodeId);
                      } else {
                        onJumpToStop(nodeId);
                      }
                    }}
                    onMouseEnter={() => p5Sfx.playHover()}
                    style={{ marginLeft: `${(idx % 3) * 5}px` }}
                    className="group p-[1.5px] bg-white p5-skew-box shadow-[3px_3px_0_#000] cursor-pointer transition-transform hover:translate-x-1.5"
                  >
                    <span
                      className={`flex items-center gap-2 px-3 py-1 p5-skew-box font-mono text-[10px] sm:text-[11px] font-black tracking-[0.1em] uppercase transition-colors ${
                        isActive
                          ? 'bg-white text-black'
                          : 'bg-black text-white group-hover:bg-white group-hover:text-black'
                      }`}
                    >
                      <span className="opacity-65">{NODE_LABELS[nodeId].index}</span>
                      <span>{NODE_LABELS[nodeId].short[locale]}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={toggleMenu}
              onMouseEnter={() => p5Sfx.playHover()}
              className="p-[2px] bg-black p5-skew-box shadow-[3px_3px_0_#fff] cursor-pointer"
            >
              <span className="flex items-center gap-1.5 bg-white text-black px-3 py-1 p5-skew-box font-mono text-[10px] font-black tracking-[0.12em] uppercase">
                {menuState === 'open' ? (
                  <>
                    <ChevronDown className="w-3.5 h-3.5" />
                    <span>{UI_COPY.hud.collapse[locale]}</span>
                  </>
                ) : menuState === 'closed' ? (
                  <>
                    <ChevronUp className="w-3.5 h-3.5" />
                    <span>{UI_COPY.hud.commandMenu[locale]}</span>
                  </>
                ) : (
                  <>
                    <ChevronDown className="hidden sm:block w-3.5 h-3.5" />
                    <ChevronUp className="sm:hidden w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{UI_COPY.hud.collapse[locale]}</span>
                    <span className="sm:hidden">{UI_COPY.hud.commandMenu[locale]}</span>
                  </>
                )}
              </span>
            </button>
          </div>

          {/* Bottom-Right Stop Progress Rail & Scroll Hint */}
          <div className="pointer-events-auto flex flex-col items-end gap-2">
            <div className="hidden sm:flex items-center gap-1.5 bg-black/85 border border-white/75 px-3 py-1 p5-skew-box shadow-[3px_3px_0_#000]">
              <span className="font-mono text-[10px] font-bold tracking-[0.12em] text-white uppercase">
                {activeStop === 'overview'
                  ? UI_COPY.hud.scrollHint[locale]
                  : UI_COPY.hud.clickHint[locale]}
              </span>
            </div>

            <div className="flex flex-col items-end gap-1.5 pr-1">
              {CAMERA_STOPS.map((stop) => {
                const isActive = activeStop === stop.id;
                return (
                  <button
                    key={stop.id}
                    type="button"
                    aria-label={`Jump to ${stop.id}`}
                    onClick={() => {
                      p5Sfx.playClick();
                      onJumpToStop(stop.id);
                    }}
                    className={`h-1.5 transition-all duration-200 cursor-pointer border border-black ${
                      isActive ? 'w-7 bg-white shadow-[2px_2px_0_#000]' : 'w-3 bg-white/40 hover:w-5 hover:bg-white'
                    } -skew-x-[18deg]`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
