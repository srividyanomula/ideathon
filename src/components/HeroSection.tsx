import { ChevronDown, Sparkles } from 'lucide-react';
import { EVENT_METADATA } from '../data/winners';
import { ClubLogo } from './ClubLogo';
import { TrophyGraphic } from './TrophyGraphic';

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-4 pt-24 pb-16 text-center sm:px-6 lg:px-8"
    >
      {/* Background atmospheric glow & certificate-inspired geometric bevels */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-futuristic opacity-35" />
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-70"
      >
        <defs>
          <linearGradient id="certEdgeLeft" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#A855F7" stopOpacity="0.55" />
            <stop offset="50%" stopColor="#7C2AE8" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#040208" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="certEdgeRight" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#A855F7" stopOpacity="0.5" />
            <stop offset="50%" stopColor="#5B18C9" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#040208" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Top-left angled facet */}
        <polygon points="0,0 240,0 0,220" fill="url(#certEdgeLeft)" />
        <polyline points="0,245 265,0" stroke="#A855F7" strokeWidth="1.5" strokeOpacity="0.45" fill="none" />
        {/* Left geometric chevron */}
        <polyline points="0,280 185,460 0,640" stroke="#7C2AE8" strokeWidth="2" strokeOpacity="0.45" fill="none" />
        <polyline points="0,320 145,460 0,600" stroke="#A855F7" strokeWidth="1" strokeOpacity="0.3" fill="none" />
        {/* Top-right angled facet */}
        <polygon points="1440,0 1160,0 1440,260" fill="url(#certEdgeRight)" />
        <polyline points="1135,0 1440,285" stroke="#A855F7" strokeWidth="1.5" strokeOpacity="0.45" fill="none" />
        {/* Right geometric chevron */}
        <polyline points="1440,260 1250,450 1440,640" stroke="#7C2AE8" strokeWidth="2" strokeOpacity="0.45" fill="none" />
        <polyline points="1440,305 1295,450 1440,595" stroke="#A855F7" strokeWidth="1" strokeOpacity="0.3" fill="none" />
      </svg>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7C2AE8]/22 blur-[140px] sm:h-[580px] sm:w-[580px]"
      />

      {/* Animated geometric orbital ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#8B2EFF]/15 sm:h-[560px] sm:w-[560px]"
      >
        <div className="h-full w-full animate-orbit rounded-full border border-dashed border-[#B56BFF]/20" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center">
        {/* Club Logo & Organizer badge */}
        <div className="animate-fade-up mb-6 flex flex-col items-center gap-3">
          <ClubLogo
            variant="full"
            className="h-32 w-auto drop-shadow-[0_0_28px_rgba(139,46,255,0.45)] sm:h-40"
          />
          <div className="inline-flex flex-col items-center gap-1 rounded-2xl border border-[#8B2EFF]/35 bg-[#17082B]/70 px-5 py-2.5 backdrop-blur-md sm:flex-row sm:gap-3 sm:rounded-full">
            <span className="font-mono-tech text-[11px] font-semibold tracking-[0.22em] text-[#DCD0FF] uppercase sm:text-xs">
              {EVENT_METADATA.organizer}
            </span>
            <span className="hidden h-1 w-1 rounded-full bg-[#B56BFF] sm:inline-block" />
            <span className="font-mono-tech text-[11px] font-bold tracking-[0.2em] text-[#B56BFF] sm:text-xs">
              {EVENT_METADATA.affiliation}
            </span>
          </div>
        </div>

        {/* Animated Trophy */}
        <div className="animate-fade-up mb-5 animate-float-slow">
          <TrophyGraphic variant="hero" className="h-24 w-24 sm:h-28 sm:w-28" />
        </div>

        {/* Main Event Title */}
        <h1 className="animate-fade-up-delay-1 font-display text-5xl font-bold tracking-tight text-white sm:text-7xl md:text-8xl">
          <span className="text-gradient-violet">{EVENT_METADATA.eventName}</span>
        </h1>

        {/* Tagline */}
        <p className="animate-fade-up-delay-1 mt-3 font-mono-tech text-xs font-semibold tracking-[0.35em] text-[#B56BFF] uppercase sm:text-sm md:text-base">
          {EVENT_METADATA.tagline}
        </p>

        {/* Winners Announcement Pill */}
        <div className="animate-fade-up-delay-2 mt-7 inline-flex items-center gap-2.5 rounded-full border border-[#B56BFF]/50 bg-gradient-to-r from-[#8B2EFF]/30 via-[#17082B]/90 to-[#8B2EFF]/30 px-6 py-2.5 shadow-[0_0_30px_rgba(139,46,255,0.45)]">
          <Sparkles className="h-4 w-4 text-amber-300" />
          <span className="font-display text-sm font-bold tracking-[0.16em] text-white sm:text-base">
            🏆 {EVENT_METADATA.heroAnnouncement}
          </span>
          <Sparkles className="h-4 w-4 text-amber-300" />
        </div>

        {/* Subtitle */}
        <p className="animate-fade-up-delay-3 mt-6 max-w-2xl text-base leading-relaxed text-[#DCD0FF]/90 sm:text-lg md:text-xl">
          &ldquo;{EVENT_METADATA.heroSubtitle}&rdquo;
        </p>

        {/* Scroll-down Indicator */}
        <a
          href="#winners"
          aria-label="Scroll down to view the winners"
          className="animate-fade-up-delay-3 mt-12 inline-flex flex-col items-center gap-2 text-xs font-medium tracking-[0.2em] text-[#DCD0FF]/75 uppercase transition-colors hover:text-white"
        >
          <span>Reveal The Podium</span>
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#8B2EFF]/50 bg-[#17082B]/80 shadow-[0_0_20px_rgba(139,46,255,0.4)] animate-bounce">
            <ChevronDown className="h-5 w-5 text-[#B56BFF]" />
          </span>
        </a>
      </div>
    </section>
  );
}
