import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { fetchPremierLeagueTeams, fetchTeamById } from './sportsApi';
import type { TeamItem } from './types';

interface SportsState {
  teams: TeamItem[];
  selectedTeam: TeamItem | null;
  isLoading: boolean;
  isRefreshing: boolean;
  error: string | null;
  isDetailsLoading: boolean;
  detailsError: string | null;
}

const initialState: SportsState = {
  teams: [],
  selectedTeam: null,
  isLoading: false,
  isRefreshing: false,
  error: null,
  isDetailsLoading: false,
  detailsError: null,
};

export const fetchTeamsThunk = createAsyncThunk<
  TeamItem[],
  { isRefresh?: boolean } | undefined,
  { rejectValue: string }
>('sports/fetchTeams', async (arg, { rejectWithValue }) => {
  try {
    return await fetchPremierLeagueTeams();
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Unable to fetch teams.';
    return rejectWithValue(message);
  }
});

export const fetchTeamDetailsThunk = createAsyncThunk<
  TeamItem,
  string,
  { rejectValue: string }
>('sports/fetchTeamDetails', async (teamId, { rejectWithValue }) => {
  try {
    return await fetchTeamById(teamId);
  } catch (err) {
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
    },
    clearSelectedTeam(state) {
      state.selectedTeam = null;
      state.detailsError = null;
    },
  },
  extraReducers: builder => {
    builder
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
