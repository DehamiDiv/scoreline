import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { loginWithDummyJson, registerWithDummyJson } from './authApi';
import type { LoginFormValues, RegisterFormValues } from './authSchema';
import {
  clearAuthSession,
  loadAuthSession,
  saveAuthSession,
  StoredSession,
} from './keychain';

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
  isLoading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  token: null,
  isRestoring: true,
  isLoading: false,
  error: null,
};

export const restoreSession = createAsyncThunk<StoredSession | null>(
  'auth/restoreSession',
  async () => {
    return loadAuthSession();
  },
);

export const loginThunk = createAsyncThunk<
  StoredSession,
  LoginFormValues,
  { rejectValue: string }
>('auth/login', async (values, { rejectWithValue }) => {
  try {
    const session = await loginWithDummyJson(values);
    await saveAuthSession(session);
    return session;
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Unable to sign in. Please retry.';
    return rejectWithValue(message);
  }
});

export const registerThunk = createAsyncThunk<
  void,
  RegisterFormValues,
  { rejectValue: string }
>('auth/register', async (values, { rejectWithValue }) => {
  try {
    await registerWithDummyJson(values);
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Unable to register. Please retry.';
    return rejectWithValue(message);
  }
});

export const logoutThunk = createAsyncThunk('auth/logout', async () => {
  await clearAuthSession();
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearAuthError(state) {
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(restoreSession.pending, state => {
        state.isRestoring = true;
      })
      .addCase(restoreSession.fulfilled, (state, action) => {
        state.isRestoring = false;
        if (action.payload) {
          state.user = action.payload.user;
          state.token = action.payload.token;
        }
      })
      .addCase(restoreSession.rejected, state => {
        state.isRestoring = false;
      })
      .addCase(loginThunk.pending, state => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? 'Login failed';
      })
      .addCase(registerThunk.pending, state => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(registerThunk.fulfilled, state => {
        state.isLoading = false;
      })
      .addCase(registerThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? 'Registration failed';
      })
      .addCase(logoutThunk.fulfilled, state => {
        state.user = null;
        state.token = null;
        state.error = null;
      });
  },
});

export const { clearAuthError } = authSlice.actions;
export default authSlice.reducer;
