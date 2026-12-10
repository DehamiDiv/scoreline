import type { TeamItem } from './types';

const SPORTS_DB_BASE = 'https://www.thesportsdb.com/api/v1/json/123';

interface TeamsApiResponse {
  teams: TeamItem[] | null;
}

export async function fetchPremierLeagueTeams(): Promise<TeamItem[]> {
  const response = await fetch(
    `${SPORTS_DB_BASE}/search_all_teams.php?l=English%20Premier%20League`,
  );

  if (!response.ok) {
    throw new Error('Failed to load sports teams. Please try again.');
  }

  const data = (await response.json()) as TeamsApiResponse;
  return data.teams ?? [];
}

export async function fetchTeamById(teamId: string): Promise<TeamItem> {
  const response = await fetch(
    `${SPORTS_DB_BASE}/lookupteam.php?id=${encodeURIComponent(teamId)}`,
  );

  if (!response.ok) {
    throw new Error('Failed to load team details. Please try again.');
  }

  const data = (await response.json()) as TeamsApiResponse;
  const team = data.teams?.[0];
  if (!team) {
    throw new Error('Team details not found.');
  }
  return team;
}
