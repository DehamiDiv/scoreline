import themeReducer, {
  loadPersistedTheme,
  setDarkMode,
} from '../src/shared/theme/themeSlice';

describe('themeSlice reducer', () => {
  test('setDarkMode updates dark mode preference', () => {
    const initial = { isDark: false, isLoaded: false };
    const next = themeReducer(initial, setDarkMode(true));
    expect(next.isDark).toBe(true);
  });

  test('loadPersistedTheme.fulfilled sets isDark and marks isLoaded', () => {
    const initial = { isDark: false, isLoaded: false };
    const next = themeReducer(
      initial,
      loadPersistedTheme.fulfilled(true, 'requestId'),
    );
    expect(next.isDark).toBe(true);
    expect(next.isLoaded).toBe(true);
  });
});
