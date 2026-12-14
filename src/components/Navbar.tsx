import { ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ClubLogo } from './ClubLogo';

export function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 border-b border-[#8B2EFF]/20 bg-[#050505]/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-2.5 group">
          <ClubLogo
            variant="emblem"
            className="h-8 w-8 drop-shadow-[0_0_12px_rgba(139,46,255,0.5)] transition-transform group-hover:scale-105"
          />
          <div className="leading-tight">
            <span className="block font-display text-sm font-bold tracking-wider text-white sm:text-base">
              IDEATHON <span className="text-[#B56BFF]">2026</span>
            </span>
            <span className="block font-mono-tech text-[10px] tracking-widest text-[#DCD0FF]/70">
              EDC · NIAT × CDU
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 text-sm font-medium text-[#DCD0FF]/80 md:flex">
          <a href="#winners" className="transition-colors hover:text-white">
            Winners Podium
          </a>
          <a href="#projects" className="transition-colors hover:text-white">
            Winning Ideas
          </a>
          <a href="#celebration" className="transition-colors hover:text-white">
            Celebration
          </a>
        </nav>

        <Link
          to="/admin"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#8B2EFF]/40 bg-[#17082B]/80 px-3.5 py-1.5 text-xs font-medium text-[#DCD0FF] transition-all hover:border-[#B56BFF] hover:bg-[#8B2EFF]/25 hover:text-white"
        >
          <ShieldCheck className="h-3.5 w-3.5 text-[#B56BFF]" />
          <span>Admin</span>
        </Link>
      </div>
    </header>
  );
}
