import AsyncStorage from '@react-native-async-storage/async-storage';
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { TeamItem } from '../sports/types';

export const FAVOURITES_STORAGE_KEY = 'scoreline_favourites';

interface FavouritesState {
  items: TeamItem[];
  isLoaded: boolean;
}

const initialState: FavouritesState = {
  items: [],
  isLoaded: false,
};

export const loadFavouritesThunk = createAsyncThunk<TeamItem[]>(
  'favourites/load',
  async () => {
    const raw = await AsyncStorage.getItem(FAVOURITES_STORAGE_KEY);
    if (!raw) {
      return [];
    }
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as TeamItem[]) : [];
    } catch {
      return [];
    }
  },
);

export const toggleFavouriteThunk = createAsyncThunk<
  TeamItem[],
  TeamItem,
  { state: { favourites: FavouritesState } }
>('favourites/toggleAndPersist', async (team, { getState }) => {
  const current = getState().favourites.items;
  const exists = current.some(item => item.idTeam === team.idTeam);
  const next = exists
    ? current.filter(item => item.idTeam !== team.idTeam)
    : [team, ...current];

  await AsyncStorage.setItem(FAVOURITES_STORAGE_KEY, JSON.stringify(next));
  return next;
});

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState,
  reducers: {
    toggleFavourite(state, action: PayloadAction<TeamItem>) {
      const exists = state.items.some(
        item => item.idTeam === action.payload.idTeam,
      );
      state.items = exists
        ? state.items.filter(item => item.idTeam !== action.payload.idTeam)
        : [action.payload, ...state.items];
    },
    clearFavourites(state) {
      state.items = [];
    },
  },
  extraReducers: builder => {
    builder
      .addCase(loadFavouritesThunk.fulfilled, (state, action) => {
        state.items = action.payload;
        state.isLoaded = true;
      })
      .addCase(loadFavouritesThunk.rejected, state => {
        state.isLoaded = true;
      })
      .addCase(toggleFavouriteThunk.fulfilled, (state, action) => {
        state.items = action.payload;
      });
  },
});

export const { toggleFavourite, clearFavourites } = favouritesSlice.actions;
export default favouritesSlice.reducer;
