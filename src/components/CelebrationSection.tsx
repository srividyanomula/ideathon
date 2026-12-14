import { useCallback, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { PartyPopper, Sparkles } from 'lucide-react';
import { EVENT_METADATA } from '../data/winners';
import { TrophyGraphic } from './TrophyGraphic';

export function CelebrationSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const hasFiredRef = useRef(false);

  const fireConfetti = useCallback(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const colors = ['#8B2EFF', '#B56BFF', '#FFFFFF', '#FACC15', '#DCD0FF'];
    confetti({
      particleCount: 75,
      spread: 80,
      origin: { y: 0.65 },
      colors,
    });
    setTimeout(() => {
      confetti({
        particleCount: 45,
        angle: 60,
        spread: 60,
        origin: { x: 0.1, y: 0.7 },
        colors,
      });
      confetti({
        particleCount: 45,
        angle: 120,
        spread: 60,
        origin: { x: 0.9, y: 0.7 },
        colors,
      });
    }, 220);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !hasFiredRef.current) {
            hasFiredRef.current = true;
            fireConfetti();
          }
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [fireConfetti]);

  return (
    <section
      id="celebration"
      ref={sectionRef}
      className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="glass-panel relative overflow-hidden rounded-[2rem] border border-[#8B2EFF]/45 px-6 py-14 text-center neon-violet-glow sm:px-12 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8B2EFF]/35 blur-[90px]"
        />

        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center">
          <div className="mb-6 animate-float-slow">
            <TrophyGraphic variant="hero" className="h-20 w-20 sm:h-24 sm:w-24" />
          </div>

          <h2 className="font-display text-3xl font-bold tracking-tight text-white uppercase sm:text-5xl">
            EVERY GREAT INNOVATION{' '}
            <span className="text-gradient-violet">STARTS WITH AN IDEA.</span>
          </h2>

          <p className="mt-5 text-base leading-relaxed text-[#DCD0FF]/90 sm:text-lg">
            Congratulations to all our winners and participants for making IDEATHON 2026 a celebration of creativity, innovation, and entrepreneurship.
          </p>

          {/* Special appreciation message */}
          <div className="mt-8 rounded-2xl border border-[#B56BFF]/30 bg-[#050505]/55 px-6 py-5 text-sm leading-relaxed text-[#DCD0FF]/85">
            <p className="flex items-center justify-center gap-2 font-mono-tech text-xs font-semibold tracking-widest text-[#B56BFF] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              Appreciation To Every Participating Team
            </p>
            <p className="mt-2">
              To every founder, builder, designer, and visionary who pitched at NIAT × CDU — your courage to build from zero to one is what powers the future. Keep shipping, keep innovating.
            </p>
          </div>

          {/* Central Message */}
          <p className="mt-8 font-display text-sm font-bold tracking-[0.2em] text-gradient-gold uppercase sm:text-base">
            {EVENT_METADATA.centralMessage}
          </p>

          <button
            type="button"
            onClick={fireConfetti}
            className="mt-8 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#B56BFF]/60 bg-[#8B2EFF] px-7 py-3 text-sm font-semibold text-white shadow-[0_0_28px_rgba(139,46,255,0.6)] transition-all hover:scale-105 hover:bg-[#9d4dff]"
          >
            <PartyPopper className="h-4 w-4" />
            <span>Celebrate With Confetti</span>
          </button>
        </div>
      </div>
    </section>
  );
}
