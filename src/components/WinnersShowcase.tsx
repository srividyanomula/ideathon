import { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { Crown, LayoutGrid, Quote, RotateCcw, Sparkles, Trophy } from 'lucide-react';
import type { WinnerEntry, WinnerPosition } from '../types/winner';
import { TrophyGraphic } from './TrophyGraphic';
import { WinnerCard } from './WinnerCard';

interface WinnersShowcaseProps {
  winners: WinnerEntry[];
  revealedPositions: Record<WinnerPosition, boolean>;
  onAnnouncePosition: (position: WinnerPosition) => void;
  onRevealAll: () => void;
  onResetReveal: () => void;
  onSelectProject?: (winner: WinnerEntry) => void;
}

const REVEAL_DURATION_SECONDS = 10;

const INNOVATION_QUOTES: string[] = [
  'Every great venture begins with a bold idea someone refused to give up on.',
  'Innovation is seeing what everyone else has seen and thinking what no one has thought.',
  'Ideas create impact. Innovation creates the future.',
  'The best way to predict the future is to build it from scratch.',
  'True entrepreneurs turn constraints into catalysts for breakthroughs.',
  'Great teams do not wait for opportunities — they engineer them.',
];

function firePositionConfetti(position: WinnerPosition) {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  const colors =
    position === 1
      ? ['#FACC15', '#FDE047', '#8B2EFF', '#B56BFF', '#FFFFFF']
      : position === 2
        ? ['#E2E8F0', '#94A3B8', '#8B2EFF', '#B56BFF', '#FFFFFF']
        : ['#FDBA74', '#D97706', '#8B2EFF', '#B56BFF', '#FFFFFF'];

  confetti({
    particleCount: position === 1 ? 110 : 65,
    spread: position === 1 ? 95 : 70,
    origin: { y: 0.6 },
    colors,
  });
}

interface CountdownSpotlightProps {
  winner: WinnerEntry;
  countdownSeconds: number;
}

function CountdownSpotlight({ winner, countdownSeconds }: CountdownSpotlightProps) {
  const isFirst = winner.position === 1;
  const elapsed = REVEAL_DURATION_SECONDS - countdownSeconds;
  const quoteStep = Math.floor(elapsed / 3.4);
  const quoteIndex = (winner.position * 2 + quoteStep) % INNOVATION_QUOTES.length;
  const activeQuote = INNOVATION_QUOTES[quoteIndex];
  const progressPercent = ((REVEAL_DURATION_SECONDS - countdownSeconds) / REVEAL_DURATION_SECONDS) * 100;

  return (
    <article
      className={`relative mx-auto flex w-full max-w-lg flex-col items-center justify-between overflow-hidden rounded-3xl border p-8 text-center transition-all duration-300 sm:p-10 ${
        isFirst
          ? 'border-amber-400/50 bg-gradient-to-b from-[#230c42]/90 via-[#120624]/95 to-[#07040d]/95 gold-violet-glow'
          : 'border-[#8B2EFF]/45 glass-panel neon-violet-glow'
      }`}
    >
      <div className="flex w-full items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8B2EFF]/45 bg-[#8B2EFF]/20 px-3 py-1 font-mono-tech text-xs font-semibold tracking-wider text-[#DCD0FF] uppercase">
          {isFirst && <Crown className="h-3.5 w-3.5 text-amber-300" />}
          {winner.rankTitle}
        </span>
        <span className="font-mono-tech text-[11px] font-semibold tracking-widest text-[#B56BFF] uppercase">
          {winner.badgeLabel}
        </span>
      </div>

      <div className="my-8 flex w-full flex-col items-center">
        <div
          className={`relative mb-6 flex h-28 w-28 items-center justify-center rounded-full border-2 ${
            isFirst
              ? 'border-amber-400/80 bg-amber-400/10 shadow-[0_0_40px_rgba(250,204,21,0.45)]'
              : 'border-[#B56BFF]/80 bg-[#8B2EFF]/15 shadow-[0_0_40px_rgba(139,46,255,0.5)]'
          }`}
        >
          <span
            className={`font-display text-5xl font-bold ${
              isFirst ? 'text-amber-300' : 'text-white'
            }`}
          >
            {countdownSeconds}
          </span>
          <span className="absolute -bottom-2.5 rounded-full border border-[#8B2EFF]/50 bg-[#17082B] px-3 py-0.5 font-mono-tech text-[10px] font-semibold tracking-widest text-[#B56BFF] uppercase">
            SEC
          </span>
        </div>

        <div className="mb-6 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className={`h-full rounded-full transition-all duration-700 ease-linear ${
              isFirst
                ? 'bg-gradient-to-r from-amber-300 to-[#B56BFF]'
                : 'bg-gradient-to-r from-[#8B2EFF] to-[#B56BFF]'
            }`}
            style={{ width: `${Math.max(10, progressPercent)}%` }}
          />
        </div>

        <div className="w-full rounded-2xl border border-[#8B2EFF]/35 bg-[#040208]/70 px-5 py-5">
          <Quote className="mx-auto mb-2.5 h-5 w-5 text-[#B56BFF]" />
          <p className="text-base leading-relaxed font-medium text-[#E2D4FF] italic">
            &ldquo;{activeQuote}&rdquo;
          </p>
        </div>
      </div>

      <p className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#B56BFF] uppercase">
        Unveiling {winner.rankTitle}...
      </p>
    </article>
  );
}

export function WinnersShowcase({
  winners,
  revealedPositions,
  onAnnouncePosition,
  onRevealAll,
  onResetReveal,
  onSelectProject,
}: WinnersShowcaseProps) {
  const [activeSpotlight, setActiveSpotlight] = useState<WinnerPosition | 'all' | null>(null);
  const [countdowns, setCountdowns] = useState<Record<WinnerPosition, number | null>>({
    1: null,
    2: null,
    3: null,
  });

  const timersRef = useRef<Partial<Record<WinnerPosition, number>>>({});

  const clearPositionTimer = (pos: WinnerPosition) => {
    const existing = timersRef.current[pos];
    if (existing !== undefined) {
      window.clearInterval(existing);
      delete timersRef.current[pos];
    }
  };

  useEffect(() => {
    return () => {
      ([1, 2, 3] as WinnerPosition[]).forEach((pos) => clearPositionTimer(pos));
    };
  }, []);

  const first = winners.find((w) => w.position === 1);
  const second = winners.find((w) => w.position === 2);
  const third = winners.find((w) => w.position === 3);

  const handleAnnounce = (pos: WinnerPosition) => {
    // Switch spotlight to the clicked position immediately
    setActiveSpotlight(pos);

    if (revealedPositions[pos] || countdowns[pos] !== null) return;

    setCountdowns((prev) => ({ ...prev, [pos]: REVEAL_DURATION_SECONDS }));

    timersRef.current[pos] = window.setInterval(() => {
      setCountdowns((prev) => {
        const current = prev[pos];
        if (current === null) return prev;
        if (current <= 1) {
          clearPositionTimer(pos);
          firePositionConfetti(pos);
          onAnnouncePosition(pos);
          return { ...prev, [pos]: null };
        }
        return { ...prev, [pos]: current - 1 };
      });
    }, 1000);
  };

  const handleReset = () => {
    ([1, 2, 3] as WinnerPosition[]).forEach((pos) => clearPositionTimer(pos));
    setCountdowns({ 1: null, 2: null, 3: null });
    setActiveSpotlight(null);
    onResetReveal();
  };

  const handleShowFullPodium = () => {
    ([1, 2, 3] as WinnerPosition[]).forEach((pos) => clearPositionTimer(pos));
    setCountdowns({ 1: null, 2: null, 3: null });
    firePositionConfetti(1);
    onRevealAll();
    setActiveSpotlight('all');
  };

  const anyActive =
    activeSpotlight !== null ||
    revealedPositions[1] ||
    revealedPositions[2] ||
    revealedPositions[3];

  const spotlightWinner =
    activeSpotlight && activeSpotlight !== 'all'
      ? winners.find((w) => w.position === activeSpotlight)
      : undefined;

  return (
    <section id="winners" className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      {/* Section Header */}
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#8B2EFF]/40 bg-[#17082B]/70 px-4 py-1.5 font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#B56BFF] uppercase">
          <Trophy className="h-3.5 w-3.5 text-amber-300" />
          <span>Official Winners Podium</span>
        </div>
        <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
          Meet the <span className="text-gradient-violet">IDEATHON 2026</span> Champions
        </h2>
        <p className="mt-4 text-sm text-[#DCD0FF]/80 sm:text-base">
          Select a position below to launch its 10-second reveal countdown and spotlight that winner individually.
        </p>
      </div>

      {/* Individual Position Announcement Buttons */}
      <div className="mx-auto mb-12 flex max-w-4xl flex-wrap items-center justify-center gap-3">
        {([1, 2, 3] as WinnerPosition[]).map((pos) => {
          const isRevealed = revealedPositions[pos];
          const remaining = countdowns[pos];
          const isCounting = remaining !== null;
          const isSelected = activeSpotlight === pos;

          const label =
            pos === 1
              ? 'Announce 1st Position'
              : pos === 2
                ? 'Announce 2nd Position'
                : 'Announce 3rd Position';

          return (
            <button
              key={pos}
              type="button"
              onClick={() => handleAnnounce(pos)}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-bold tracking-wider uppercase transition-all ${
                isSelected
                  ? pos === 1
                    ? 'scale-105 border-amber-300 bg-amber-400 text-[#17082B] shadow-[0_0_28px_rgba(250,204,21,0.55)]'
                    : 'scale-105 border-[#B56BFF] bg-[#8B2EFF] text-white shadow-[0_0_28px_rgba(139,46,255,0.6)]'
                  : isRevealed
                    ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25'
                    : isCounting
                      ? 'border-[#B56BFF]/60 bg-[#17082B] text-[#E2D4FF]'
                      : pos === 1
                        ? 'border-amber-400/70 bg-amber-400/20 text-amber-200 shadow-[0_0_24px_rgba(250,204,21,0.3)] hover:scale-105 hover:bg-amber-400/30'
                        : 'border-[#B56BFF]/60 bg-[#8B2EFF]/25 text-white shadow-[0_0_20px_rgba(139,46,255,0.4)] hover:scale-105 hover:bg-[#8B2EFF]/45'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>
                {isRevealed
                  ? `${pos === 1 ? '1st' : pos === 2 ? '2nd' : '3rd'} Position`
                  : isCounting
                    ? `Revealing ${pos === 1 ? '1st' : pos === 2 ? '2nd' : '3rd'} in ${remaining}s...`
                    : label}
              </span>
            </button>
          );
        })}

        {activeSpotlight !== 'all' && (
          <button
            type="button"
            onClick={handleShowFullPodium}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-4 py-2.5 text-xs font-semibold text-[#DCD0FF] transition-colors hover:border-[#B56BFF] hover:text-white"
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            <span>Show Full Podium</span>
          </button>
        )}

        {anyActive && (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-[#DCD0FF]/80 transition-colors hover:border-white/40 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* Stage Area */}
      {activeSpotlight === null ? (
        <div className="glass-panel mx-auto flex max-w-xl flex-col items-center rounded-3xl border border-[#8B2EFF]/30 px-6 py-12 text-center">
          <TrophyGraphic variant="hero" className="mb-4 h-20 w-20 animate-float-slow" />
          <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
            Ready for the Winners Reveal
          </h3>
          <p className="mt-2 max-w-md text-sm text-[#DCD0FF]/75">
            Click <strong className="text-white">Announce 1st Position</strong>,{' '}
            <strong className="text-white">Announce 2nd Position</strong>, or{' '}
            <strong className="text-white">Announce 3rd Position</strong> above to reveal each winner individually.
          </p>
        </div>
      ) : activeSpotlight === 'all' ? (
        /* Full Podium Layout: 2nd left, 1st center, 3rd right on desktop; 1st top on mobile */
        <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-3 lg:items-end lg:gap-6">
          {second && (
            <div className="order-2 lg:order-1 animate-fade-up">
              <WinnerCard winner={second} onSelectProject={onSelectProject} />
            </div>
          )}
          {first && (
            <div className="order-1 lg:order-2 lg:-translate-y-6 animate-fade-up">
              <WinnerCard winner={first} onSelectProject={onSelectProject} />
            </div>
          )}
          {third && (
            <div className="order-3 lg:order-3 animate-fade-up">
              <WinnerCard winner={third} onSelectProject={onSelectProject} />
            </div>
          )}
        </div>
      ) : spotlightWinner ? (
        /* Individual Position Spotlight */
        <div className="mx-auto max-w-lg animate-fade-up">
          {revealedPositions[spotlightWinner.position] ? (
            <WinnerCard winner={spotlightWinner} onSelectProject={onSelectProject} />
          ) : (
            <CountdownSpotlight
              winner={spotlightWinner}
              countdownSeconds={countdowns[spotlightWinner.position] ?? REVEAL_DURATION_SECONDS}
            />
          )}
        </div>
      ) : null}
    </section>
  );
}
