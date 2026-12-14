import { Crown, Image as ImageIcon, Layers, Sparkles, Users } from 'lucide-react';
import type { WinnerEntry } from '../types/winner';
import { TrophyGraphic } from './TrophyGraphic';

interface WinnerCardProps {
  winner: WinnerEntry;
  onSelectProject?: (winner: WinnerEntry) => void;
}

export function WinnerCard({ winner, onSelectProject }: WinnerCardProps) {
  const isFirst = winner.position === 1;
  const isSecond = winner.position === 2;

  const badgeStyles = isFirst
    ? 'border-amber-400/60 bg-amber-400/15 text-amber-300'
    : isSecond
      ? 'border-slate-300/50 bg-slate-300/10 text-slate-200'
      : 'border-amber-600/50 bg-amber-700/15 text-amber-300';

  const cardContainerStyles = isFirst
    ? 'border-amber-400/50 gold-violet-glow lg:scale-[1.03] bg-gradient-to-b from-[#230c42]/90 via-[#120624]/95 to-[#07040d]/95'
    : 'border-[#8B2EFF]/35 neon-violet-glow glass-panel';

  return (
    <article
      className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#B56BFF] sm:p-7 ${cardContainerStyles}`}
    >
      {/* Subtle top-edge highlight */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-px ${
          isFirst
            ? 'bg-gradient-to-r from-transparent via-amber-300/80 to-transparent'
            : 'bg-gradient-to-r from-transparent via-[#B56BFF]/70 to-transparent'
        }`}
      />

      <div>
        {/* Top Row: Position Badge + Champion Special Badge */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono-tech text-xs font-semibold tracking-wider uppercase ${badgeStyles}`}
          >
            {isFirst && <Crown className="h-3.5 w-3.5 text-amber-300" />}
            {winner.rankTitle}
          </span>

          {isFirst ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-[#B56BFF]/60 bg-[#8B2EFF]/30 px-3 py-1 font-mono-tech text-[11px] font-bold tracking-widest text-white uppercase shadow-[0_0_16px_rgba(139,46,255,0.5)]">
              <Sparkles className="h-3 w-3 text-amber-300" />
              {winner.badgeLabel}
            </span>
          ) : (
            <span className="font-mono-tech text-[11px] font-semibold tracking-widest text-[#DCD0FF]/70 uppercase">
              {winner.badgeLabel}
            </span>
          )}
        </div>

        {/* Trophy / Medal Illustration */}
        <div className="my-6 flex justify-center">
          <TrophyGraphic
            variant={winner.position}
            className={isFirst ? 'h-24 w-24 sm:h-28 sm:w-28' : 'h-20 w-20'}
          />
        </div>

        {/* Section 1: Team Information */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <div className="mb-1.5 flex items-center gap-1.5 font-mono-tech text-[11px] font-semibold tracking-widest text-[#B56BFF] uppercase">
            <Users className="h-3.5 w-3.5" />
            <span>Winning Team</span>
          </div>
          <h3 className="font-display text-lg font-bold text-white sm:text-xl">
            {winner.teamName}
          </h3>
          <p className="mt-1 text-sm font-medium text-[#DCD0FF]">
            {winner.winnerNames}
          </p>
        </div>

        {/* Section 2: Project Information */}
        <div className="mt-4 rounded-2xl border border-[#8B2EFF]/25 bg-[#17082B]/45 p-4">
          <div className="mb-1.5 flex items-center gap-1.5 font-mono-tech text-[11px] font-semibold tracking-widest text-[#B56BFF] uppercase">
            <Layers className="h-3.5 w-3.5" />
            <span>Winning Project</span>
          </div>
          <h4
            className={`font-display font-bold tracking-tight ${
              isFirst ? 'text-xl text-gradient-gold sm:text-2xl' : 'text-lg text-white sm:text-xl'
            }`}
          >
            {winner.projectTitle}
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-[#DCD0FF]/85">
            {winner.projectDescription}
          </p>

          {/* Optional Project Image / Illustration */}
          {winner.projectImageUrl ? (
            <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-black/40">
              <img
                src={winner.projectImageUrl}
                alt={`${winner.projectTitle} preview`}
                className="h-36 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
            </div>
          ) : (
            <div className="mt-4 flex h-24 items-center justify-center gap-2 rounded-xl border border-dashed border-[#8B2EFF]/30 bg-[#050505]/50 text-xs text-[#DCD0FF]/50">
              <ImageIcon className="h-4 w-4 text-[#B56BFF]/60" />
              <span>[Project Prototype Image]</span>
            </div>
          )}
        </div>
      </div>

      {onSelectProject && (
        <button
          type="button"
          onClick={() => onSelectProject(winner)}
          className="mt-5 w-full cursor-pointer rounded-xl border border-[#8B2EFF]/40 bg-[#8B2EFF]/15 py-2.5 text-xs font-semibold tracking-wider text-white uppercase transition-all hover:border-[#B56BFF] hover:bg-[#8B2EFF]/35"
        >
          View Innovation Details
        </button>
      )}
    </article>
  );
}
