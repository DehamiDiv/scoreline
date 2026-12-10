import AsyncStorage from '@react-native-async-storage/async-storage';
import type { AuthUser } from './authSlice';
import type { LoginFormValues, RegisterFormValues } from './authSchema';

const DUMMY_JSON_BASE = 'https://dummyjson.com';
const REGISTERED_USERS_KEY = 'scoreline_registered_users';

interface StoredRegisteredUser extends RegisterFormValues {
  id: number;
}

interface DummyLoginResponse {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image?: string;
  accessToken: string;
  message?: string;
}

interface DummyRegisterResponse {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  message?: string;
}

async function getRegisteredUsers(): Promise<StoredRegisteredUser[]> {
  const raw = await AsyncStorage.getItem(REGISTERED_USERS_KEY);
  if (!raw) {
    return [];
  }
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredRegisteredUser[]) : [];
  } catch {
    return [];
  }
}

export async function loginWithDummyJson(
  values: LoginFormValues,
): Promise<{ user: AuthUser; token: string }> {
  const response = await fetch(`${DUMMY_JSON_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: values.username,
      password: values.password,
      expiresInMins: 60,
    }),
  });

  const data = (await response.json()) as DummyLoginResponse;

  if (response.ok && data.accessToken) {
    return {
      token: data.accessToken,
      user: {
        id: data.id,
        username: data.username,
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        image: data.image,
      },
    };
  }

  // DummyJSON's /users/add is simulated and doesn't persist new accounts on its server,
  // so allow signing in with accounts registered in this app as well.
  const registeredUsers = await getRegisteredUsers();
  const matched = registeredUsers.find(
    u =>
      u.username.toLowerCase() === values.username.toLowerCase() &&
      u.password === values.password,
  );

  if (matched) {
    return {
      token: `local-session-${matched.id}-${Date.now()}`,
      user: {
        id: matched.id,
        username: matched.username,
        firstName: matched.firstName,
        lastName: matched.lastName,
        email: matched.email,
      },
    };
  }

  throw new Error(data.message || 'Invalid username or password');
}

export async function registerWithDummyJson(
  values: RegisterFormValues,
): Promise<DummyRegisterResponse> {
  const response = await fetch(`${DUMMY_JSON_BASE}/users/add`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(values),
  });

  const data = (await response.json()) as DummyRegisterResponse;

  if (!response.ok) {
    throw new Error(data.message || 'Registration failed. Please try again.');
  }

  const existing = await getRegisteredUsers();
  const filtered = existing.filter(
    u => u.username.toLowerCase() !== values.username.toLowerCase(),
  );
  await AsyncStorage.setItem(
    REGISTERED_USERS_KEY,
    JSON.stringify([...filtered, { ...values, id: data.id || Date.now() }]),
  );

  return data;
}
