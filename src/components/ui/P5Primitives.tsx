'use client';

import React from 'react';
import { p5Sfx } from '@/lib/sfx';

export function P5StarIcon({
  className = 'w-4 h-4',
  filled = true,
}: {
  className?: string;
  filled?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      aria-hidden="true"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={filled ? 0 : 2.5}
    >
      <path d="M16 1.5l3.6 9.8 10.4.6-8.1 6.6 2.8 10.1L16 23l-8.7 5.6 2.8-10.1L2 11.9l10.4-.6L16 1.5z" />
    </svg>
  );
}

export function P5SlashDecor({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 28"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <polygon points="0,20 76,2 62,14 120,8 40,26 52,15" fill="currentColor" />
    </svg>
  );
}

export interface P5RibbonButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'black' | 'white' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  withShard?: boolean;
  active?: boolean;
}

export function P5RibbonButton({
  children,
  className = '',
  variant = 'black',
  size = 'md',
  withShard = false,
  active = false,
  onMouseEnter,
  onClick,
  ...props
}: P5RibbonButtonProps) {
  const padClass =
    size === 'sm'
      ? 'px-3.5 py-1.5 text-[11px]'
      : size === 'lg'
        ? 'px-6 py-3 text-sm md:text-base'
        : 'px-4.5 py-2 text-xs';

  const outerBg =
    active || variant === 'white'
      ? 'bg-black'
      : variant === 'outline'
        ? 'bg-white'
        : 'bg-white';

  const innerStyle = active
    ? 'bg-white text-black'
    : variant === 'white'
      ? 'bg-white text-black group-hover:bg-black group-hover:text-white'
      : variant === 'outline'
        ? 'bg-[#0a0a0a] text-white group-hover:bg-white group-hover:text-black'
        : 'bg-black text-white group-hover:bg-white group-hover:text-black';

  return (
    <button
      {...props}
      onMouseEnter={(e) => {
        p5Sfx.playHover();
        onMouseEnter?.(e);
      }}
      onClick={(e) => {
        p5Sfx.playClick();
        onClick?.(e);
      }}
      className={`group relative inline-flex items-center cursor-pointer transition-transform duration-150 ease-out hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
    >
      {/* Offset comic shadow layer */}
      <span
        aria-hidden="true"
        className={`absolute inset-0 translate-x-[4px] translate-y-[4px] p5-skew-box transition-transform duration-150 group-hover:translate-x-[6px] group-hover:translate-y-[5px] ${
          active || variant === 'white' ? 'bg-white/90' : 'bg-black'
        }`}
      />
      {/* Optional P5 lightning shard accent */}
      {withShard && (
        <svg
          viewBox="0 0 28 24"
          aria-hidden="true"
          className="absolute -left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white transition-transform duration-150 group-hover:-translate-x-1"
          fill="currentColor"
        >
          <polygon points="28,0 4,9 14,13 0,24 26,15 17,11" />
        </svg>
      )}
      {/* Double-layer clipped ribbon */}
      <span className={`relative p-[2px] p5-skew-box ${outerBg}`}>
        <span
          className={`flex items-center gap-2 font-mono font-extrabold uppercase tracking-[0.09em] p5-skew-box transition-colors duration-150 whitespace-nowrap ${padClass} ${innerStyle}`}
        >
          {children}
        </span>
      </span>
    </button>
  );
}

export function P5Heading({
  title,
  subtitle,
  highlightIndex = 0,
  className = '',
}: {
  title: string;
  subtitle?: string;
  highlightIndex?: number;
  className?: string;
}) {
  const words = title.split(' ');
  return (
    <div className={`relative ${className}`}>
      {subtitle && (
        <div className="inline-block bg-white text-black px-3 py-0.5 mb-2 p5-skew-box border border-black shadow-[3px_3px_0_#000]">
          <span className="font-mono text-[10px] md:text-[11px] font-black tracking-[0.14em] uppercase">
            {subtitle}
          </span>
        </div>
      )}
      <h2 className="font-display text-4xl sm:text-5xl md:text-6xl uppercase tracking-[0.03em] leading-[0.94] text-white flex flex-wrap items-center gap-x-2.5 gap-y-1">
        {words.map((word, idx) =>
          idx === highlightIndex ? (
            <span
              key={`${word}-${idx}`}
              className="inline-block bg-white text-black px-2.5 py-0.5 -rotate-2 shadow-[5px_5px_0_#000] border-2 border-black"
            >
              {word}
            </span>
          ) : (
            <span
              key={`${word}-${idx}`}
              className="inline-block drop-shadow-[4px_4px_0_#000]"
            >
              {word}
            </span>
          )
        )}
      </h2>
    </div>
  );
}

export function P5Tag({
  children,
  inverted = false,
  className = '',
}: {
  children: React.ReactNode;
  inverted?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center font-mono text-[10px] font-extrabold uppercase tracking-[0.08em] px-2.5 py-0.5 p5-skew-box border ${
        inverted
          ? 'bg-white text-black border-black'
          : 'bg-black text-white border-white/80'
      } ${className}`}
    >
      {children}
    </span>
  );
}

export function P5PortraitFrame({
  revealed,
  alt,
  onToggle,
  sizeClassName = 'w-full max-w-[290px]',
}: {
  revealed: boolean;
  alt: string;
  onToggle: () => void;
  sizeClassName?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => {
        p5Sfx.playSlash();
        onToggle();
      }}
      onMouseEnter={() => p5Sfx.playHover()}
      aria-label="Toggle anonymous or real black and white portrait"
      className={`relative ${sizeClassName} aspect-square bg-black p-2 p5-trapezoid shadow-[8px_8px_0_#ffffff] cursor-pointer group text-left`}
    >
      <div className="w-full h-full bg-white p-1.5 p5-trapezoid">
        <div className="relative w-full h-full overflow-hidden p5-trapezoid bg-gradient-to-b from-[#f3f3f3] to-[#dadada]">
          {/* Layer 0: Default Anonymous Persona 5 Monochrome */}
          <div className="absolute inset-0 flex items-center justify-center p-3">
            <img
              src="/images/anon-p5-mono.png"
              alt="Anonymous Persona 5 silhouette"
              className="w-full h-full object-contain select-none"
            />
          </div>

          {/* Layer 1: Diagonal Slash Reveal -> Natural Original Color Real Photo (on hover OR toggle) */}
          <div
            className={`absolute inset-0 bg-gradient-to-b from-[#ebe5da] to-[#c4baa8] transition-[clip-path] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              revealed
                ? '[clip-path:polygon(0_0,100%_0,100%_100%,0_100%)]'
                : '[clip-path:polygon(0_0,0_0,0_100%,0_100%)] group-hover:[clip-path:polygon(0_0,100%_0,100%_100%,0_100%)]'
            }`}
          >
            <img
              src="/images/admin-face-cutout.png"
              alt={alt}
              className="w-full h-full object-contain object-bottom"
            />
          </div>
        </div>
      </div>

      <span className="absolute -bottom-3 right-3 z-30 bg-black text-white border-2 border-white px-2.5 py-0.5 p5-skew-box font-mono text-[10px] font-black tracking-[0.1em]">
        {revealed ? 'ALI DZAKI // #00' : 'ANONYMOUS // #00'}
      </span>
    </button>
  );
}
