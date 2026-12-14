import { Link } from 'react-router-dom';
import { EVENT_METADATA } from '../data/winners';
import { ClubLogo } from './ClubLogo';

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-[#8B2EFF]/25 bg-[#050505]/90 px-4 py-12 text-center sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-3">
        <ClubLogo
          variant="full"
          className="mb-2 h-24 w-auto drop-shadow-[0_0_18px_rgba(139,46,255,0.35)] sm:h-28"
        />
        <p className="font-mono-tech text-xs font-semibold tracking-[0.22em] text-[#DCD0FF] uppercase">
          {EVENT_METADATA.organizer}
        </p>
        <p className="font-mono-tech text-xs font-bold tracking-[0.2em] text-[#B56BFF]">
          {EVENT_METADATA.affiliation}
        </p>

        <div className="my-2 h-px w-24 bg-gradient-to-r from-transparent via-[#8B2EFF] to-transparent" />

        <p className="font-display text-xl font-bold tracking-wider text-white">
          {EVENT_METADATA.eventName}
        </p>
        <p className="font-mono-tech text-[11px] tracking-[0.3em] text-[#DCD0FF]/70 uppercase">
          {EVENT_METADATA.tagline}
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-xs text-[#DCD0FF]/65">
          <span>
            Powered by <strong className="font-semibold text-white">{EVENT_METADATA.poweredBy}</strong>.
          </span>
          <span aria-hidden="true">·</span>
          <Link to="/admin" className="transition-colors hover:text-[#B56BFF]">
            Admin Dashboard
          </Link>
        </div>
      </div>
    </footer>
  );
}
