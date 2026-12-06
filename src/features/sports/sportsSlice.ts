import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { fetchPremierLeagueTeams, fetchTeamById } from './sportsApi';
import { loadCachedTeams, saveCachedTeams } from './sportsCache';
import type { TeamItem } from './types';

interface SportsState {
  teams: TeamItem[];
  selectedTeam: TeamItem | null;
  isLoading: boolean;
  isRefreshing: boolean;
  isFromCache: boolean;
  error: string | null;
  isDetailsLoading: boolean;
  detailsError: string | null;
}

const initialState: SportsState = {
  teams: [],
  selectedTeam: null,
  isLoading: false,
  isRefreshing: false,
  isFromCache: false,
  error: null,
  isDetailsLoading: false,
  detailsError: null,
};

export const loadCachedTeamsThunk = createAsyncThunk<TeamItem[]>(
  'sports/loadCachedTeams',
  async () => {
    return loadCachedTeams();
  },
);

export const fetchTeamsThunk = createAsyncThunk<
  TeamItem[],
  { isRefresh?: boolean } | undefined,
  { rejectValue: string }
>('sports/fetchTeams', async (_arg, { rejectWithValue }) => {
  try {
    const teams = await fetchPremierLeagueTeams();
    await saveCachedTeams(teams);
    return teams;
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Unable to fetch teams.';
    return rejectWithValue(message);
  }
});

export const fetchTeamDetailsThunk = createAsyncThunk<
  TeamItem,
  string,
  {
    state: { sports: SportsState; favourites: { items: TeamItem[] } };
    rejectValue: string;
  }
>('sports/fetchTeamDetails', async (teamId, { getState, rejectWithValue }) => {
  try {
    return await fetchTeamById(teamId);
  } catch (err) {
    const state = getState();
    const fromState =
      state.sports.teams.find(t => t.idTeam === teamId) ??
      state.favourites.items.find(t => t.idTeam === teamId);
    if (fromState) {
      return fromState;
    }

    const cached = await loadCachedTeams();
    const fromCache = cached.find(t => t.idTeam === teamId);
    if (fromCache) {
      return fromCache;
    }

    const message =
      err instanceof Error ? err.message : 'Unable to fetch team details.';
    return rejectWithValue(message);
  }
});

const sportsSlice = createSlice({
  name: 'sports',
  initialState,
  reducers: {
    setCachedTeams(state, action: PayloadAction<TeamItem[]>) {
      state.teams = action.payload;
      state.isFromCache = true;
    },
    clearSelectedTeam(state) {
      state.selectedTeam = null;
      state.detailsError = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(loadCachedTeamsThunk.fulfilled, (state, action) => {
        if (state.teams.length === 0 && action.payload.length > 0) {
          state.teams = action.payload;
          state.isFromCache = true;
        }
      })
      .addCase(fetchTeamsThunk.pending, (state, action) => {
        if (action.meta.arg?.isRefresh) {
          state.isRefreshing = true;
        } else {
          state.isLoading = true;
        }
        state.error = null;
      })
      .addCase(fetchTeamsThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isRefreshing = false;
        state.teams = action.payload;
        state.isFromCache = false;
      })
      .addCase(fetchTeamsThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isRefreshing = false;
        state.error = action.payload ?? 'Failed to load teams';
      })
      .addCase(fetchTeamDetailsThunk.pending, state => {
        state.isDetailsLoading = true;
        state.detailsError = null;
      })
      .addCase(fetchTeamDetailsThunk.fulfilled, (state, action) => {
        state.isDetailsLoading = false;
        state.selectedTeam = action.payload;
      })
      .addCase(fetchTeamDetailsThunk.rejected, (state, action) => {
        state.isDetailsLoading = false;
        state.detailsError = action.payload ?? 'Failed to load team details';
      });
  },
});

export const { setCachedTeams, clearSelectedTeam } = sportsSlice.actions;
export default sportsSlice.reducer;
