'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Html, useTexture } from '@react-three/drei';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { NODE_LABELS, type Locale } from '@/data/portfolio';
import { BOARD_NODES } from '@/lib/cameraPath';
import { p5Sfx } from '@/lib/sfx';

const VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uTexAnon;
  uniform sampler2D uTexReal;
  uniform float uReveal;
  uniform float uAnonAspect;
  uniform float uRealAspect;
  uniform float uPlaneAspect;
  varying vec2 vUv;

  vec2 coverTopUv(vec2 uv, float texAspect, float planeAspect) {
    vec2 outUv = uv;
    if (texAspect > planeAspect) {
      float scale = planeAspect / texAspect;
      outUv.x = (uv.x - 0.5) * scale + 0.5;
    } else {
      float scale = texAspect / planeAspect;
      // Anchor slightly toward top so head/hair never clip
      outUv.y = 1.0 - (1.0 - uv.y) * scale;
    }
    return outUv;
  }

  vec2 fitBottomUv(vec2 uv, float texAspect, float planeAspect) {
    vec2 outUv;
    if (texAspect > planeAspect) {
      float scale = planeAspect / texAspect;
      outUv.x = (uv.x - 0.5) * scale + 0.485;
      outUv.y = uv.y * 0.985;
    } else {
      float scale = texAspect / planeAspect;
      outUv.x = uv.x * 0.985 + 0.0075;
      outUv.y = uv.y * scale;
    }
    return outUv;
  }

  vec3 srgbToLinear(vec3 c) {
    return pow(max(c, vec3(0.0)), vec3(2.2));
  }

  void main() {
    // --- STATE 0: Default Persona 5 Portrait (Full-bleed Cover) ---
    vec2 uvAnon = coverTopUv(vUv, uAnonAspect, uPlaneAspect);
    vec3 stateAnon = texture2D(uTexAnon, clamp(uvAnon, 0.0, 1.0)).rgb;

    // --- STATE 1: Hover Reveal — Full Natural Original Color Photo ---
    float realDist = length((vUv - vec2(0.5, 0.54)) * vec2(1.15, 1.1));
    vec3 studioBg = srgbToLinear(
      mix(vec3(0.93, 0.92, 0.90), vec3(0.76, 0.75, 0.73), smoothstep(0.14, 0.94, realDist))
    );
    vec2 uvReal = fitBottomUv(vUv, uRealAspect, uPlaneAspect);
    vec4 realSample = (uvReal.x >= 0.0 && uvReal.x <= 1.0 && uvReal.y >= 0.0 && uvReal.y <= 1.0)
      ? texture2D(uTexReal, uvReal)
      : vec4(0.0);
    float fgA = smoothstep(0.08, 0.88, realSample.a);
    vec3 stateRealColor = mix(studioBg, realSample.rgb, fgA);

    // --- Crisp Persona 5 Diagonal Slash Wipe (Anonymous -> Natural Real Photo) ---
    float diag = vUv.x * 0.78 + (1.0 - vUv.y) * 0.34;
    float threshold = mix(-0.14, 1.26, uReveal);
    float mask = 1.0 - smoothstep(threshold - 0.015, threshold + 0.015, diag);

    float activeWipe = smoothstep(0.01, 0.06, uReveal) * smoothstep(0.99, 0.94, uReveal);
    float edgeWhite = smoothstep(0.055, 0.0, abs(diag - threshold)) * activeWipe;
    float edgeBlack = smoothstep(0.028, 0.0, abs(diag - (threshold - 0.036))) * activeWipe;

    vec3 finalColor = mix(stateAnon, stateRealColor, mask);
    finalColor = mix(finalColor, srgbToLinear(vec3(0.02)), edgeBlack * 0.92);
    finalColor = mix(finalColor, vec3(1.0), edgeWhite * 0.96);

    gl_FragColor = vec4(finalColor, 1.0);
    #include <colorspace_fragment>
  }
`;

export function CenterHybridPortrait({
  locale,
  isActive,
  machineHudOpen = false,
  onSelect,
  onTriggerCallingCard,
}: {
  locale: Locale;
  isActive: boolean;
  machineHudOpen?: boolean;
  onSelect: () => void;
  onTriggerCallingCard?: () => void;
}) {
  const cfg = BOARD_NODES.profile;
  const groupRef = useRef<THREE.Group>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const [hovered, setHovered] = useState(false);
  const [touchRevealed, setTouchRevealed] = useState(false);
  const lastPointerTypeRef = useRef<string>('mouse');
  const pinClicksRef = useRef(0);

  const [texAnon, texReal] = useTexture(
    ['/images/anon-p5-mono.png', '/images/admin-face-cutout.png'],
    (textures) => {
      textures.forEach((tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 4;
      });
    }
  );

  const captionTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 100;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#f2ede4';
    ctx.fillRect(0, 0, 512, 100);
    ctx.fillStyle = '#181818';
    ctx.font = 'bold 34px monospace';
    ctx.textBaseline = 'middle';
    ctx.fillText('ALI DZAKI', 26, 48);
    ctx.textAlign = 'right';
    ctx.font = 'bold 28px monospace';
    ctx.fillStyle = '#404040';
    ctx.fillText('#00', 486, 48);
    const t = new THREE.CanvasTexture(canvas);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  }, []);

  useEffect(() => {
    return () => {
      captionTexture.dispose();
    };
  }, [captionTexture]);

  const uniforms = useMemo(() => {
    const anonImg = texAnon.image as HTMLImageElement | undefined;
    const realImg = texReal.image as HTMLImageElement | undefined;
    const anonAspect = anonImg && anonImg.height ? anonImg.width / anonImg.height : 398 / 362;
    const realAspect = realImg && realImg.height ? realImg.width / realImg.height : 525 / 457;

    return {
      uTexAnon: { value: texAnon },
      uTexReal: { value: texReal },
      uReveal: { value: 0 },
      uAnonAspect: { value: anonAspect },
      uRealAspect: { value: realAspect },
      uPlaneAspect: { value: 1.62 / 1.68 },
    };
  }, [texAnon, texReal]);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    // Reveal real photo on desktop hover OR mobile 1st tap
    const isRevealed = hovered || touchRevealed;
    const targetReveal = isRevealed ? 1 : 0;

    if (materialRef.current) {
      const current = materialRef.current.uniforms.uReveal.value as number;
      materialRef.current.uniforms.uReveal.value = THREE.MathUtils.lerp(
        current,
        targetReveal,
        1 - Math.exp(-delta * 6.8)
      );
    }

    if (groupRef.current) {
      const targetZ = cfg.position[2] + (isRevealed ? 0.14 : isActive ? 0.08 : 0);
      const targetScale = isRevealed ? 1.04 : isActive ? 1.02 : 1.0;
      groupRef.current.position.z = THREE.MathUtils.lerp(
        groupRef.current.position.z,
        targetZ,
        1 - Math.exp(-delta * 8)
      );
      groupRef.current.scale.setScalar(
        THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, 1 - Math.exp(-delta * 8))
      );
    }
  });

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.body.style.cursor = hovered ? 'pointer' : '';
    return () => {
      document.body.style.cursor = '';
    };
  }, [hovered]);

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    const isTouch =
      lastPointerTypeRef.current === 'touch' ||
      (typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches);

    // On mobile/touch: 1st tap reveals real photo via diagonal slash, 2nd tap opens Profile Dossier
    if (isTouch && !touchRevealed) {
      p5Sfx.playSlash();
      setTouchRevealed(true);
      return;
    }

    p5Sfx.playClick();
    onSelect();
  };

  const showRibbon = isActive || hovered || touchRevealed;

  return (
    <group
      ref={groupRef}
      position={[cfg.position[0], cfg.position[1], cfg.position[2]]}
      rotation={[0, 0, cfg.rotationZ]}
      onPointerDown={(e) => {
        lastPointerTypeRef.current = e.pointerType || 'mouse';
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        if (e.pointerType === 'touch') return;
        if (!hovered) p5Sfx.playHover();
        setHovered(true);
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        if (e.pointerType === 'touch') return;
        setHovered(false);
      }}
      onClick={handleClick}
    >
      {/* Subtle grounded drop shadow behind Polaroid */}
      <mesh position={[0.06, -0.06, -0.09]} receiveShadow={false}>
        <planeGeometry args={[cfg.width + 0.04, cfg.height + 0.04]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.45} />
      </mesh>

      {/* Thick Polaroid cardstock */}
      <mesh castShadow receiveShadow position={[0, 0, -0.02]}>
        <boxGeometry args={[cfg.width, cfg.height, 0.036]} />
        <meshStandardMaterial color="#f0ebe1" roughness={0.86} metalness={0.02} />
      </mesh>

      {/* Hybrid Shader: Anonymous P5 Monochrome -> Clean Bright Real B&W on Hover */}
      <mesh position={[0, 0.14, 0.002]}>
        <planeGeometry args={[1.62, 1.68]} />
        <shaderMaterial
          ref={materialRef}
          uniforms={uniforms}
          vertexShader={VERTEX_SHADER}
          fragmentShader={FRAGMENT_SHADER}
        />
      </mesh>

      {/* Thin crisp photo border backing */}
      <mesh position={[0, 0.14, -0.001]}>
        <planeGeometry args={[1.66, 1.72]} />
        <meshBasicMaterial color="#0e0e0e" />
      </mesh>

      {/* Bottom Polaroid caption strip */}
      <mesh position={[0, -0.89, 0.002]}>
        <planeGeometry args={[1.62, 0.31]} />
        <meshStandardMaterial map={captionTexture} roughness={0.9} />
      </mesh>

      {/* Top metallic push-pin (Click 5x for secret Calling Card Easter Egg #2) */}
      <group
        position={[cfg.pinOffset[0], cfg.pinOffset[1], 0.035]}
        onClick={(e) => {
          e.stopPropagation();
          p5Sfx.playClick();
          pinClicksRef.current += 1;
          if (pinClicksRef.current >= 5) {
            pinClicksRef.current = 0;
            p5Sfx.playSlash();
            onTriggerCallingCard?.();
          }
        }}
      >
        <mesh castShadow rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.065, 0.075, 0.055, 20]} />
          <meshStandardMaterial color="#cfcfcf" metalness={0.82} roughness={0.28} />
        </mesh>
        <mesh castShadow position={[0, 0, 0.035]}>
          <sphereGeometry args={[0.068, 20, 14]} />
          <meshStandardMaterial color="#f2f2f2" metalness={0.78} roughness={0.22} />
        </mesh>
      </group>

      {/* The Machine (Person of Interest) Yellow Face-Tracking Reticle in 3D */}
      {machineHudOpen && (
        <group position={[0, 0.3, 0.032]}>
          {/* 4 Iconic Yellow Corner Brackets tightly framing the face (0.94 x 0.96) */}
          {[
            { x: -0.47, y: 0.48, sx: 1, sy: -1 },
            { x: 0.47, y: 0.48, sx: -1, sy: -1 },
            { x: -0.47, y: -0.48, sx: 1, sy: 1 },
            { x: 0.47, y: -0.48, sx: -1, sy: 1 },
          ].map((c, idx) => (
            <group key={idx} position={[c.x, c.y, 0]}>
              <mesh position={[c.sx * 0.095, 0, 0]} raycast={() => null}>
                <planeGeometry args={[0.19, 0.024]} />
                <meshBasicMaterial color="#facc15" />
              </mesh>
              <mesh position={[0, c.sy * 0.095, 0]} raycast={() => null}>
                <planeGeometry args={[0.024, 0.19]} />
                <meshBasicMaterial color="#facc15" />
              </mesh>
            </group>
          ))}
          <Html
            center
            position={[0, 0.59, 0.02]}
            distanceFactor={5.2}
            style={{ pointerEvents: 'none' }}
          >
            <div className="bg-black/90 border border-[#facc15] px-2 py-0.5 font-mono text-[9px] font-black tracking-[0.12em] text-[#facc15] whitespace-nowrap uppercase">
              ADMIN // RELEVANT
            </div>
          </Html>
        </group>
      )}

      {/* 100% Black & White Persona 5 Callout Ribbon (only when hovered or active) */}
      {showRibbon && (
        <Html
          center
          position={[0.06, -1.16, 0.12]}
          distanceFactor={5.2}
          style={{ pointerEvents: 'none' }}
        >
          <div className="p-[2px] bg-white p5-skew-box shadow-[4px_4px_0_#000] select-none">
            <div className="bg-black text-white px-3.5 py-1 p5-skew-box font-mono text-[11px] font-black tracking-[0.11em] whitespace-nowrap uppercase">
              {touchRevealed
                ? locale === 'en'
                  ? 'TAP AGAIN // OPEN PROFILE ›'
                  : 'TAP LAGI // BUKA PROFIL ›'
                : NODE_LABELS.profile.ribbon[locale]}
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}
