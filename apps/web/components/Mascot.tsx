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
        <linearGradient
          id="mascotBody"
          x1="34"
          y1="14"
          x2="168"
          y2="192"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#8b5cf6" />
          <stop offset="1" stopColor="#4c1d95" />
        </linearGradient>
        <linearGradient id="mascotGlow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#67e8f9" />
          <stop offset="1" stopColor="#7c3aed" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="182" rx="44" ry="7" fill="#1a1030" opacity="0.16" />
      <circle
        className="mascot-orb"
        cx="148"
        cy="60"
        r="9"
        fill="url(#mascotGlow)"
        opacity="0.9"
      />
      <path
        d="M100 18c-38 0-62 26-62 64v46c0 28 24 46 62 46s62-18 62-46V82c0-38-24-64-62-64Z"
        fill="url(#mascotBody)"
      />
      <path
        d="M100 18c-38 0-62 26-62 64v12c9-36 33-60 62-60s53 24 62 60V82c0-38-24-64-62-64Z"
        fill="#ffffff"
        opacity="0.1"
      />
      <circle cx="78" cy="98" r="10" fill="#ffffff" />
      <circle cx="122" cy="98" r="10" fill="#ffffff" />
      <circle cx="81" cy="101" r="4.5" fill="#201033" />
      <circle cx="125" cy="101" r="4.5" fill="#201033" />
      <path
        d="M82 126c6 8 30 8 36 0"
        stroke="#201033"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M100 10v10" stroke="#cbd5ff" strokeWidth="4" strokeLinecap="round" />
      <path d="M100 2l3 6-3 2-3-2Z" fill="#67e8f9" />
    </svg>
  );
}
