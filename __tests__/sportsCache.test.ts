import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  CACHED_TEAMS_KEY,
  loadCachedTeams,
  saveCachedTeams,
} from '../src/features/sports/sportsCache';
import type { TeamItem } from '../src/features/sports/types';

const mockTeams: TeamItem[] = [
  {
    idTeam: '133602',
    strTeam: 'Liverpool',
    strTeamShort: 'LIV',
    strLeague: 'English Premier League',
    strCountry: 'England',
    strStadium: 'Anfield',
    intStadiumCapacity: '61276',
    intFormedYear: '1892',
    strDescriptionEN: null,
    strBadge: null,
    strBanner: null,
  },
];

describe('sportsCache offline storage utilities', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('saveCachedTeams serializes teams to AsyncStorage', async () => {
    await saveCachedTeams(mockTeams);
    expect(AsyncStorage.setItem).toHaveBeenCalledWith(
      CACHED_TEAMS_KEY,
      JSON.stringify(mockTeams),
    );
  });

  test('loadCachedTeams returns parsed teams and handles corrupted JSON safely', async () => {
    (AsyncStorage.getItem as jest.Mock).mockResolvedValueOnce(
      JSON.stringify(mockTeams),
    );
    const loaded = await loadCachedTeams();
    expect(loaded).toEqual(mockTeams);

    (AsyncStorage.getItem as jest.Mock).mockResolvedValueOnce('invalid-json{');
    const fallback = await loadCachedTeams();
    expect(fallback).toEqual([]);
  });
});
