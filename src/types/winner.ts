export type WinnerPosition = 1 | 2 | 3;

export interface WinnerEntry {
  position: WinnerPosition;
  badgeLabel: string;
  rankTitle: string;
  winnerNames: string;
  teamName: string;
  teamMembers: string[];
  projectTitle: string;
  projectDescription: string;
  problemAddressed: string;
  proposedSolution: string;
  projectImageUrl: string;
  updatedAt?: string;
}

export interface WinnerRecordRow {
  position: WinnerPosition;
  published_data: WinnerEntry | null;
  draft_data: WinnerEntry | null;
  is_published: boolean;
  updated_at: string;
}
