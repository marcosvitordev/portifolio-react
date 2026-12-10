import { useId } from 'react';

type BackdropVariant = 'hero' | 'skyline' | 'grid';

interface CyberBackdropProps {
  variant?: BackdropVariant;
  className?: string;
}

/** Gerador determinístico: o cenário é igual em toda renderização (sem CLS nem hidratação divergente). */
function seeded(seed: number) {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

function buildSkyline(seed: number, width: number, minHeight: number, maxHeight: number) {
  const random = seeded(seed);
  const buildings: { x: number; w: number; h: number }[] = [];
  let x = 0;
  while (x < width) {
    const w = 14 + Math.floor(random() * 26);
    const h = minHeight + Math.floor(random() * (maxHeight - minHeight));
    buildings.push({ x, w, h });
    x += w + 2;
  }
  return buildings;
}

const HERO_SKYLINE = buildSkyline(7, 1000, 18, 92);
const SIDE_SKYLINE = buildSkyline(21, 600, 14, 70);

function Skyline({
  buildings,
  height,
  patternId,
}: {
  buildings: { x: number; w: number; h: number }[];
  height: number;
  patternId: string;
}) {
  return (
    <g className="cyber-skyline">
      {buildings.map((building) => (
        <g key={`${building.x}`}>
          <rect x={building.x} y={height - building.h} width={building.w} height={building.h} />
          <rect
            className="cyber-skyline__windows"
            x={building.x + 1}
            y={height - building.h + 4}
            width={Math.max(building.w - 2, 0)}
            height={Math.max(building.h - 6, 0)}
            fill={`url(#${patternId})`}
          />
          <rect
            className="cyber-skyline__edge"
            x={building.x}
            y={height - building.h}
            width={building.w}
            height={1.4}
          />
        </g>
      ))}
    </g>
  );
}

function Sun({ id }: { id: string }) {
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-sun`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff9b57" />
          <stop offset="0.55" stopColor="#e64fa8" />
          <stop offset="1" stopColor="#8a2fd0" />
        </linearGradient>
        <mask id={`${id}-sun-mask`}>
          <rect width="200" height="200" fill="#fff" />
          {[104, 118, 130, 141, 151, 160, 168, 175].map((y, index) => (
            <rect key={y} x="0" y={y} width="200" height={1.5 + index * 0.9} fill="#000" />
          ))}
        </mask>
      </defs>
      <circle cx="100" cy="100" r="96" fill={`url(#${id}-sun)`} mask={`url(#${id}-sun-mask)`} />
    </g>
  );
}

export function CyberBackdrop({ variant = 'hero', className }: CyberBackdropProps) {
  const id = useId().replace(/:/g, '');

  if (variant === 'grid') {
    return (
      <div
        className={`cyber-backdrop cyber-backdrop--grid cyber-only ${className ?? ''}`}
        aria-hidden="true"
      >
        <div className="cyber-grid" />
      </div>
    );
  }

  if (variant === 'skyline') {
    return (
      <div
        className={`cyber-backdrop cyber-backdrop--skyline cyber-only ${className ?? ''}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 600 240" preserveAspectRatio="xMaxYMax meet" focusable="false">
          <g className="cyber-sun cyber-sun--small" transform="translate(300 20) scale(0.8)">
            <Sun id={`${id}s`} />
          </g>
          <g transform="translate(0 170)">
            <Skyline buildings={SIDE_SKYLINE} height={70} patternId={`${id}-win-s`} />
          </g>
          {/* Antena parabólica decorativa */}
          <g className="cyber-dish" transform="translate(500 70)">
            <path d="M-34 0 A34 34 0 0 0 30 24 L10 -22 Z" />
            <path d="M-14 4 L30 -38" />
            <path d="M10 28 L10 100 M-6 100 L26 100" />
          </g>
        </svg>
        <div className="cyber-grid" />
      </div>
    );
  }

  return (
    <div
      className={`cyber-backdrop cyber-backdrop--hero cyber-only ${className ?? ''}`}
      aria-hidden="true"
    >
      <div className="cyber-aurora" />
      <svg viewBox="0 0 1000 420" preserveAspectRatio="xMidYMax meet" focusable="false">
        <g className="cyber-mountains">
          <polyline points="0,300 90,230 170,290 260,200 340,285 420,240 480,300" />
          <polyline points="520,300 600,240 690,290 770,190 860,280 940,225 1000,290" />
        </g>
        <g className="cyber-sun" transform="translate(405 80) scale(1.15)">
          <Sun id={id} />
        </g>
        <g transform="translate(0 308)">
          <Skyline buildings={HERO_SKYLINE} height={92} patternId={`${id}-win`} />
        </g>
      </svg>
      <div className="cyber-grid" />
    </div>
  );
}
