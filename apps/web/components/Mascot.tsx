export function Mascot({ size = 120 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      role="img"
      aria-label="The Brand2Flow character"
      className="mascot"
    >
      <defs>
        <radialGradient id="mascotBody" cx="0.32" cy="0.28" r="0.85">
          <stop offset="0" stopColor="#a78bfa" />
          <stop offset="0.55" stopColor="#7c3aed" />
          <stop offset="1" stopColor="#5b21b6" />
        </radialGradient>
        <linearGradient id="mascotGlow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#67e8f9" />
          <stop offset="1" stopColor="#7c3aed" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="180" rx="40" ry="7" fill="#1a1030" opacity="0.14" />
      <path
        d="M36 118c-16 6-25 20-22 34"
        stroke="url(#mascotGlow)"
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />
      <circle className="mascot-orb" cx="100" cy="16" r="7" fill="url(#mascotGlow)" />
      <path d="M100 30v-7" stroke="#cbd5ff" strokeWidth="4" strokeLinecap="round" />
      <circle cx="100" cy="106" r="74" fill="url(#mascotBody)" />
      <ellipse cx="76" cy="66" rx="34" ry="22" fill="#ffffff" opacity="0.16" />
      <circle cx="64" cy="124" r="11" fill="#f472b6" opacity="0.3" />
      <circle cx="136" cy="124" r="11" fill="#f472b6" opacity="0.3" />
      <circle cx="74" cy="102" r="13" fill="#20123a" />
      <circle cx="126" cy="102" r="13" fill="#20123a" />
      <circle cx="78.5" cy="96.5" r="4.5" fill="#ffffff" />
      <circle cx="130.5" cy="96.5" r="4.5" fill="#ffffff" />
      <path
        d="M76 132c8 12 40 12 48 0"
        stroke="#20123a"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
