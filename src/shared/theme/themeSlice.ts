import AsyncStorage from '@react-native-async-storage/async-storage';
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';

const THEME_STORAGE_KEY = 'scoreline_theme_is_dark';

interface ThemeState {
  isDark: boolean;
  isLoaded: boolean;
}

const initialState: ThemeState = {
  isDark: false,
  isLoaded: false,
};

export const loadPersistedTheme = createAsyncThunk<boolean>(
  'theme/loadPersisted',
  async () => {
    const stored = await AsyncStorage.getItem(THEME_STORAGE_KEY);
    return stored === 'true';
  },
);

export const toggleAndPersistTheme = createAsyncThunk<boolean, boolean>(
  'theme/toggleAndPersist',
  async nextIsDark => {
    await AsyncStorage.setItem(THEME_STORAGE_KEY, String(nextIsDark));
    return nextIsDark;
  },
);

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setDarkMode(state, action: PayloadAction<boolean>) {
      state.isDark = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(loadPersistedTheme.fulfilled, (state, action) => {
        state.isDark = action.payload;
        state.isLoaded = true;
      })
      .addCase(loadPersistedTheme.rejected, state => {
        state.isLoaded = true;
      })
      .addCase(toggleAndPersistTheme.fulfilled, (state, action) => {
        state.isDark = action.payload;
      });
  },
});

export const { setDarkMode } = themeSlice.actions;
export default themeSlice.reducer;
