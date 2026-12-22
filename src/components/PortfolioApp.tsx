'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import type { CameraStopId, Locale, NodeId } from '@/data/portfolio';
import { getNearestStop, getStopTargetT, NODE_ORDER } from '@/lib/cameraPath';
import { p5Sfx } from '@/lib/sfx';
import { ChibiPreloader } from './preloader/ChibiPreloader';
import { PersonaHud } from './hud/PersonaHud';
import { EasterEggsOverlay } from './hud/EasterEggsOverlay';
import { DossierOverlay } from './dossier/DossierOverlay';
import { Mobile2DDossierView } from './dossier/Mobile2DDossierView';

const InvestigationBoardCanvas = dynamic(
  () => import('./board/InvestigationBoardCanvas'),
  { ssr: false }
);

function parseValidNode(raw: string | null): NodeId | null {
  if (!raw) return null;
  return NODE_ORDER.includes(raw as NodeId) ? (raw as NodeId) : null;
}

export function PortfolioApp() {
  const [locale, setLocale] = useState<Locale>('en');
  const [sceneReady, setSceneReady] = useState(false);
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [viewMode, setViewMode] = useState<'3d' | '2d'>('3d');
  const [activeStop, setActiveStop] = useState<CameraStopId>('overview');
  const [openDossier, setOpenDossier] = useState<NodeId | null>(null);
  const [openCaseSlug, setOpenCaseSlug] = useState<string | null>(null);
  const [sfxMuted, setSfxMuted] = useState(true);
  const [callingCardOpen, setCallingCardOpen] = useState(false);
  const [machineHudOpen, setMachineHudOpen] = useState(false);
  const [chibiVisible, setChibiVisible] = useState(false);

  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);
  const lenisRef = useRef<Lenis | null>(null);
  const snapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isProgrammaticScrollRef = useRef(false);

  // Sync URL query params without reloading the 3D scene
  const syncUrl = useCallback(
    (node: NodeId | null, caseSlug: string | null, replace = false) => {
      if (typeof window === 'undefined') return;
      const url = new URL(window.location.href);
      if (node) {
        url.searchParams.set('dossier', node);
      } else {
        url.searchParams.delete('dossier');
      }
      if (node === 'projects' && caseSlug) {
        url.searchParams.set('case', caseSlug);
      } else {
        url.searchParams.delete('case');
      }
      if (replace) {
        window.history.replaceState({}, '', url.toString());
      } else {
        window.history.pushState({}, '', url.toString());
      }
    },
    []
  );

  // Restore initial dossier/case state from URL on mount & listen to popstate
  useEffect(() => {
    const readFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const node = parseValidNode(params.get('dossier'));
      const slug = params.get('case');
      setOpenDossier(node);
      setOpenCaseSlug(node === 'projects' ? slug : null);
      if (node) {
        const targetT = getStopTargetT(node);
        scrollProgressRef.current = targetT;
        setActiveStop(node);
      }
    };
    readFromUrl();
    window.addEventListener('popstate', readFromUrl);
    return () => window.removeEventListener('popstate', readFromUrl);
  }, []);

  // Initialize Lenis + GSAP ScrollTrigger for 3D scroll-scrubbed board
  useEffect(() => {
    if (viewMode !== '3d' || !scrollTrackRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    const onLenisScroll = () => {
      ScrollTrigger.update();
    };
    lenis.on('scroll', onLenisScroll);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const trigger = ScrollTrigger.create({
      trigger: scrollTrackRef.current,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        scrollProgressRef.current = self.progress;

        // Magnetic soft-snap when user stops near a key stop
        if (snapTimerRef.current) clearTimeout(snapTimerRef.current);
        if (!isProgrammaticScrollRef.current && lenisRef.current) {
          snapTimerRef.current = setTimeout(() => {
            const nearest = getNearestStop(scrollProgressRef.current);
            if (nearest.shouldSnap && nearest.distance > 0.004) {
              const maxScroll = Math.max(
                1,
                document.documentElement.scrollHeight - window.innerHeight
              );
              isProgrammaticScrollRef.current = true;
              lenisRef.current?.scrollTo(nearest.targetT * maxScroll, {
                duration: 0.6,
                onComplete: () => {
                  isProgrammaticScrollRef.current = false;
                },
              });
            }
          }, 260);
        }
      },
    });

    // If URL initially opened a node, align scroll position cleanly
    if (scrollProgressRef.current > 0.001) {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      window.scrollTo({ top: scrollProgressRef.current * maxScroll });
    }

    return () => {
      if (snapTimerRef.current) clearTimeout(snapTimerRef.current);
      trigger.kill();
      gsap.ticker.remove(raf);
      lenis.off('scroll', onLenisScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [viewMode]);

  // Pause Lenis scroll whenever preloader or dossier overlay is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (!preloaderDone || openDossier !== null || viewMode === '2d') {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [preloaderDone, openDossier, viewMode]);

  const scrollToStop = useCallback((stopId: CameraStopId, onComplete?: () => void) => {
    const targetT = getStopTargetT(stopId);
    setActiveStop(stopId);
    if (typeof window === 'undefined') return;
    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
    const destY = targetT * maxScroll;

    if (snapTimerRef.current) clearTimeout(snapTimerRef.current);
    isProgrammaticScrollRef.current = true;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(destY, {
        duration: 0.95,
        onComplete: () => {
          isProgrammaticScrollRef.current = false;
          scrollProgressRef.current = targetT;
          onComplete?.();
        },
      });
    } else {
      scrollProgressRef.current = targetT;
      window.scrollTo({ top: destY, behavior: 'smooth' });
      setTimeout(() => {
        isProgrammaticScrollRef.current = false;
        onComplete?.();
      }, 650);
    }
  }, []);

  const handleOpenNode = useCallback(
    (nodeId: NodeId, caseSlug: string | null = null) => {
      p5Sfx.playSlash();
      setActiveStop(nodeId);
      setOpenDossier(nodeId);
      setOpenCaseSlug(nodeId === 'projects' ? caseSlug : null);
      syncUrl(nodeId, nodeId === 'projects' ? caseSlug : null);
    },
    [syncUrl]
  );

  const handleSelectBoardNode = useCallback(
    (nodeId: NodeId) => {
      if (activeStop === nodeId) {
        handleOpenNode(nodeId, null);
        return;
      }
      scrollToStop(nodeId, () => {
        handleOpenNode(nodeId, null);
      });
    },
    [activeStop, handleOpenNode, scrollToStop]
  );

  const handleCloseDossier = useCallback(() => {
    setOpenDossier(null);
    setOpenCaseSlug(null);
    syncUrl(null, null);
  }, [syncUrl]);

  const handleSwitchDossierNode = useCallback(
    (target: NodeId, caseSlug: string | null = null) => {
      setOpenDossier(target);
      setOpenCaseSlug(target === 'projects' ? caseSlug : null);
      setActiveStop(target);
      const targetT = getStopTargetT(target);
      scrollProgressRef.current = targetT;
      syncUrl(target, target === 'projects' ? caseSlug : null);
    },
    [syncUrl]
  );

  const handleSelectCase = useCallback(
    (slug: string | null) => {
      setOpenCaseSlug(slug);
      if (viewMode === '3d') {
        syncUrl('projects', slug);
      } else {
        syncUrl(slug ? 'projects' : null, slug, true);
      }
    },
    [syncUrl, viewMode]
  );

  const handleToggleSfx = useCallback(() => {
    const nextMuted = p5Sfx.toggleMute();
    setSfxMuted(nextMuted);
  }, []);

  const handleToggleViewMode = useCallback(() => {
    setViewMode((prev) => {
      const next = prev === '3d' ? '2d' : '3d';
      if (next === '2d') {
        setOpenDossier(null);
      }
      return next;
    });
  }, []);

  const handleSceneReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  return (
    <div className="relative bg-[#050505] text-white min-h-screen">
      {/* 3D Scroll-Scrubbed Detective Board Mode */}
      {viewMode === '3d' && (
        <>
          <div className="fixed inset-0 z-0 w-screen h-screen">
            <InvestigationBoardCanvas
              locale={locale}
              scrollProgressRef={scrollProgressRef}
              activeStop={activeStop}
              paused={!preloaderDone || openDossier !== null}
              freezeCanvas={preloaderDone && openDossier !== null}
              machineHudOpen={machineHudOpen}
              onActiveStopChange={setActiveStop}
              onSelectNode={handleSelectBoardNode}
              onSceneReady={handleSceneReady}
              onTriggerCallingCard={() => setCallingCardOpen(true)}
              onTriggerMachineHud={() => setMachineHudOpen((v) => !v)}
              onTriggerChibi={() => setChibiVisible(true)}
              onFallback2D={() => {
                setSceneReady(true);
                setPreloaderDone(true);
                setViewMode('2d');
              }}
            />
          </div>

          {/* Dedicated tall scroll container scrubbed by Lenis + GSAP ScrollTrigger */}
          <div
            ref={scrollTrackRef}
            aria-hidden="true"
            className="relative z-0 w-full h-[750vh] pointer-events-none"
          />
        </>
      )}

      {/* 2D Dossier Mode (Mobile shortcut & WebGL fallback) */}
      {viewMode === '2d' && (
        <Mobile2DDossierView
          locale={locale}
          selectedCaseSlug={openCaseSlug}
          onSelectCase={handleSelectCase}
          onSwitchTo3D={() => {
            p5Sfx.playSlash();
            setViewMode('3d');
          }}
        />
      )}

      {/* Minimalist 100% Monochrome Persona 5 HUD */}
      {preloaderDone && (
        <PersonaHud
          locale={locale}
          onToggleLocale={() => setLocale((l) => (l === 'en' ? 'id' : 'en'))}
          activeStop={activeStop}
          viewMode={viewMode}
          onToggleViewMode={handleToggleViewMode}
          sfxMuted={sfxMuted}
          onToggleSfx={handleToggleSfx}
          onJumpToStop={(stop) => scrollToStop(stop)}
          onOpenNode={(node) => handleOpenNode(node, null)}
        />
      )}

      {/* Persona 5 Monochrome Dossier Overlay (URL-synced, zero canvas reload) */}
      {viewMode === '3d' && (
        <DossierOverlay
          nodeId={openDossier}
          locale={locale}
          selectedCaseSlug={openCaseSlug}
          onClose={handleCloseDossier}
          onSwitchNode={handleSwitchDossierNode}
          onSelectCase={handleSelectCase}
        />
      )}

      {/* 5 Lightweight 3D Board Easter Eggs */}
      {preloaderDone && (
        <EasterEggsOverlay
          locale={locale}
          active3D={viewMode === '3d' && openDossier === null}
          callingCardOpen={callingCardOpen}
          machineHudOpen={machineHudOpen}
          chibiVisible={chibiVisible}
          onCloseCallingCard={() => setCallingCardOpen(false)}
          onToggleMachineHud={() => setMachineHudOpen((v) => !v)}
          onDismissChibi={() => setChibiVisible(false)}
          onOpenContact={(node) => handleOpenNode(node, null)}
          onTriggerCallingCard={() => setCallingCardOpen(true)}
          onTriggerChibi={() => setChibiVisible(true)}
        />
      )}

      {/* Chibi Preloader -> Diagonal Monochrome Slash Wipe */}
      {!preloaderDone && (
        <ChibiPreloader
          locale={locale}
          sceneReady={sceneReady}
          onComplete={() => setPreloaderDone(true)}
        />
      )}
    </div>
  );
}
