import type { WinnerEntry } from '../types/winner';

/**
 * Centralized data structure for IDEATHON 2026 winning positions.
 * Uses clearly identifiable placeholder fields until official results are published
 * via the Admin Dashboard or updated directly here.
 */
export const DEFAULT_WINNERS: WinnerEntry[] = [
  {
    position: 1,
    badgeLabel: 'CHAMPION',
    rankTitle: 'FIRST PLACE',
    winnerNames: '[First Place Winner Name(s)]',
    teamName: '[1st Place Team Name]',
    teamMembers: [
      '[Team Member 1]',
      '[Team Member 2]',
      '[Team Member 3]',
      '[Team Member 4]',
    ],
    projectTitle: '[1st Place Winning Project Title]',
    projectDescription:
      '[Short summary of the first-place winning project, its core innovation, and real-world impact.]',
    problemAddressed:
      '[Placeholder: Describe the critical problem statement tackled by the Champion team.]',
    proposedSolution:
      '[Placeholder: Describe the proposed solution, architecture, and key differentiators.]',
    projectImageUrl: '',
  },
  {
    position: 2,
    badgeLabel: 'RUNNER-UP',
    rankTitle: 'SECOND PLACE',
    winnerNames: '[Second Place Winner Name(s)]',
    teamName: '[2nd Place Team Name]',
    teamMembers: [
      '[Team Member 1]',
      '[Team Member 2]',
      '[Team Member 3]',
    ],
    projectTitle: '[2nd Place Winning Project Title]',
    projectDescription:
      '[Short summary of the second-place project, highlighting its innovation and execution.]',
    problemAddressed:
      '[Placeholder: Describe the problem statement addressed by the Runner-Up team.]',
    proposedSolution:
      '[Placeholder: Describe the proposed solution and how it solves the challenge.]',
    projectImageUrl: '',
  },
  {
    position: 3,
    badgeLabel: 'SECOND RUNNER-UP',
    rankTitle: 'THIRD PLACE',
    winnerNames: '[Third Place Winner Name(s)]',
    teamName: '[3rd Place Team Name]',
    teamMembers: [
      '[Team Member 1]',
      '[Team Member 2]',
      '[Team Member 3]',
    ],
    projectTitle: '[3rd Place Winning Project Title]',
    projectDescription:
      '[Short summary of the third-place project, showcasing its creativity and potential.]',
    problemAddressed:
      '[Placeholder: Describe the problem statement addressed by the Second Runner-Up team.]',
    proposedSolution:
      '[Placeholder: Describe the proposed solution and its practical value.]',
    projectImageUrl: '',
  },
];

export const EVENT_METADATA = {
  organizer: 'ENTREPRENEURSHIP DEVELOPMENT CLUB',
  affiliation: 'NIAT × CDU',
  eventName: 'IDEATHON 2026',
  tagline: 'INNOVATE. BUILD. PITCH.',
  heroAnnouncement: 'THE WINNERS ARE HERE!',
  heroSubtitle:
    'Celebrating the minds that dared to think differently and transform ideas into possibilities.',
  centralMessage: 'IDEAS CREATE IMPACT. INNOVATION CREATES THE FUTURE.',
  poweredBy: 'GLOWROVA',
} as const;
