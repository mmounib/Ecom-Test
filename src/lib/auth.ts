/** Auth façade — TODO: implémentez une vraie logique côté front (sessionStorage, etc.) */
export function isAuthed(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return Boolean(sessionStorage.getItem('authToken'));
  } catch {
    return false;
  }
}
export function setToken(_email: string) {
  if (typeof window === 'undefined') return;
  const token = `local-${Date.now()}`;
  try {
    sessionStorage.setItem('authToken', token);
    sessionStorage.setItem('authUser', _email);
  } catch {
    // ignore
  }
}
export function clearToken() {
  if (typeof window === 'undefined') return;
  try {
    sessionStorage.removeItem('authToken');
    sessionStorage.removeItem('authUser');
  } catch {
    // ignore
  }
}
