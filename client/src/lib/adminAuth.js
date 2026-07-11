const SESSION_KEY = 'restaurant_admin_session';

export function loadAdminSession() {
  if (typeof window === 'undefined') return null;

  try {
    const storedValue = window.localStorage.getItem(SESSION_KEY);
    return storedValue ? JSON.parse(storedValue) : null;
  } catch {
    return null;
  }
}

export function saveAdminSession(session) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function clearAdminSession() {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(SESSION_KEY);
}
