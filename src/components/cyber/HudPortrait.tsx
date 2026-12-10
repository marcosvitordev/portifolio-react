interface HudPortraitProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  shape?: 'circle' | 'frame';
}

/** Retrato com moldura HUD feita em SVG/CSS (anel, marcadores de canto e luz de contorno). */
export function HudPortrait({
  src,
  alt,
  width,
  height,
  priority = false,
  shape = 'circle',
}: HudPortraitProps) {
  return (
    <div className={`hud-portrait hud-portrait--${shape}`}>
      <svg
        className="hud-portrait__ring"
        viewBox="0 0 200 200"
        aria-hidden="true"
        focusable="false"
      >
        <circle className="hud-ring hud-ring--outer" cx="100" cy="100" r="97" />
        <circle className="hud-ring hud-ring--dash" cx="100" cy="100" r="92" />
        <path className="hud-ring hud-ring--arc" d="M100 3 A97 97 0 0 1 197 100" />
        <path className="hud-ring hud-ring--arc" d="M100 197 A97 97 0 0 1 3 100" />
        <g className="hud-corners">
          <path d="M6 24 V6 H24" />
          <path d="M176 6 H194 V24" />
          <path d="M194 176 V194 H176" />
          <path d="M24 194 H6 V176" />
        </g>
      </svg>
      <div className="hud-portrait__photo">
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          {...(priority ? { fetchPriority: 'high' as const } : { loading: 'lazy' as const })}
        />
      </div>
    </div>
  );
}
