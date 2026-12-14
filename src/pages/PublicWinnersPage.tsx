import { useEffect, useState } from 'react';
import { CelebrationSection } from '../components/CelebrationSection';
import { Footer } from '../components/Footer';
import { HeroSection } from '../components/HeroSection';
import { Navbar } from '../components/Navbar';
import { ParticleBackground } from '../components/ParticleBackground';
import { ProjectDetailsSection } from '../components/ProjectDetailsSection';
import { WinnersShowcase } from '../components/WinnersShowcase';
import { DEFAULT_WINNERS } from '../data/winners';
import { fetchPublishedWinners } from '../lib/supabase';
import type { WinnerEntry, WinnerPosition } from '../types/winner';

export function PublicWinnersPage() {
  const [winners, setWinners] = useState<WinnerEntry[]>(DEFAULT_WINNERS);
  const [selectedProject, setSelectedProject] = useState<WinnerEntry | null>(null);
  const [revealedPositions, setRevealedPositions] = useState<Record<WinnerPosition, boolean>>({
    1: false,
    2: false,
    3: false,
  });

  useEffect(() => {
    let active = true;
    fetchPublishedWinners().then(({ winners: loaded }) => {
      if (active) {
        setWinners(loaded);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const handleAnnouncePosition = (position: WinnerPosition) => {
    setRevealedPositions((prev) => ({ ...prev, [position]: true }));
  };

  const handleRevealAll = () => {
    setRevealedPositions({ 1: true, 2: true, 3: true });
  };

  const handleResetReveal = () => {
    setRevealedPositions({ 1: false, 2: false, 3: false });
    setSelectedProject(null);
  };

  return (
    <div className="bg-certificate-backdrop relative min-h-screen text-white overflow-x-hidden">
      <ParticleBackground />
      <Navbar />
      <main>
        <HeroSection />
        <WinnersShowcase
          winners={winners}
          revealedPositions={revealedPositions}
          onAnnouncePosition={handleAnnouncePosition}
          onRevealAll={handleRevealAll}
          onResetReveal={handleResetReveal}
          onSelectProject={setSelectedProject}
        />
        <ProjectDetailsSection
          winners={winners}
          revealedPositions={revealedPositions}
          selectedProject={selectedProject}
          onSelectProject={setSelectedProject}
        />
        <CelebrationSection />
      </main>
      <Footer />
    </div>
  );
}
