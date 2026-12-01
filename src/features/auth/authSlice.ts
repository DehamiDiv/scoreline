import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface AuthUser {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  image?: string;
}

interface AuthState {
  user: AuthUser | null;
  token: string | null;
  isRestoring: boolean;
}

const initialState: AuthState = {
  user: null,
  token: null,
  isRestoring: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setSession(state, action: PayloadAction<{ user: AuthUser; token: string }>) {
      state.user = action.payload.user;
      state.token = action.payload.token;
    },
    clearSession(state) {
      state.user = null;
      state.token = null;
    },
    setRestoring(state, action: PayloadAction<boolean>) {
      state.isRestoring = action.payload;
    },
  },
});

export const { setSession, clearSession, setRestoring } = authSlice.actions;
export default authSlice.reducer;
