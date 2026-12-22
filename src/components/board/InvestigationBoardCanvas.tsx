'use client';

import React, {
  Component,
  Suspense,
  useEffect,
  useRef,
  useState,
  type MutableRefObject,
} from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { CameraStopId, Locale, NodeId } from '@/data/portfolio';
import { getNearestStop, sampleCameraRig } from '@/lib/cameraPath';
import { BoardStrings } from './BoardStrings';
import { CenterHybridPortrait } from './CenterHybridPortrait';
import { DetectiveAtmosphere } from './DetectiveAtmosphere';
import { EvidenceNodes } from './EvidenceNodes';

interface WebGLErrorBoundaryProps {
  onFallback2D: () => void;
  locale: Locale;
  children: React.ReactNode;
}

class WebGLErrorBoundary extends Component<
  WebGLErrorBoundaryProps,
  { hasError: boolean }
> {
  constructor(props: WebGLErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full flex flex-col items-center justify-center bg-[#050505] text-white px-6 text-center gap-4">
          <div className="bg-white text-black px-3 py-1 p5-skew-box font-mono text-xs font-black tracking-widest">
            {this.props.locale === 'en' ? 'WEBGL UNAVAILABLE' : 'WEBGL TIDAK TERSEDIA'}
          </div>
          <p className="max-w-md text-sm text-neutral-300">
            {this.props.locale === 'en'
              ? 'Your browser could not initialize the 3D investigation board. Open the full Black & White 2D Portfolio mode instead.'
              : 'Browser tidak dapat menjalankan papan investigasi 3D. Buka mode Portfolio 2D lengkap sebagai gantinya.'}
          </p>
          <button
            onClick={this.props.onFallback2D}
            className="bg-white text-black px-5 py-2.5 p5-skew-box font-mono text-xs font-black tracking-wider uppercase cursor-pointer"
          >
            {this.props.locale === 'en' ? 'OPEN 2D PORTFOLIO ›' : 'BUKA PORTFOLIO 2D ›'}
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

function CameraRailController({
  scrollProgressRef,
  activeStopRef,
  onActiveStopChange,
  paused,
}: {
  scrollProgressRef: MutableRefObject<number>;
  activeStopRef: MutableRefObject<CameraStopId>;
  onActiveStopChange: (stop: CameraStopId) => void;
  paused: boolean;
}) {
  const targetPos = useRef(new THREE.Vector3(0, 0.15, 9.65));
  const targetLook = useRef(new THREE.Vector3(0, 0.05, 0));
  const currentLook = useRef(new THREE.Vector3(0, 0.05, 0));
  const smoothT = useRef(0);
  const initialized = useRef(false);

  useFrame((state, rawDelta) => {
    const cam = state.camera;
    const dt = Math.min(rawDelta, 0.05);
    const aspect = state.size.width / Math.max(1, state.size.height);

    // Smooth scroll progress scrubbing
    smoothT.current = THREE.MathUtils.lerp(
      smoothT.current,
      scrollProgressRef.current,
      1 - Math.exp(-dt * 9)
    );

    const rig = sampleCameraRig(
      smoothT.current,
      aspect,
      targetPos.current,
      targetLook.current
    );

    // Subtle mouse parallax (only when board is interactive)
    const px = paused ? 0 : state.pointer.x * 0.24;
    const py = paused ? 0 : state.pointer.y * 0.14;
    rig.position.x += px;
    rig.position.y += py;

    if (!initialized.current) {
      cam.position.copy(rig.position);
      currentLook.current.copy(rig.lookAt);
      if (cam instanceof THREE.PerspectiveCamera) {
        cam.fov = rig.fov;
        cam.updateProjectionMatrix();
      }
      cam.lookAt(currentLook.current);
      initialized.current = true;
      return;
    }

    const alpha = 1 - Math.exp(-dt * 7.5);
    cam.position.lerp(rig.position, alpha);
    currentLook.current.lerp(rig.lookAt, alpha);
    cam.lookAt(currentLook.current);

    if (cam instanceof THREE.PerspectiveCamera) {
      if (Math.abs(cam.fov - rig.fov) > 0.02) {
        cam.fov = THREE.MathUtils.lerp(cam.fov, rig.fov, alpha);
        cam.updateProjectionMatrix();
      }
    }

    const nearest = getNearestStop(smoothT.current);
    const nextStop: CameraStopId =
      smoothT.current >= 0.94
        ? 'finale'
        : smoothT.current <= 0.06
          ? 'overview'
          : nearest.distance <= 0.058
            ? nearest.id
            : 'overview';
    if (nextStop !== activeStopRef.current) {
      activeStopRef.current = nextStop;
      onActiveStopChange(nextStop);
    }
  });

  return null;
}

export default function InvestigationBoardCanvas({
  locale,
  scrollProgressRef,
  activeStop,
  paused,
  freezeCanvas,
  machineHudOpen = false,
  onActiveStopChange,
  onSelectNode,
  onSceneReady,
  onFallback2D,
  onTriggerCallingCard,
  onTriggerMachineHud,
  onTriggerChibi,
}: {
  locale: Locale;
  scrollProgressRef: MutableRefObject<number>;
  activeStop: CameraStopId;
  paused: boolean;
  freezeCanvas: boolean;
  machineHudOpen?: boolean;
  onActiveStopChange: (stop: CameraStopId) => void;
  onSelectNode: (nodeId: NodeId) => void;
  onSceneReady: () => void;
  onFallback2D: () => void;
  onTriggerCallingCard?: () => void;
  onTriggerMachineHud?: () => void;
  onTriggerChibi?: () => void;
}) {
  const [hoveredNode, setHoveredNode] = useState<NodeId | null>(null);
  const activeStopRef = useRef<CameraStopId>(activeStop);
  useEffect(() => {
    activeStopRef.current = activeStop;
  }, [activeStop]);

  const activeNode: NodeId | null =
    activeStop !== 'overview' && activeStop !== 'finale' ? activeStop : null;

  return (
    <WebGLErrorBoundary locale={locale} onFallback2D={onFallback2D}>
      <Canvas
        shadows
        frameloop={freezeCanvas ? 'never' : 'always'}
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.15, 9.65], fov: 42, near: 0.1, far: 60 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        onCreated={() => {
          onSceneReady();
        }}
        className="w-full h-full"
      >
        <color attach="background" args={['#080706']} />
        <fog attach="fog" args={['#080706', 12, 26]} />

        <CameraRailController
          scrollProgressRef={scrollProgressRef}
          activeStopRef={activeStopRef}
          onActiveStopChange={onActiveStopChange}
          paused={paused}
        />

        <DetectiveAtmosphere
          onTriggerMachineHud={onTriggerMachineHud}
          onTriggerChibi={onTriggerChibi}
        />

        <BoardStrings activeNode={activeNode} hoveredNode={hoveredNode} />

        <Suspense fallback={null}>
          <CenterHybridPortrait
            locale={locale}
            isActive={activeNode === 'profile'}
            machineHudOpen={machineHudOpen}
            onSelect={() => onSelectNode('profile')}
            onTriggerCallingCard={onTriggerCallingCard}
          />
        </Suspense>

        <EvidenceNodes
          locale={locale}
          activeNode={activeNode}
          onHoverNode={setHoveredNode}
          onSelectNode={onSelectNode}
        />
      </Canvas>
    </WebGLErrorBoundary>
  );
}
