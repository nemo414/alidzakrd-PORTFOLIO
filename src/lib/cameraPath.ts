import * as THREE from 'three';
import type { CameraStopId, NodeId } from '@/data/portfolio';

export const BOARD_W = 11.2;
export const BOARD_H = 6.6;
export const BOARD_Z = 0;

export interface BoardNodeConfig {
  id: NodeId;
  position: [number, number, number];
  pinOffset: [number, number];
  rotationZ: number;
  width: number;
  height: number;
  stopT: number;
}

export const BOARD_NODES: Record<NodeId, BoardNodeConfig> = {
  profile: {
    id: 'profile',
    position: [0, 0.15, 0.14],
    pinOffset: [0, 1.02],
    rotationZ: -0.032,
    width: 1.88,
    height: 2.28,
    stopT: 0.14,
  },
  experience: {
    id: 'experience',
    position: [3.25, 1.65, 0.14],
    pinOffset: [0, 0.92],
    rotationZ: 0.048,
    width: 1.72,
    height: 2.08,
    stopT: 0.29,
  },
  projects: {
    id: 'projects',
    position: [-3.25, 1.65, 0.14],
    pinOffset: [0, 0.92],
    rotationZ: -0.052,
    width: 1.76,
    height: 2.12,
    stopT: 0.48,
  },
  research: {
    id: 'research',
    position: [3.15, -1.55, 0.14],
    pinOffset: [0, 0.9],
    rotationZ: -0.04,
    width: 1.72,
    height: 2.06,
    stopT: 0.67,
  },
  contact: {
    id: 'contact',
    position: [-3.15, -1.55, 0.14],
    pinOffset: [0, 0.9],
    rotationZ: 0.045,
    width: 1.72,
    height: 2.04,
    stopT: 0.86,
  },
};

export const NODE_ORDER: NodeId[] = [
  'profile',
  'experience',
  'projects',
  'research',
  'contact',
];

export const CAMERA_STOPS: { id: CameraStopId; t: number }[] = [
  { id: 'overview', t: 0.0 },
  { id: 'profile', t: 0.14 },
  { id: 'experience', t: 0.29 },
  { id: 'projects', t: 0.48 },
  { id: 'research', t: 0.67 },
  { id: 'contact', t: 0.86 },
  { id: 'finale', t: 1.0 },
];

export interface CameraKeyframe {
  t: number;
  pos: [number, number, number];
  lookAt: [number, number, number];
  fov: number;
}

const KEYFRAMES: CameraKeyframe[] = [
  // Opening overview — full board under warm spotlight
  { t: 0.0, pos: [0, 0.15, 9.65], lookAt: [0, 0.05, 0], fov: 42 },
  // Center subject — Hybrid Polaroid zoom-in
  { t: 0.14, pos: [0.05, 0.22, 3.65], lookAt: [0, 0.18, 0.14], fov: 38 },
  // Track red yarn diagonally toward top-right (experience)
  { t: 0.22, pos: [1.65, 1.12, 4.65], lookAt: [1.7, 1.05, 0.14], fov: 40 },
  // Top-right — Experience & Education
  { t: 0.29, pos: [3.15, 1.62, 3.45], lookAt: [3.25, 1.65, 0.14], fov: 38 },
  // Pull back across full center web
  { t: 0.38, pos: [0.25, 0.45, 7.6], lookAt: [0, 0.35, 0], fov: 42 },
  // Top-left — Project Case Files
  { t: 0.48, pos: [-3.18, 1.62, 3.45], lookAt: [-3.25, 1.65, 0.14], fov: 38 },
  // Pull back again to see board connections
  { t: 0.57, pos: [-0.25, 0.05, 7.75], lookAt: [0, 0.0, 0], fov: 42 },
  // Bottom-right — Research & Arsenal
  { t: 0.67, pos: [3.08, -1.5, 3.45], lookAt: [3.15, -1.55, 0.14], fov: 38 },
  // Pull back slightly lower center
  { t: 0.76, pos: [0.18, -0.35, 7.55], lookAt: [0, -0.25, 0], fov: 42 },
  // Bottom-left — Make Contact
  { t: 0.86, pos: [-3.08, -1.52, 3.45], lookAt: [-3.15, -1.55, 0.14], fov: 38 },
  // Finale full-board overview for free exploration
  { t: 1.0, pos: [0, 0.12, 9.75], lookAt: [0, 0.04, 0], fov: 42 },
];

const posCurve = new THREE.CatmullRomCurve3(
  KEYFRAMES.map((k) => new THREE.Vector3(...k.pos)),
  false,
  'catmullrom',
  0.42
);

const lookCurve = new THREE.CatmullRomCurve3(
  KEYFRAMES.map((k) => new THREE.Vector3(...k.lookAt)),
  false,
  'catmullrom',
  0.42
);

// Map normalized scroll progress t -> spline u linearly across keyframe stops
function tToSplineU(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  const lastIdx = KEYFRAMES.length - 1;
  for (let i = 0; i < lastIdx; i++) {
    const a = KEYFRAMES[i];
    const b = KEYFRAMES[i + 1];
    if (clamped >= a.t && clamped <= b.t) {
      const local = (clamped - a.t) / (b.t - a.t);
      const eased = local * local * (3 - 2 * local);
      return (i + eased) / lastIdx;
    }
  }
  return 1;
}

function interpolateFov(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  for (let i = 0; i < KEYFRAMES.length - 1; i++) {
    const a = KEYFRAMES[i];
    const b = KEYFRAMES[i + 1];
    if (clamped >= a.t && clamped <= b.t) {
      const local = (clamped - a.t) / (b.t - a.t);
      const eased = local * local * (3 - 2 * local);
      return a.fov + (b.fov - a.fov) * eased;
    }
  }
  return KEYFRAMES[KEYFRAMES.length - 1].fov;
}

export function sampleCameraRig(
  t: number,
  aspect: number,
  outPos = new THREE.Vector3(),
  outLook = new THREE.Vector3()
): { position: THREE.Vector3; lookAt: THREE.Vector3; fov: number } {
  const u = tToSplineU(t);
  posCurve.getPoint(u, outPos);
  lookCurve.getPoint(u, outLook);
  let fov = interpolateFov(t);

  // Portrait / narrow viewport adaptation: pull camera back so cards & overview stay readable
  if (aspect < 1.0) {
    const factor = THREE.MathUtils.clamp(1.0 / Math.max(aspect, 0.45), 1.15, 2.05);
    const dir = outPos.clone().sub(outLook);
    const overviewBoost = t < 0.08 || t > 0.92 ? 1.18 : 1.0;
    dir.multiplyScalar(1 + (factor - 1) * 0.72 * overviewBoost);
    outPos.copy(outLook).add(dir);
    fov = Math.min(54, fov + (factor - 1) * 7.5);
  } else if (aspect < 1.35) {
    const boost = 1 + (1.35 - aspect) * 0.42;
    const dir = outPos.clone().sub(outLook).multiplyScalar(boost);
    outPos.copy(outLook).add(dir);
  }

  return { position: outPos, lookAt: outLook, fov };
}

export function getNearestStop(t: number): {
  id: CameraStopId;
  targetT: number;
  distance: number;
  shouldSnap: boolean;
} {
  let nearest = CAMERA_STOPS[0];
  let minDist = Math.abs(t - nearest.t);
  for (const stop of CAMERA_STOPS) {
    const d = Math.abs(t - stop.t);
    if (d < minDist) {
      minDist = d;
      nearest = stop;
    }
  }
  return {
    id: nearest.id,
    targetT: nearest.t,
    distance: minDist,
    shouldSnap: minDist <= 0.045,
  };
}

export function getStopTargetT(stopId: CameraStopId): number {
  return CAMERA_STOPS.find((s) => s.id === stopId)?.t ?? 0;
}

export function getPinWorldPosition(nodeId: NodeId): [number, number, number] {
  const n = BOARD_NODES[nodeId];
  const cos = Math.cos(n.rotationZ);
  const sin = Math.sin(n.rotationZ);
  const px = n.pinOffset[0] * cos - n.pinOffset[1] * sin;
  const py = n.pinOffset[0] * sin + n.pinOffset[1] * cos;
  return [n.position[0] + px, n.position[1] + py, n.position[2] + 0.045];
}
