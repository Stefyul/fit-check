import type { CapsuleHeroPiece } from '@/lib/trips';

// Stylized flat-lay / outfit-layered illustration. Uses the 5-6 legend colors
// to paint an outer -> mid -> base -> bottom -> shoes silhouette.
// Phase 4 replaces this with a real on-model or flat-lay photo.
export function CapsuleHeroArt({ legend }: { legend: CapsuleHeroPiece[] }) {
  // Map roles to colors with sane fallbacks
  const get = (role: string, fallback: string) => {
    const piece = legend.find((p) => p.role === role);
    return piece?.color || fallback;
  };
  const outer = get('outer', '#5C4632');
  const mid = get('mid', '#8B7355');
  const base = get('base', '#C4633A');
  const bottom = get('bottom', '#3D2817');
  const foot = get('foot', '#8B6A52');
  const accent = legend.find((p) => p.role === 'accent');

  return (
    <svg
      viewBox="0 0 260 340"
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Outfit composed from the capsule pieces"
    >
      <rect width="260" height="340" fill="#EADFCD" />
      {/* Outer coat, large */}
      <path
        d="M28 70 Q130 55 232 70 L240 95 L215 105 L215 300 L45 300 L45 105 L20 95 Z"
        fill={outer}
      />
      {/* Mid layer — cardigan */}
      <path
        d="M55 85 Q130 75 205 85 L212 105 L195 112 L195 260 L65 260 L65 112 L48 105 Z"
        fill={mid}
      />
      <line x1="130" y1="85" x2="130" y2="260" stroke={outer} strokeWidth="1.5" />
      {/* Base top */}
      <path
        d="M82 95 Q130 88 178 95 L183 112 L172 116 L172 220 L88 220 L88 116 L77 112 Z"
        fill={base}
        opacity="0.92"
      />
      {/* Bottom — trousers */}
      <path d="M95 240 L165 240 L175 335 L85 335 Z" fill={bottom} />
      {/* Accent — scarf */}
      {accent && (
        <path
          d="M30 78 Q25 110 35 140 Q20 170 25 195 L42 195 Q50 165 38 135 Q48 105 44 78 Z"
          fill={accent.color}
          opacity={accent.opacity ?? 0.85}
        />
      )}
      {/* Shoes */}
      <ellipse cx="100" cy="325" rx="24" ry="6" fill={foot} />
      <ellipse cx="155" cy="325" rx="24" ry="6" fill={foot} />
    </svg>
  );
}
