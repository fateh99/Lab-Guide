import { safeSessionStorage } from './safeStorage';

// Non-secret UI hint helpers (actual authorization is enforced server-side via HttpOnly cookies)
export const ADMIN_SESSION_STORAGE_KEY = 'lab_guide_admin_session';

export function isAdminAuthenticated(): boolean {
  return safeSessionStorage.getItem(ADMIN_SESSION_STORAGE_KEY) === 'true';
}

export function setAdminAuthenticated(auth: boolean): void {
  if (auth) {
    safeSessionStorage.setItem(ADMIN_SESSION_STORAGE_KEY, 'true');
  } else {
    safeSessionStorage.removeItem(ADMIN_SESSION_STORAGE_KEY);
    safeSessionStorage.removeItem('lab_guide_admin_token');
  }
}
