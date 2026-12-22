'use client';

import * as THREE from 'three';
import type { Locale, NodeId } from '@/data/portfolio';

function seededRand(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function finalizeTexture(
  canvas: HTMLCanvasElement,
  isColor = true
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createCorkboardTextures(): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const size = 1024;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bctx = bumpCanvas.getContext('2d')!;

  // Base warm natural cork fill
  ctx.fillStyle = '#7e5430';
  ctx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, size, size);

  const rand = seededRand(4219);
  const corkShades = ['#9a6b3f', '#895c34', '#6d4525', '#a9794c', '#5b381d', '#b4875a'];

  // Organic cork granules
  for (let i = 0; i < 24000; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const w = 1.5 + rand() * 5.2;
    const h = 1.2 + rand() * 3.8;
    const angle = rand() * Math.PI;
    const shade = corkShades[Math.floor(rand() * corkShades.length)];

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.globalAlpha = 0.25 + rand() * 0.45;
    ctx.fillStyle = shade;
    ctx.fillRect(-w / 2, -h / 2, w, h);
    ctx.restore();

    bctx.save();
    bctx.translate(x, y);
    bctx.rotate(angle);
    const bv = Math.floor(92 + rand() * 115);
    bctx.globalAlpha = 0.35;
    bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    bctx.fillRect(-w / 2, -h / 2, w, h);
    bctx.restore();
  }

  // Subtle dark pores for tactile realism
  for (let i = 0; i < 4200; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 0.6 + rand() * 1.9;
    ctx.globalAlpha = 0.22 + rand() * 0.25;
    ctx.fillStyle = '#2d1a0d';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    bctx.globalAlpha = 0.45;
    bctx.fillStyle = '#1f1f1f';
    bctx.beginPath();
    bctx.arc(x, y, r, 0, Math.PI * 2);
    bctx.fill();
  }

  // Soft edge darkening so spotlight center feels natural
  ctx.globalAlpha = 1;
  const grad = ctx.createRadialGradient(
    size * 0.5,
    size * 0.35,
    size * 0.12,
    size * 0.5,
    size * 0.5,
    size * 0.72
  );
  grad.addColorStop(0, 'rgba(255, 224, 175, 0.08)');
  grad.addColorStop(0.65, 'rgba(40, 22, 10, 0.08)');
  grad.addColorStop(1, 'rgba(18, 9, 4, 0.42)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const map = finalizeTexture(colorCanvas, true);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;

  const bumpMap = finalizeTexture(bumpCanvas, false);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;

  return { map, bumpMap };
}

export function createWoodFrameTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#2d1b10';
  ctx.fillRect(0, 0, w, h);

  const rand = seededRand(812);
  for (let y = 0; y < h; y += 2) {
    const shade = 28 + Math.floor(Math.sin(y * 0.04) * 10 + rand() * 14);
    ctx.fillStyle = `rgb(${shade + 22}, ${shade + 4}, ${Math.max(8, shade - 10)})`;
    ctx.globalAlpha = 0.55;
    ctx.fillRect(0, y, w, 2);
  }
  ctx.globalAlpha = 0.25;
  for (let i = 0; i < 65; i++) {
    ctx.strokeStyle = i % 2 === 0 ? '#180d07' : '#4a2f1d';
    ctx.lineWidth = 1 + rand() * 2;
    ctx.beginPath();
    const y0 = rand() * h;
    ctx.moveTo(0, y0);
    ctx.bezierCurveTo(w * 0.3, y0 + rand() * 14 - 7, w * 0.7, y0 + rand() * 14 - 7, w, y0);
    ctx.stroke();
  }
  return finalizeTexture(canvas, true);
}

export function createEvidenceCardTexture(
  nodeId: Exclude<NodeId, 'profile'>,
  locale: Locale
): THREE.CanvasTexture {
  const w = 640;
  const h = 768;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  // Aged off-white / detective dossier paper
  ctx.fillStyle = '#f0eadf';
  ctx.fillRect(0, 0, w, h);

  // Subtle paper fiber noise
  const rand = seededRand(nodeId.length * 913 + 7);
  for (let i = 0; i < 2400; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(90,72,50,0.045)' : 'rgba(255,255,255,0.06)';
    ctx.fillRect(rand() * w, rand() * h, 2 + rand() * 4, 1 + rand() * 2);
  }

  // Slight aged border vignette
  const vignette = ctx.createRadialGradient(w / 2, h / 2, w * 0.25, w / 2, h / 2, h * 0.65);
  vignette.addColorStop(0, 'rgba(255,255,255,0)');
  vignette.addColorStop(1, 'rgba(92,70,45,0.16)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, w, h);

  // Outer ruled frame
  ctx.strokeStyle = '#1d1c1a';
  ctx.lineWidth = 5;
  ctx.strokeRect(24, 24, w - 48, h - 48);

  // Masking tape corners at top left & right
  ctx.save();
  ctx.fillStyle = 'rgba(222, 206, 172, 0.78)';
  ctx.translate(64, 28);
  ctx.rotate(-0.42);
  ctx.fillRect(-52, -16, 104, 32);
  ctx.restore();

  ctx.save();
  ctx.fillStyle = 'rgba(222, 206, 172, 0.78)';
  ctx.translate(w - 64, 28);
  ctx.rotate(0.4);
  ctx.fillRect(-52, -16, 104, 32);
  ctx.restore();

  // Case header stamp bar (strictly dark ink on paper)
  ctx.fillStyle = '#111111';
  ctx.fillRect(42, 62, w - 84, 52);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 24px monospace';
  ctx.textBaseline = 'middle';

  const headerMap: Record<Exclude<NodeId, 'profile'>, string> = {
    experience: 'CASE #02 // LOG',
    projects: 'CASE #03 // REPOS',
    research: 'CASE #04 // PAPERS',
    contact: 'CASE #05 // CHANNEL',
  };
  ctx.fillText(headerMap[nodeId], 60, 88);

  // Corner index mark
  ctx.font = 'bold 20px monospace';
  ctx.textAlign = 'right';
  ctx.fillText(locale === 'en' ? 'OPEN FILE' : 'BUKA FILE', w - 60, 88);
  ctx.textAlign = 'left';

  // Main title
  const titles: Record<Exclude<NodeId, 'profile'>, { en: [string, string]; id: [string, string] }> = {
    experience: { en: ['EXPERIENCE', '& EDUCATION'], id: ['PENGALAMAN', '& PENDIDIKAN'] },
    projects: { en: ['PROJECT', 'CASE FILES'], id: ['BERKAS', 'PROYEK'] },
    research: { en: ['RESEARCH', '& SKILLS'], id: ['RISET &', 'KEAHLIAN'] },
    contact: { en: ['MAKE', 'CONTACT'], id: ['HUBUNGI', 'SAYA'] },
  };
  const [line1, line2] = titles[nodeId][locale];

  ctx.fillStyle = '#0e0e0e';
  ctx.font = '900 58px sans-serif';
  ctx.fillText(line1, 46, 174);
  ctx.fillText(line2, 46, 232);

  // Graphic artwork panel inside each card
  ctx.fillStyle = '#161616';
  ctx.fillRect(44, 276, w - 88, 286);

  if (nodeId === 'experience') {
    // Organization timeline graphic
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(92, 314);
    ctx.lineTo(92, 526);
    ctx.stroke();

    const rows = [
      { y: 334, tag: 'PT PLN UID S2JB', sub: locale === 'en' ? 'SYSTEM ANALYST INTERN' : 'MAGANG SYSTEM ANALYST' },
      { y: 416, tag: 'UNIVERSITAS SRIWIJAYA', sub: locale === 'en' ? 'INFORMATION SYSTEM 24' : 'SISTEM INFORMASI 24' },
      { y: 498, tag: 'SMAIT AL-KAHFI', sub: locale === 'en' ? 'HIGH SCHOOL' : 'SEKOLAH MENENGAH ATAS' },
    ];
    for (const r of rows) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(82, r.y - 10, 20, 20);
      ctx.font = 'bold 26px monospace';
      ctx.fillText(r.tag, 126, r.y - 6);
      ctx.fillStyle = '#bcbcbc';
      ctx.font = '600 18px monospace';
      ctx.fillText(r.sub, 126, r.y + 22);
    }
  } else if (nodeId === 'projects') {
    // Mini Order Book Bid/Ask bars + Benford curve
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 18px monospace';
    ctx.fillText('ORDER BOOK // O(1) BITMAP LOB', 66, 310);

    const bids = [0.76, 0.58, 0.42, 0.88, 0.64];
    const asks = [0.52, 0.84, 0.46, 0.68, 0.34];
    for (let i = 0; i < 5; i++) {
      const y = 342 + i * 26;
      ctx.fillStyle = '#e5e5e5';
      ctx.fillRect(66, y, 210 * bids[i], 14);
      ctx.fillStyle = '#7a7a7a';
      ctx.fillRect(344, y, 210 * asks[i], 14);
    }
    // Midline divider
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(310, 336);
    ctx.lineTo(310, 472);
    ctx.stroke();

    // Footer repo counters
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(66, 496, 508, 44);
    ctx.fillStyle = '#000000';
    ctx.font = 'bold 20px monospace';
    ctx.fillText('10 CASES · 10 VISUAL FILES · QUANT/WEB', 74, 518);
  } else if (nodeId === 'research') {
    // Academic paper cards & Benford histogram
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(66, 304, 244, 152);
    ctx.fillStyle = '#0a0a0a';
    ctx.font = 'bold 24px monospace';
    ctx.fillText('SIMTEK', 84, 342);
    ctx.font = 'bold 18px monospace';
    ctx.fillText('JOURNAL · 2026', 84, 374);
    ctx.fillStyle = '#555';
    ctx.fillRect(84, 396, 180, 7);
    ctx.fillRect(84, 414, 146, 7);
    ctx.fillRect(84, 432, 168, 7);

    ctx.fillStyle = '#f2f2f2';
    ctx.fillRect(330, 304, 244, 152);
    ctx.fillStyle = '#0a0a0a';
    ctx.font = 'bold 24px monospace';
    ctx.fillText('INFOMATEK', 348, 342);
    ctx.font = 'bold 18px monospace';
    ctx.fillText('JOURNAL · 2026', 348, 374);
    ctx.fillStyle = '#555';
    ctx.fillRect(348, 396, 188, 7);
    ctx.fillRect(348, 414, 154, 7);
    ctx.fillRect(348, 432, 172, 7);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 22px monospace';
    ctx.fillText('CODEFORCES // ALIDZAKRD', 66, 512);
    ctx.fillStyle = '#a3a3a3';
    ctx.font = '600 18px monospace';
    ctx.fillText('QUANT · DATA SCIENCE · SOFTWARE', 66, 540);
  } else {
    // Contact dispatch card
    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.lineWidth = 2;
    ctx.strokeRect(66, 302, 508, 232);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 25px monospace';
    ctx.fillText('alidzaki20@gmail.com', 90, 344);
    ctx.fillStyle = '#d4d4d4';
    ctx.font = '600 19px monospace';
    ctx.fillText('IN  /in/alidzaki', 90, 396);
    ctx.fillText('GH  github.com/nemo414', 90, 432);
    ctx.fillText('CF  codeforces/alidzakrd', 90, 468);
    ctx.fillText('KG  kaggle.com/alidzaki', 90, 504);
  }

  // Bottom ruled metadata strip
  const footMap: Record<Exclude<NodeId, 'profile'>, { en: string; id: string }> = {
    experience: { en: '', id: '' },
    projects: { en: 'HFT · BENFORD · AI RETAIL · AMM', id: 'HFT · BENFORD · AI RETAIL · AMM' },
    research: { en: '2 PUBLICATIONS · 3 SKILL TRACKS', id: '2 PUBLIKASI · 3 JALUR KEAHLIAN' },
    contact: { en: 'RECRUITERS & PROJECT INQUIRIES', id: 'REKRUTER & KOLABORASI PROYEK' },
  };
  ctx.strokeStyle = '#181818';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(44, 608);
  ctx.lineTo(w - 44, 608);
  ctx.stroke();

  const footText = footMap[nodeId][locale];
  if (footText) {
    ctx.fillStyle = '#181818';
    ctx.font = 'bold 21px monospace';
    ctx.fillText(footText, 46, 650);
  }

  // Subtle barcode graphic
  for (let x = 46; x < 248; x += 7) {
    const bw = rand() > 0.45 ? 4 : 2;
    ctx.fillRect(x, 678, bw, 36);
  }
  ctx.textAlign = 'right';
  ctx.font = 'bold 20px monospace';
  ctx.fillText('CLICK TO INSPECT ▸', w - 46, 700);
  ctx.textAlign = 'left';

  return finalizeTexture(canvas, true);
}

export type StickyVariant = 'amm' | 'benford' | 'lob' | 'pln' | 'unsri';

export function createStickyNoteTexture(variant: StickyVariant): THREE.CanvasTexture {
  const s = 384;
  const canvas = document.createElement('canvas');
  canvas.width = s;
  canvas.height = s;
  const ctx = canvas.getContext('2d')!;

  const palette: Record<StickyVariant, string> = {
    amm: '#e6d89c',
    benford: '#eae2c8',
    lob: '#e4d5a7',
    pln: '#ddd6c5',
    unsri: '#efe4b5',
  };
  ctx.fillStyle = palette[variant];
  ctx.fillRect(0, 0, s, s);

  // Top adhesive strip shadow
  ctx.fillStyle = 'rgba(85, 68, 32, 0.14)';
  ctx.fillRect(0, 0, s, 44);

  // Subtle paper lines
  ctx.strokeStyle = 'rgba(60, 50, 34, 0.11)';
  ctx.lineWidth = 2;
  for (let y = 96; y < s - 32; y += 38) {
    ctx.beginPath();
    ctx.moveTo(28, y);
    ctx.lineTo(s - 28, y);
    ctx.stroke();
  }

  ctx.fillStyle = '#1d1b18';
  ctx.textBaseline = 'middle';

  if (variant === 'amm') {
    ctx.font = 'bold 22px monospace';
    ctx.fillText('AMM INVARIANT', 32, 68);
    ctx.font = 'italic bold 52px serif';
    ctx.fillText('x · y = k', 46, 168);
    // Small hyperbola sketch
    ctx.strokeStyle = '#1d1b18';
    ctx.lineWidth = 4;
    ctx.beginPath();
    for (let i = 0; i <= 40; i++) {
      const px = 48 + i * 6.5;
      const py = 330 - 110 / (0.6 + i * 0.16);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
  } else if (variant === 'benford') {
    ctx.font = 'bold 22px monospace';
    ctx.fillText("BENFORD'S LAW", 32, 68);
    ctx.font = 'bold 26px monospace';
    ctx.fillText('P(d) = log10(1+1/d)', 28, 134);
    const vals = [30.1, 17.6, 12.5, 9.7, 7.9, 6.7, 5.8, 5.1, 4.6];
    vals.forEach((v, idx) => {
      const bh = v * 3.9;
      ctx.fillStyle = '#24221f';
      ctx.fillRect(36 + idx * 34, 326 - bh, 22, bh);
    });
  } else if (variant === 'lob') {
    ctx.font = 'bold 22px monospace';
    ctx.fillText('LOB MATCHING CORE', 32, 68);
    ctx.font = 'bold 24px monospace';
    ctx.fillText('BID      |      ASK', 36, 136);
    ctx.fillStyle = '#2b2824';
    ctx.fillRect(42, 168, 118, 18);
    ctx.fillRect(68, 200, 92, 18);
    ctx.fillRect(34, 232, 126, 18);
    ctx.fillStyle = '#5c554c';
    ctx.fillRect(212, 168, 96, 18);
    ctx.fillRect(212, 200, 124, 18);
    ctx.fillRect(212, 232, 74, 18);
    ctx.fillStyle = '#1d1b18';
    ctx.font = 'bold 20px monospace';
    ctx.fillText('O(1) BITMAP INDEX', 36, 304);
  } else if (variant === 'pln') {
    ctx.font = 'bold 20px monospace';
    ctx.fillText('ACTIVE INTERNSHIP', 32, 68);
    ctx.font = 'bold 34px sans-serif';
    ctx.fillText('PLN UID S2JB', 32, 146);
    ctx.font = 'bold 22px monospace';
    ctx.fillText('Divisi Distribusi', 32, 212);
    ctx.font = '600 18px monospace';
    ctx.fillText('Rencana Sistem', 32, 252);
    ctx.fillText('Distribusi · PLG', 32, 286);
  } else {
    ctx.font = 'bold 20px monospace';
    ctx.fillText('SUBJECT CAMPUS', 32, 68);
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText('UNIV. SRIWIJAYA', 32, 144);
    ctx.font = 'bold 22px monospace';
    ctx.fillText('Information System', 32, 208);
    ctx.fillText('Class of 2024', 32, 248);
    ctx.fillText('FASILKOM · ID', 32, 294);
  }

  return finalizeTexture(canvas, true);
}

export function createStickyBackTexture(variant: StickyVariant): THREE.CanvasTexture {
  const s = 384;
  const canvas = document.createElement('canvas');
  canvas.width = s;
  canvas.height = s;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#141414';
  ctx.fillRect(0, 0, s, s);

  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 6;
  ctx.strokeRect(18, 18, s - 36, s - 36);

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(32, 36, s - 64, 40);
  ctx.fillStyle = '#000000';
  ctx.font = 'bold 20px monospace';
  ctx.textBaseline = 'middle';
  ctx.fillText('SECRET NOTE // FLIPPED', 44, 56);

  const lines: Record<StickyVariant, string[]> = {
    amm: ['x * y = k never lies.', '', 'Hint: type "joker"', 'on your keyboard.'],
    benford: ['First digit = 1', 'appears 30.1% of time.', '', 'Press [M] for HUD.'],
    lob: ['Zero-alloc hot path.', 'O(1) cancel & match.', '', 'Click the lamp above!'],
    pln: ['Palembang Grid Ops', 'System Analyst mode.', '', 'Click pin #00 5x!'],
    unsri: ['You actually flipped', 'a sticky note. Respect.', '', 'Click frame corner!'],
  };

  ctx.fillStyle = '#f2f2f2';
  ctx.font = 'bold 24px monospace';
  lines[variant].forEach((line, idx) => {
    ctx.fillText(line, 36, 132 + idx * 44);
  });

  ctx.fillStyle = '#9a9a9a';
  ctx.font = 'bold 16px monospace';
  ctx.fillText('CLICK AGAIN TO FLIP BACK', 36, 336);

  return finalizeTexture(canvas, true);
}

export function createBackgroundClippingTexture(variant: number): THREE.CanvasTexture {
  const w = 480;
  const h = 360;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = variant === 0 ? '#cfc7b8' : '#d5cfc2';
  ctx.fillRect(0, 0, w, h);

  if (variant === 0) {
    // Grid / blueprint schematic clipping
    ctx.strokeStyle = 'rgba(55, 52, 46, 0.25)';
    ctx.lineWidth = 1.5;
    for (let x = 0; x <= w; x += 28) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y <= h; y += 28) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    ctx.strokeStyle = '#2d2a26';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(40, 290);
    ctx.lineTo(135, 195);
    ctx.lineTo(240, 220);
    ctx.lineTo(355, 95);
    ctx.lineTo(445, 120);
    ctx.stroke();
    ctx.fillStyle = '#2d2a26';
    ctx.font = 'bold 18px monospace';
    ctx.fillText('DISTRIBUTION GRID MAP', 26, 36);
  } else {
    // Newspaper / dossier text snippet clipping
    ctx.fillStyle = '#2b2824';
    ctx.font = 'bold 28px serif';
    ctx.fillText('SYSTEM TELEMETRY', 28, 48);
    ctx.fillRect(28, 66, w - 56, 3);
    ctx.fillStyle = 'rgba(43,40,36,0.45)';
    for (let col = 0; col < 2; col++) {
      const x0 = 28 + col * 218;
      for (let row = 0; row < 12; row++) {
        const lw = 140 + ((row * 37 + col * 53) % 52);
        ctx.fillRect(x0, 92 + row * 20, lw, 7);
      }
    }
  }

  return finalizeTexture(canvas, true);
}
