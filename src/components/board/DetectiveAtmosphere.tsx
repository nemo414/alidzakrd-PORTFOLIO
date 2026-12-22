'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { BOARD_H, BOARD_W, BOARD_Z } from '@/lib/cameraPath';
import {
  createBackgroundClippingTexture,
  createCorkboardTextures,
  createStickyBackTexture,
  createStickyNoteTexture,
  createWoodFrameTexture,
  type StickyVariant,
} from '@/lib/textures';
import { p5Sfx } from '@/lib/sfx';

const STICKY_SPECS: {
  variant: StickyVariant;
  pos: [number, number, number];
  rot: number;
  scale: number;
}[] = [
  { variant: 'amm', pos: [-1.45, 2.15, 0.08], rot: -0.09, scale: 0.96 },
  { variant: 'pln', pos: [1.62, 2.08, 0.08], rot: 0.08, scale: 0.92 },
  { variant: 'benford', pos: [1.55, -2.02, 0.08], rot: -0.06, scale: 0.98 },
  { variant: 'lob', pos: [-1.62, -2.06, 0.08], rot: 0.07, scale: 0.96 },
  { variant: 'unsri', pos: [-0.02, -2.28, 0.08], rot: -0.03, scale: 0.88 },
];

const CLIPPING_SPECS: {
  variant: number;
  pos: [number, number, number];
  rot: number;
  w: number;
  h: number;
}[] = [
  { variant: 0, pos: [-4.55, -0.02, 0.045], rot: -0.08, w: 1.55, h: 1.2 },
  { variant: 1, pos: [4.58, 0.08, 0.045], rot: 0.06, w: 1.5, h: 1.15 },
  { variant: 1, pos: [0.02, 2.24, 0.045], rot: -0.03, w: 1.48, h: 1.1 },
];

function DustMotes() {
  const pointsRef = useRef<THREE.Points>(null);

  const { geometry, speeds } = useMemo(() => {
    const count = 170;
    const positions = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    let seed = 1337;
    const nextRand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (nextRand() - 0.5) * 11.5;
      positions[i * 3 + 1] = (nextRand() - 0.5) * 6.8;
      positions[i * 3 + 2] = 0.6 + nextRand() * 4.5;
      vel[i * 3] = (nextRand() - 0.5) * 0.08;
      vel[i * 3 + 1] = 0.03 + nextRand() * 0.06;
      vel[i * 3 + 2] = (nextRand() - 0.5) * 0.04;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return { geometry: geo, speeds: vel };
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((_, rawDelta) => {
    if (!pointsRef.current) return;
    const dt = Math.min(rawDelta, 0.05);
    const posAttr = pointsRef.current.geometry.getAttribute(
      'position'
    ) as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;
    for (let i = 0; i < arr.length; i += 3) {
      arr[i] += speeds[i] * dt;
      arr[i + 1] += speeds[i + 1] * dt;
      arr[i + 2] += speeds[i + 2] * dt;
      if (arr[i + 1] > 3.6) arr[i + 1] = -3.4;
      if (arr[i] > 6.0) arr[i] = -6.0;
      if (arr[i] < -6.0) arr[i] = 6.0;
    }
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        color="#ffe8c2"
        size={0.035}
        transparent
        opacity={0.42}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

const CONE_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const CONE_FRAG = /* glsl */ `
  varying vec2 vUv;
  void main() {
    float vertical = smoothstep(0.0, 0.35, vUv.y) * smoothstep(1.0, 0.5, vUv.y);
    float alpha = vertical * 0.095;
    gl_FragColor = vec4(1.0, 0.89, 0.72, alpha);
  }
`;

function FlippableStickyNote({
  spec,
  frontMap,
  backMap,
  onAnyFlip,
}: {
  spec: (typeof STICKY_SPECS)[number];
  frontMap: THREE.CanvasTexture;
  backMap: THREE.CanvasTexture;
  onAnyFlip: () => void;
}) {
  const [flipped, setFlipped] = useState(false);
  const [hovered, setHovered] = useState(false);
  const pivotRef = useRef<THREE.Group>(null);

  useFrame((_, rawDelta) => {
    if (!pivotRef.current) return;
    const dt = Math.min(rawDelta, 0.05);
    const targetRotY = flipped ? Math.PI : 0;
    const targetZ = flipped ? 0.16 : hovered ? 0.06 : 0;
    pivotRef.current.rotation.y = THREE.MathUtils.lerp(
      pivotRef.current.rotation.y,
      targetRotY,
      1 - Math.exp(-dt * 9)
    );
    pivotRef.current.position.z = THREE.MathUtils.lerp(
      pivotRef.current.position.z,
      targetZ,
      1 - Math.exp(-dt * 10)
    );
  });

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    p5Sfx.playClick();
    setFlipped((v) => !v);
    onAnyFlip();
  };

  return (
    <group
      position={spec.pos}
      rotation={[0, 0, spec.rot]}
      scale={spec.scale}
      onClick={handleClick}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        if (typeof document !== 'undefined') document.body.style.cursor = 'pointer';
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        setHovered(false);
        if (typeof document !== 'undefined') document.body.style.cursor = '';
      }}
    >
      <mesh position={[0.035, -0.04, -0.02]}>
        <planeGeometry args={[0.98, 0.98]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.34} />
      </mesh>

      <group ref={pivotRef}>
        {/* Front face */}
        <mesh castShadow receiveShadow>
          <planeGeometry args={[0.96, 0.96]} />
          <meshStandardMaterial
            map={frontMap}
            roughness={0.9}
            metalness={0.01}
          />
        </mesh>
        {/* Back face (Secret Note) */}
        <mesh rotation={[0, Math.PI, 0]} position={[0, 0, -0.002]}>
          <planeGeometry args={[0.96, 0.96]} />
          <meshStandardMaterial
            map={backMap}
            roughness={0.85}
            metalness={0.04}
          />
        </mesh>
      </group>

      <mesh position={[0, 0.38, 0.03]}>
        <sphereGeometry args={[0.038, 12, 10]} />
        <meshStandardMaterial color="#d4d4d4" metalness={0.8} roughness={0.25} />
      </mesh>
    </group>
  );
}

export function DetectiveAtmosphere({
  onTriggerMachineHud,
  onTriggerChibi,
}: {
  onTriggerMachineHud?: () => void;
  onTriggerChibi?: () => void;
}) {
  const spotTarget = useMemo(() => new THREE.Object3D(), []);
  const spotRef = useRef<THREE.SpotLight>(null);
  const lampRef = useRef<THREE.Group>(null);
  const [lampSwinging, setLampSwinging] = useState(false);
  const flickerTimeRef = useRef(0);
  const stickyClicksRef = useRef(0);

  const cork = useMemo(() => createCorkboardTextures(), []);
  const wood = useMemo(() => createWoodFrameTexture(), []);
  const stickyTextures = useMemo(() => {
    const out = {} as Record<StickyVariant, THREE.CanvasTexture>;
    for (const s of STICKY_SPECS) {
      out[s.variant] = createStickyNoteTexture(s.variant);
    }
    return out;
  }, []);
  const stickyBackTextures = useMemo(() => {
    const out = {} as Record<StickyVariant, THREE.CanvasTexture>;
    for (const s of STICKY_SPECS) {
      out[s.variant] = createStickyBackTexture(s.variant);
    }
    return out;
  }, []);
  const clipTextures = useMemo(
    () => [createBackgroundClippingTexture(0), createBackgroundClippingTexture(1)],
    []
  );

  useEffect(() => {
    if (spotRef.current) {
      spotTarget.position.set(0, 0.1, 0);
      spotRef.current.target = spotTarget;
    }
  }, [spotTarget]);

  useEffect(() => {
    return () => {
      cork.map.dispose();
      cork.bumpMap.dispose();
      wood.dispose();
      Object.values(stickyTextures).forEach((t) => t.dispose());
      Object.values(stickyBackTextures).forEach((t) => t.dispose());
      clipTextures.forEach((t) => t.dispose());
    };
  }, [cork, wood, stickyTextures, stickyBackTextures, clipTextures]);

  // Easter Egg #1: Interrogation pendant lamp flicker & gentle sway
  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;
    if (flickerTimeRef.current > 0) {
      flickerTimeRef.current = Math.max(0, flickerTimeRef.current - dt);
    }

    if (lampRef.current) {
      const targetRotZ = lampSwinging ? Math.sin(t * 2.15) * 0.14 : 0;
      lampRef.current.rotation.z = THREE.MathUtils.lerp(
        lampRef.current.rotation.z,
        targetRotZ,
        1 - Math.exp(-dt * 6)
      );
    }

    if (spotRef.current) {
      const baseIntensity = lampSwinging ? 115 : 95;
      const flicker =
        flickerTimeRef.current > 0
          ? Math.sin(flickerTimeRef.current * 65) > 0
            ? 20
            : baseIntensity
          : baseIntensity;
      spotRef.current.intensity = flicker;
      const targetObj = spotRef.current.target;
      targetObj.position.x = THREE.MathUtils.lerp(
        targetObj.position.x,
        lampSwinging ? Math.sin(t * 2.15) * 1.15 : 0,
        1 - Math.exp(-dt * 6)
      );
    }
  });

  const handleToggleLamp = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    p5Sfx.playClick();
    flickerTimeRef.current = 0.36;
    setLampSwinging((v) => !v);
  };

  const handleStickyFlip = () => {
    stickyClicksRef.current += 1;
    if (stickyClicksRef.current === 3) {
      stickyClicksRef.current = 0;
      onTriggerMachineHud?.();
    }
  };

  const frameT = 0.28;
  const frameD = 0.24;

  return (
    <group>
      {/* Dim investigative room back wall */}
      <mesh position={[0, 0, -0.45]} receiveShadow>
        <planeGeometry args={[28, 18]} />
        <meshStandardMaterial color="#12100e" roughness={0.96} metalness={0.02} />
      </mesh>

      {/* Main natural corkboard surface */}
      <mesh position={[0, 0, BOARD_Z]} receiveShadow>
        <planeGeometry args={[BOARD_W, BOARD_H]} />
        <meshStandardMaterial
          map={cork.map}
          bumpMap={cork.bumpMap}
          bumpScale={0.04}
          roughness={0.94}
          metalness={0.02}
        />
      </mesh>

      {/* Dark walnut wood frame */}
      <group position={[0, 0, BOARD_Z + 0.06]}>
        {/* Top */}
        <mesh castShadow receiveShadow position={[0, BOARD_H / 2 + frameT / 2, 0]}>
          <boxGeometry args={[BOARD_W + frameT * 2, frameT, frameD]} />
          <meshStandardMaterial map={wood} roughness={0.72} metalness={0.08} />
        </mesh>
        {/* Bottom */}
        <mesh
          castShadow
          receiveShadow
          position={[0, -BOARD_H / 2 - frameT / 2, 0]}
          onClick={(e) => {
            e.stopPropagation();
            if (e.point.x > 2.2) {
              p5Sfx.playClick();
              onTriggerChibi?.();
            }
          }}
        >
          <boxGeometry args={[BOARD_W + frameT * 2, frameT, frameD]} />
          <meshStandardMaterial map={wood} roughness={0.72} metalness={0.08} />
        </mesh>
        {/* Left */}
        <mesh castShadow receiveShadow position={[-BOARD_W / 2 - frameT / 2, 0, 0]}>
          <boxGeometry args={[frameT, BOARD_H, frameD]} />
          <meshStandardMaterial map={wood} roughness={0.72} metalness={0.08} />
        </mesh>
        {/* Right */}
        <mesh castShadow receiveShadow position={[BOARD_W / 2 + frameT / 2, 0, 0]}>
          <boxGeometry args={[frameT, BOARD_H, frameD]} />
          <meshStandardMaterial map={wood} roughness={0.72} metalness={0.08} />
        </mesh>
      </group>

      {/* Subtle dark wooden desk edge below the board */}
      <mesh position={[0, -BOARD_H / 2 - 0.85, 0.85]} receiveShadow>
        <boxGeometry args={[18, 0.28, 2.2]} />
        <meshStandardMaterial color="#1d140e" roughness={0.85} metalness={0.08} />
      </mesh>

      {/* Background clippings pinned behind main nodes */}
      {CLIPPING_SPECS.map((c, idx) => (
        <group
          key={`clip-${idx}`}
          position={c.pos}
          rotation={[0, 0, c.rot]}
        >
          <mesh position={[0.03, -0.03, -0.015]}>
            <planeGeometry args={[c.w, c.h]} />
            <meshBasicMaterial color="#000000" transparent opacity={0.28} />
          </mesh>
          <mesh receiveShadow>
            <planeGeometry args={[c.w, c.h]} />
            <meshStandardMaterial
              map={clipTextures[c.variant]}
              roughness={0.92}
              metalness={0.01}
            />
          </mesh>
          <mesh position={[0, c.h / 2 - 0.08, 0.025]}>
            <sphereGeometry args={[0.04, 12, 10]} />
            <meshStandardMaterial color="#9e9e9e" metalness={0.7} roughness={0.3} />
          </mesh>
        </group>
      ))}

      {/* Interactive Flippable Sticky Notes (Easter Egg #5 + 3x triggers Machine HUD) */}
      {STICKY_SPECS.map((s) => (
        <FlippableStickyNote
          key={s.variant}
          spec={s}
          frontMap={stickyTextures[s.variant]}
          backMap={stickyBackTextures[s.variant]}
          onAnyFlip={handleStickyFlip}
        />
      ))}

      {/* Overhead detective pendant lamp fixture (Clickable Easter Egg #1 on shade/bulb only) */}
      <group ref={lampRef} position={[0, 4.35, 2.2]}>
        <mesh position={[0, 1.35, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 2.6, 8]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.4} />
        </mesh>
        <mesh
          rotation={[0.35, 0, 0]}
          onClick={handleToggleLamp}
          onPointerOver={(e) => {
            e.stopPropagation();
            if (typeof document !== 'undefined') document.body.style.cursor = 'pointer';
          }}
          onPointerOut={(e) => {
            e.stopPropagation();
            if (typeof document !== 'undefined') document.body.style.cursor = '';
          }}
        >
          <coneGeometry args={[0.62, 0.42, 24, 1, true]} />
          <meshStandardMaterial
            color="#222222"
            metalness={0.75}
            roughness={0.35}
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh
          position={[0, -0.08, -0.02]}
          onClick={handleToggleLamp}
          onPointerOver={(e) => {
            e.stopPropagation();
            if (typeof document !== 'undefined') document.body.style.cursor = 'pointer';
          }}
          onPointerOut={(e) => {
            e.stopPropagation();
            if (typeof document !== 'undefined') document.body.style.cursor = '';
          }}
        >
          <sphereGeometry args={[0.12, 14, 12]} />
          <meshBasicMaterial color="#ffebd1" />
        </mesh>
        {/* Soft volumetric light cone (raycast disabled so clicks pass through to board) */}
        <mesh
          position={[0, -2.55, -1.05]}
          rotation={[0.34, 0, 0]}
          raycast={() => null}
        >
          <coneGeometry args={[4.4, 5.8, 32, 1, true]} />
          <shaderMaterial
            vertexShader={CONE_VERT}
            fragmentShader={CONE_FRAG}
            transparent
            depthWrite={false}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      </group>

      {/* Primary lighting rig */}
      <primitive object={spotTarget} />
      <spotLight
        ref={spotRef}
        position={[0, 4.2, 4.8]}
        intensity={95}
        angle={0.96}
        penumbra={0.68}
        distance={22}
        decay={1.45}
        color="#ffdfae"
        castShadow
        shadow-mapSize={[512, 512]}
        shadow-bias={-0.0005}
      />
      {/* Gentle front ambient & cool rim fill so every card stays crisply legible */}
      <ambientLight intensity={0.48} color="#ece4d6" />
      <directionalLight position={[-5, 3, 6]} intensity={0.55} color="#dbe2ea" />
      <directionalLight position={[5, -2, 5]} intensity={0.38} color="#ffe3bd" />

      <DustMotes />
    </group>
  );
}
