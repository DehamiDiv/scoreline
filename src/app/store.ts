import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import favouritesReducer from '../features/favourites/favouritesSlice';
import sportsReducer from '../features/sports/sportsSlice';
import themeReducer from '../shared/theme/themeSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    sports: sportsReducer,
    favourites: favouritesReducer,
    theme: themeReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
