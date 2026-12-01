import type { AuthUser } from './authSlice';
import type { LoginFormValues, RegisterFormValues } from './authSchema';

const DUMMY_JSON_BASE = 'https://dummyjson.com';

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

  if (!response.ok || !data.accessToken) {
    throw new Error(data.message || 'Invalid username or password');
  }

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

  return data;
}
