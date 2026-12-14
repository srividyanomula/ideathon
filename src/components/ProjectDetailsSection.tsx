import { useState } from 'react';
import {
  ArrowUpRight,
  Image as ImageIcon,
  Lightbulb,
  Target,
  Users,
  X,
} from 'lucide-react';
import type { WinnerEntry, WinnerPosition } from '../types/winner';

interface ProjectDetailsSectionProps {
  winners: WinnerEntry[];
  revealedPositions?: Record<WinnerPosition, boolean>;
  selectedProject: WinnerEntry | null;
  onSelectProject: (winner: WinnerEntry | null) => void;
}

export function ProjectDetailsSection({
  winners,
  revealedPositions,
  selectedProject,
  onSelectProject,
}: ProjectDetailsSectionProps) {
  const [expandedCard, setExpandedCard] = useState<number | null>(null);

  return (
    <section id="projects" className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      {/* Section Header */}
      <div className="mx-auto mb-14 max-w-3xl text-center">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#8B2EFF]/40 bg-[#17082B]/70 px-4 py-1.5 font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#B56BFF] uppercase">
          <Lightbulb className="h-3.5 w-3.5 text-[#B56BFF]" />
          <span>Deep Dive</span>
        </div>
        <h2 className="font-display text-3xl font-bold tracking-tight text-white uppercase sm:text-5xl">
          INNOVATION BEHIND THE{' '}
          <span className="text-gradient-violet">WINNING IDEAS</span>
        </h2>
        <p className="mt-4 text-sm text-[#DCD0FF]/80 sm:text-base">
          Explore the real-world problems tackled, solutions engineered, and teams behind the top three projects.
        </p>
      </div>

      {/* Project Cards */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {winners.map((winner) => {
          const isExpanded = expandedCard === winner.position;
          const isRevealed = revealedPositions ? revealedPositions[winner.position] : true;

          if (!isRevealed) {
            return (
              <article
                key={winner.position}
                className="glass-panel flex min-h-[320px] flex-col items-center justify-center rounded-3xl border border-[#8B2EFF]/25 p-8 text-center"
              >
                <span className="rounded-full border border-[#8B2EFF]/45 bg-[#8B2EFF]/20 px-3 py-1 font-mono-tech text-xs font-semibold text-[#DCD0FF] uppercase">
                  {winner.rankTitle}
                </span>
                <p className="mt-4 font-display text-lg font-bold text-white">
                  Project Details Locked
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#DCD0FF]/70">
                  Announce the {winner.rankTitle.toLowerCase()} winner on the podium above to unlock this project&apos;s innovation breakdown.
                </p>
              </article>
            );
          }

          return (
            <article
              key={winner.position}
              className="glass-panel flex flex-col justify-between rounded-3xl border border-[#8B2EFF]/30 p-6 transition-all duration-300 hover:border-[#B56BFF]/80 hover:shadow-[0_0_35px_-10px_rgba(139,46,255,0.45)]"
            >
              <div>
                {/* Prototype Image */}
                {winner.projectImageUrl ? (
                  <div className="mb-5 overflow-hidden rounded-2xl border border-white/10 bg-black/50">
                    <img
                      src={winner.projectImageUrl}
                      alt={winner.projectTitle}
                      className="h-44 w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <div className="mb-5 flex h-44 flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-[#8B2EFF]/35 bg-[#050505]/60 text-xs text-[#DCD0FF]/55">
                    <ImageIcon className="h-6 w-6 text-[#B56BFF]/60" />
                    <span>[Project / Prototype Image]</span>
                  </div>
                )}

                {/* Rank & Team */}
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-[#8B2EFF]/45 bg-[#8B2EFF]/20 px-3 py-0.5 font-mono-tech text-[11px] font-semibold text-[#DCD0FF] uppercase">
                    {winner.rankTitle}
                  </span>
                  <span className="font-mono-tech text-xs text-[#B56BFF]">
                    {winner.teamName}
                  </span>
                </div>

                {/* Project Title */}
                <h3 className="mt-3 font-display text-2xl font-bold text-white">
                  {winner.projectTitle}
                </h3>

                {/* Description */}
                <p className="mt-2.5 text-sm leading-relaxed text-[#DCD0FF]/85">
                  {winner.projectDescription}
                </p>

                {/* Team Members */}
                <div className="mt-4 flex flex-wrap items-center gap-1.5">
                  <Users className="mr-1 h-3.5 w-3.5 text-[#B56BFF]" />
                  {winner.teamMembers.map((member, idx) => (
                    <span
                      key={idx}
                      className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-xs text-[#DCD0FF]/90"
                    >
                      {member}
                    </span>
                  ))}
                </div>

                {/* Expandable Problem & Solution Preview */}
                {isExpanded && (
                  <div className="mt-5 space-y-3 border-t border-white/10 pt-4 text-sm">
                    <div>
                      <p className="flex items-center gap-1.5 font-mono-tech text-[11px] font-semibold tracking-wider text-[#B56BFF] uppercase">
                        <Target className="h-3.5 w-3.5" /> Problem Addressed
                      </p>
                      <p className="mt-1 text-[#DCD0FF]/85">{winner.problemAddressed}</p>
                    </div>
                    <div>
                      <p className="flex items-center gap-1.5 font-mono-tech text-[11px] font-semibold tracking-wider text-[#B56BFF] uppercase">
                        <Lightbulb className="h-3.5 w-3.5" /> Proposed Solution
                      </p>
                      <p className="mt-1 text-[#DCD0FF]/85">{winner.proposedSolution}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setExpandedCard(isExpanded ? null : winner.position)
                  }
                  className="flex-1 cursor-pointer rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2.5 text-xs font-semibold text-[#DCD0FF] transition-colors hover:border-[#8B2EFF]/60 hover:text-white"
                >
                  {isExpanded ? 'Hide Summary' : 'Quick Expand'}
                </button>
                <button
                  type="button"
                  onClick={() => onSelectProject(winner)}
                  className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#8B2EFF] px-3 py-2.5 text-xs font-semibold text-white shadow-[0_0_20px_rgba(139,46,255,0.45)] transition-all hover:bg-[#9d4dff]"
                >
                  <span>Full Details</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Interactive Modal Popup */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => onSelectProject(null)}
        >
          <div
            className="glass-panel relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#B56BFF]/50 p-6 shadow-[0_0_60px_rgba(139,46,255,0.5)] sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => onSelectProject(null)}
              aria-label="Close project details"
              className="absolute top-5 right-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#DCD0FF] transition-colors hover:bg-white/15 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="inline-flex rounded-full border border-[#B56BFF]/50 bg-[#8B2EFF]/25 px-3 py-1 font-mono-tech text-xs font-semibold text-[#DCD0FF] uppercase">
              {selectedProject.rankTitle} · {selectedProject.badgeLabel}
            </span>

            <h3
              id="project-modal-title"
              className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl"
            >
              {selectedProject.projectTitle}
            </h3>

            <p className="mt-1 text-sm font-medium text-[#B56BFF]">
              {selectedProject.teamName} — {selectedProject.winnerNames}
            </p>

            {selectedProject.projectImageUrl && (
              <div className="mt-5 overflow-hidden rounded-2xl border border-white/10">
                <img
                  src={selectedProject.projectImageUrl}
                  alt={selectedProject.projectTitle}
                  className="max-h-64 w-full object-cover"
                />
              </div>
            )}

            <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#DCD0FF]/90">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <h4 className="font-mono-tech text-xs font-semibold tracking-wider text-[#B56BFF] uppercase">
                  Team Members
                </h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  {selectedProject.teamMembers.map((m, i) => (
                    <span
                      key={i}
                      className="rounded-lg border border-[#8B2EFF]/35 bg-[#17082B]/80 px-3 py-1 text-xs text-white"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-mono-tech text-xs font-semibold tracking-wider text-[#B56BFF] uppercase">
                  Problem Being Addressed
                </h4>
                <p className="mt-1.5">{selectedProject.problemAddressed}</p>
              </div>

              <div>
                <h4 className="font-mono-tech text-xs font-semibold tracking-wider text-[#B56BFF] uppercase">
                  Proposed Solution
                </h4>
                <p className="mt-1.5">{selectedProject.proposedSolution}</p>
              </div>

              <div>
                <h4 className="font-mono-tech text-xs font-semibold tracking-wider text-[#B56BFF] uppercase">
                  Project Overview
                </h4>
                <p className="mt-1.5">{selectedProject.projectDescription}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
