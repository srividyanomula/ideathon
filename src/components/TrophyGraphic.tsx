import type { WinnerPosition } from '../types/winner';

interface TrophyGraphicProps {
  variant: WinnerPosition | 'hero';
  className?: string;
}

export function TrophyGraphic({ variant, className = 'w-16 h-16' }: TrophyGraphicProps) {
  if (variant === 'hero' || variant === 1) {
    const isHero = variant === 'hero';
    return (
      <div className={`relative inline-flex items-center justify-center ${className}`}>
        <div
          aria-hidden="true"
          className={`absolute inset-0 rounded-full blur-2xl animate-pulse-glow ${
            isHero ? 'bg-[#8B2EFF]/45' : 'bg-amber-400/25'
          }`}
        />
        <svg
          viewBox="0 0 120 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative z-10 h-full w-full drop-shadow-[0_0_20px_rgba(139,46,255,0.55)]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="goldCup" x1="25" y1="15" x2="95" y2="85" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFF3B0" />
              <stop offset="45%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
            <linearGradient id="violetRim" x1="20" y1="20" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#B56BFF" />
              <stop offset="100%" stopColor="#8B2EFF" />
            </linearGradient>
          </defs>
          {/* Orbital ring */}
          <ellipse
            cx="60"
            cy="58"
            rx="50"
            ry="18"
            transform="rotate(-14 60 58)"
            stroke="url(#violetRim)"
            strokeWidth="1.6"
            strokeDasharray="5 4"
            opacity="0.7"
          />
          {/* Handles */}
          <path
            d="M34 30H22C18 30 16 34 17 39C19 49 27 56 37 57"
            stroke="url(#goldCup)"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M86 30H98C102 30 104 34 103 39C101 49 93 56 83 57"
            stroke="url(#goldCup)"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          {/* Cup body */}
          <path
            d="M34 24H86V47C86 62 74.5 74 60 74C45.5 74 34 62 34 47V24Z"
            fill="url(#goldCup)"
            stroke="#B56BFF"
            strokeWidth="1.5"
          />
          {/* Inner star */}
          <path
            d="M60 36L63.5 43.2L71.5 44.3L65.7 49.9L67.1 57.8L60 54L52.9 57.8L54.3 49.9L48.5 44.3L56.5 43.2L60 36Z"
            fill="#17082B"
            opacity="0.85"
          />
          {/* Stem & base */}
          <rect x="54" y="74" width="12" height="15" rx="2" fill="url(#goldCup)" />
          <path d="M40 90H80L84 99H36L40 90Z" fill="#17082B" stroke="url(#violetRim)" strokeWidth="2" />
          <rect x="33" y="99" width="54" height="7" rx="3.5" fill="url(#goldCup)" />
        </svg>
      </div>
    );
  }

  const isSilver = variant === 2;
  const gradId = isSilver ? 'silverMedal' : 'bronzeMedal';
  const stop1 = isSilver ? '#F8FAFC' : '#FDBA74';
  const stop2 = isSilver ? '#CBD5E1' : '#D97706';
  const stop3 = isSilver ? '#64748B' : '#7C2D12';
  const glowColor = isSilver ? 'bg-slate-300/20' : 'bg-amber-600/20';

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <div aria-hidden="true" className={`absolute inset-0 rounded-full blur-xl ${glowColor}`} />
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 h-full w-full drop-shadow-[0_0_16px_rgba(139,46,255,0.4)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="20" y1="15" x2="80" y2="85" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={stop1} />
            <stop offset="50%" stopColor={stop2} />
            <stop offset="100%" stopColor={stop3} />
          </linearGradient>
        </defs>
        {/* Ribbon */}
        <path d="M34 12H46L50 32H38L34 12Z" fill="#8B2EFF" opacity="0.85" />
        <path d="M66 12H54L50 32H62L66 12Z" fill="#B56BFF" opacity="0.9" />
        {/* Medal Outer Ring */}
        <circle cx="50" cy="58" r="28" fill="url(#silverMedal)" stroke="#B56BFF" strokeWidth="2" />
        <circle cx="50" cy="58" r="28" fill={`url(#${gradId})`} stroke="#B56BFF" strokeWidth="2" />
        <circle cx="50" cy="58" r="21" fill="#17082B" stroke={`url(#${gradId})`} strokeWidth="1.5" />
        {/* Rank numeral */}
        <text
          x="50"
          y="65"
          textAnchor="middle"
          fill={stop1}
          fontSize="22"
          fontWeight="700"
          fontFamily="Space Grotesk, sans-serif"
        >
          {variant}
        </text>
      </svg>
    </div>
  );
}
