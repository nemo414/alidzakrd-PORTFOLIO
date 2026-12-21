'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Html } from '@react-three/drei';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { NODE_LABELS, type Locale, type NodeId } from '@/data/portfolio';
import { BOARD_NODES } from '@/lib/cameraPath';
import { p5Sfx } from '@/lib/sfx';
import { createEvidenceCardTexture } from '@/lib/textures';

const SATELLITE_IDS: Exclude<NodeId, 'profile'>[] = [
  'experience',
  'projects',
  'research',
  'contact',
];

function EvidenceCardMesh({
  nodeId,
  locale,
  isActive,
  onHoverChange,
  onSelect,
}: {
  nodeId: Exclude<NodeId, 'profile'>;
  locale: Locale;
  isActive: boolean;
  onHoverChange: (hovered: boolean) => void;
  onSelect: () => void;
}) {
  const cfg = BOARD_NODES[nodeId];
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  const cardTexture = useMemo(
    () => createEvidenceCardTexture(nodeId, locale),
    [nodeId, locale]
  );

  useEffect(() => {
    return () => {
      cardTexture.dispose();
    };
  }, [cardTexture]);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    if (!groupRef.current) return;
    const targetZ = cfg.position[2] + (hovered ? 0.16 : isActive ? 0.09 : 0);
    const targetScale = hovered ? 1.05 : isActive ? 1.02 : 1.0;
    groupRef.current.position.z = THREE.MathUtils.lerp(
      groupRef.current.position.z,
      targetZ,
      1 - Math.exp(-delta * 8.5)
    );
    groupRef.current.scale.setScalar(
      THREE.MathUtils.lerp(
        groupRef.current.scale.x,
        targetScale,
        1 - Math.exp(-delta * 8.5)
      )
    );
  });

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    p5Sfx.playClick();
    onSelect();
  };

  const showRibbon = hovered || isActive;

  return (
    <group
      ref={groupRef}
      position={[cfg.position[0], cfg.position[1], cfg.position[2]]}
      rotation={[0, 0, cfg.rotationZ]}
      onPointerOver={(e) => {
        e.stopPropagation();
        if (!hovered) p5Sfx.playHover();
        setHovered(true);
        onHoverChange(true);
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        setHovered(false);
        onHoverChange(false);
      }}
      onClick={handleClick}
    >
      {/* Card shadow plane */}
      <mesh position={[0.055, -0.055, -0.09]}>
        <planeGeometry args={[cfg.width + 0.03, cfg.height + 0.03]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.42} />
      </mesh>

      {/* Thick card backing */}
      <mesh castShadow receiveShadow position={[0, 0, -0.018]}>
        <boxGeometry args={[cfg.width, cfg.height, 0.03]} />
        <meshStandardMaterial color="#e8e1d5" roughness={0.9} metalness={0.01} />
      </mesh>

      {/* Printed evidence front face */}
      <mesh position={[0, 0, 0.001]}>
        <planeGeometry args={[cfg.width - 0.02, cfg.height - 0.02]} />
        <meshStandardMaterial map={cardTexture} roughness={0.86} metalness={0.02} />
      </mesh>

      {/* Metallic push-pin */}
      <group position={[cfg.pinOffset[0], cfg.pinOffset[1], 0.032]}>
        <mesh castShadow rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.058, 0.068, 0.048, 18]} />
          <meshStandardMaterial color="#c4c4c4" metalness={0.84} roughness={0.28} />
        </mesh>
        <mesh castShadow position={[0, 0, 0.03]}>
          <sphereGeometry args={[0.062, 18, 14]} />
          <meshStandardMaterial color="#ececec" metalness={0.78} roughness={0.22} />
        </mesh>
      </group>

      {/* 100% Black & White Persona 5 Callout Ribbon */}
      {showRibbon && (
        <Html
          center
          position={[0, -cfg.height / 2 - 0.14, 0.12]}
          distanceFactor={5.2}
          style={{ pointerEvents: 'none' }}
        >
          <div className="p-[2px] bg-white p5-skew-box shadow-[4px_4px_0_#000] select-none">
            <div className="bg-black text-white px-3.5 py-1 p5-skew-box font-mono text-[11px] font-black tracking-[0.1em] whitespace-nowrap uppercase">
              {NODE_LABELS[nodeId].ribbon[locale]}
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}

export function EvidenceNodes({
  locale,
  activeNode,
  onHoverNode,
  onSelectNode,
}: {
  locale: Locale;
  activeNode: NodeId | null;
  onHoverNode: (nodeId: NodeId | null) => void;
  onSelectNode: (nodeId: NodeId) => void;
}) {
  const [anyHovered, setAnyHovered] = useState(false);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.body.style.cursor = anyHovered ? 'pointer' : '';
    return () => {
      document.body.style.cursor = '';
    };
  }, [anyHovered]);

  return (
    <group>
      {SATELLITE_IDS.map((id) => (
        <EvidenceCardMesh
          key={id}
          nodeId={id}
          locale={locale}
          isActive={activeNode === id}
          onHoverChange={(isHov) => {
            setAnyHovered(isHov);
            onHoverNode(isHov ? id : null);
          }}
          onSelect={() => onSelectNode(id)}
        />
      ))}
    </group>
  );
}
