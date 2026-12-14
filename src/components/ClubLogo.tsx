interface ClubLogoProps {
  variant?: 'emblem' | 'full';
  className?: string;
}

export function ClubLogo({ variant = 'full', className }: ClubLogoProps) {
  if (variant === 'emblem') {
    return (
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className || 'h-8 w-8'}
        aria-label="Entrepreneurship Development Club NIAT x CDU Logo"
      >
        {/* Outer circle with top-right gap for arrow */}
        <path
          d="M 88 30 A 44 44 0 1 0 100 66"
          stroke="white"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d="M 96 42 A 44 44 0 0 1 102 58"
          stroke="white"
          strokeWidth="3.2"
          strokeLinecap="round"
          opacity="0.85"
        />

        {/* 4 rising bars */}
        <rect x="33" y="75" width="9" height="17" rx="1.5" fill="white" />
        <rect x="47" y="66" width="9" height="28" rx="1.5" fill="white" />
        <rect x="61" y="55" width="9" height="39" rx="1.5" fill="white" />
        <rect x="75" y="42" width="9" height="49" rx="1.5" fill="white" />

        {/* Soaring figure head */}
        <circle cx="57" cy="36" r="4.8" fill="white" />

        {/* Soaring figure body */}
        <path
          d="M 27 72 C 42 62 56 50 67 34 C 61 46 54 57 42 66 C 48 61 52 57 54 53 C 45 60 36 67 27 72 Z"
          fill="white"
        />
        <path
          d="M 41 48 C 49 48 56 46 62 41 C 57 49 51 54 44 57 L 41 48 Z"
          fill="white"
        />

        {/* Sweeping upward arrow */}
        <path
          d="M 24 75 C 49 62 72 45 96 20"
          stroke="white"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path d="M 84 19 L 101 15 L 97 32 L 91 25 Z" fill="white" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 320 215"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className || 'h-36 w-auto'}
      aria-label="Entrepreneurship Development Club NIAT x CDU Logo"
    >
      {/* Emblem centered at (160, 62) */}
      <g transform="translate(100, 2)">
        <path
          d="M 88 30 A 44 44 0 1 0 100 66"
          stroke="white"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d="M 96 42 A 44 44 0 0 1 102 58"
          stroke="white"
          strokeWidth="3.2"
          strokeLinecap="round"
          opacity="0.85"
        />

        <rect x="33" y="75" width="9" height="17" rx="1.5" fill="white" />
        <rect x="47" y="66" width="9" height="28" rx="1.5" fill="white" />
        <rect x="61" y="55" width="9" height="39" rx="1.5" fill="white" />
        <rect x="75" y="42" width="9" height="49" rx="1.5" fill="white" />

        <circle cx="57" cy="36" r="4.8" fill="white" />

        <path
          d="M 27 72 C 42 62 56 50 67 34 C 61 46 54 57 42 66 C 48 61 52 57 54 53 C 45 60 36 67 27 72 Z"
          fill="white"
        />
        <path
          d="M 41 48 C 49 48 56 46 62 41 C 57 49 51 54 44 57 L 41 48 Z"
          fill="white"
        />

        <path
          d="M 24 75 C 49 62 72 45 96 20"
          stroke="white"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path d="M 84 19 L 101 15 L 97 32 L 91 25 Z" fill="white" />
      </g>

      {/* ENTREPRENEURSHIP */}
      <text
        x="160"
        y="146"
        textAnchor="middle"
        fill="white"
        fontSize="22"
        fontWeight="700"
        letterSpacing="2.4"
        fontFamily="Space Grotesk, Plus Jakarta Sans, sans-serif"
      >
        ENTREPRENEURSHIP
      </text>

      {/* ——— DEVELOPMENT CLUB ——— */}
      <line x1="28" y1="166" x2="72" y2="166" stroke="white" strokeWidth="1.2" opacity="0.75" />
      <text
        x="160"
        y="170"
        textAnchor="middle"
        fill="white"
        fontSize="11.5"
        fontWeight="600"
        letterSpacing="2.8"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        DEVELOPMENT CLUB
      </text>
      <line x1="248" y1="166" x2="292" y2="166" stroke="white" strokeWidth="1.2" opacity="0.75" />

      {/* NIAT × CDU */}
      <text
        x="160"
        y="198"
        textAnchor="middle"
        fill="#DCD0FF"
        fontSize="12"
        fontWeight="500"
        letterSpacing="3.4"
        fontFamily="JetBrains Mono, Plus Jakarta Sans, sans-serif"
      >
        NIAT × CDU
      </text>
    </svg>
  );
}
