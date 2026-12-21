'use client';

import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import type { NodeId } from '@/data/portfolio';
import { getPinWorldPosition } from '@/lib/cameraPath';

interface YarnSpec {
  key: string;
  targetNode: Exclude<NodeId, 'profile'>;
  start: [number, number, number];
  sag: number;
  behindCenter?: boolean;
}

// Perimeter cross-threads strictly around the outer board so NO thread crosses Ali's center Polaroid
const CROSS_THREADS: { a: [number, number, number]; b: [number, number, number]; sag: number }[] = [
  // Top span above center Polaroid
  { a: [-3.25, 2.57, 0.085], b: [3.25, 2.57, 0.085], sag: 0.18 },
  // Bottom span below center Polaroid
  { a: [-3.15, -0.65, 0.085], b: [3.15, -0.65, 0.085], sag: 1.95 },
  // Left vertical span
  { a: [-3.25, 2.57, 0.085], b: [-3.15, -0.65, 0.085], sag: 0.08 },
  // Right vertical span
  { a: [3.25, 2.57, 0.085], b: [3.15, -0.65, 0.085], sag: 0.08 },
];

function YarnStrand({
  start,
  end,
  sag,
  radius,
  highlighted,
  subtle = false,
  behindCenter = false,
}: {
  start: [number, number, number];
  end: [number, number, number];
  sag: number;
  radius: number;
  highlighted: boolean;
  subtle?: boolean;
  behindCenter?: boolean;
}) {
  const geometry = useMemo(() => {
    const s = new THREE.Vector3(...start);
    const e = new THREE.Vector3(...end);
    const mid = s.clone().add(e).multiplyScalar(0.5);
    mid.y -= sag;
    mid.z = behindCenter ? 0.055 : subtle ? 0.085 : mid.z + 0.04;
    const curve = new THREE.QuadraticBezierCurve3(s, mid, e);
    return new THREE.TubeGeometry(curve, 28, radius, 8, false);
  }, [start, end, sag, radius, subtle, behindCenter]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  // Physical dark red yarn lives EXCLUSIVELY on the natural 3D detective board
  const baseColor = subtle ? '#6f1916' : highlighted ? '#b82a25' : '#8f1f1b';
  const emissive = highlighted ? '#4a110f' : '#000000';

  return (
    <mesh geometry={geometry} castShadow>
      <meshStandardMaterial
        color={baseColor}
        emissive={emissive}
        emissiveIntensity={highlighted ? 0.55 : 0}
        roughness={0.82}
        metalness={0.04}
      />
    </mesh>
  );
}

export function BoardStrings({
  activeNode,
  hoveredNode,
}: {
  activeNode: NodeId | null;
  hoveredNode: NodeId | null;
}) {
  const primaryStrands = useMemo(() => {
    const centerPin = getPinWorldPosition('profile');
    const specs: YarnSpec[] = [
      // Upper yarns connect directly from top push-pin cleanly outward (never touching face)
      { key: 'experience', targetNode: 'experience', start: centerPin, sag: 0.24 },
      { key: 'projects', targetNode: 'projects', start: centerPin, sag: 0.22 },
      // Lower yarns emerge cleanly from BEHIND the center Polaroid so zero yarn crosses the face
      {
        key: 'research',
        targetNode: 'research',
        start: [0.55, -0.35, 0.045],
        sag: 0.22,
        behindCenter: true,
      },
      {
        key: 'contact',
        targetNode: 'contact',
        start: [-0.55, -0.35, 0.045],
        sag: 0.22,
        behindCenter: true,
      },
    ];
    return specs.map((spec) => ({
      ...spec,
      endPin: getPinWorldPosition(spec.targetNode),
    }));
  }, []);

  return (
    <group>
      {primaryStrands.map((strand) => {
        const isHot =
          hoveredNode === strand.targetNode ||
          activeNode === strand.targetNode ||
          hoveredNode === 'profile';
        return (
          <YarnStrand
            key={strand.key}
            start={strand.start}
            end={strand.endPin}
            sag={strand.sag}
            radius={isHot ? 0.022 : 0.017}
            highlighted={isHot}
            behindCenter={strand.behindCenter}
          />
        );
      })}
      {CROSS_THREADS.map((ct, idx) => (
        <YarnStrand
          key={`cross-${idx}`}
          start={ct.a}
          end={ct.b}
          sag={ct.sag}
          radius={0.01}
          highlighted={false}
          subtle
        />
      ))}
    </group>
  );
}
