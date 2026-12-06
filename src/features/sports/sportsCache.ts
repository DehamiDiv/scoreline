import AsyncStorage from '@react-native-async-storage/async-storage';
import type { TeamItem } from './types';

export const CACHED_TEAMS_KEY = 'scoreline_cached_teams';

export async function saveCachedTeams(teams: TeamItem[]): Promise<void> {
  await AsyncStorage.setItem(CACHED_TEAMS_KEY, JSON.stringify(teams));
}

export async function loadCachedTeams(): Promise<TeamItem[]> {
  const raw = await AsyncStorage.getItem(CACHED_TEAMS_KEY);
  if (!raw) {
    return [];
  }
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as TeamItem[]) : [];
  } catch {
    return [];
  }
}
