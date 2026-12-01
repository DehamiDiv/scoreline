import * as Keychain from 'react-native-keychain';
import type { AuthUser } from './authSlice';

const SERVICE_NAME = 'com.scoreline.auth';

export interface StoredSession {
  token: string;
  user: AuthUser;
}

/** Securely persist auth token and user profile in Keychain/Keystore. */
export async function saveAuthSession(session: StoredSession): Promise<void> {
  await Keychain.setGenericPassword(
    session.user.username,
    JSON.stringify(session),
    { service: SERVICE_NAME },
  );
}

/** Retrieve persisted auth session from Keychain/Keystore if present. */
export async function loadAuthSession(): Promise<StoredSession | null> {
  const credentials = await Keychain.getGenericPassword({
    service: SERVICE_NAME,
  });
  if (!credentials) {
    return null;
  }
  try {
    return JSON.parse(credentials.password) as StoredSession;
  } catch {
    return null;
  }
}

/** Clear stored credentials from Keychain/Keystore on logout. */
export async function clearAuthSession(): Promise<void> {
  await Keychain.resetGenericPassword({ service: SERVICE_NAME });
}
