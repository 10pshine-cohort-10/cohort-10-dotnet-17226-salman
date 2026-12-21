const STORAGE_KEY = 'taskmanager.session'

// Browser storage can be blocked (private mode, strict privacy settings, full disk).
// When it is, the app still works; the session just isn't kept after a page refresh.

// Returns the saved session, or null if there is none or the token has expired
export function loadSession() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) {
      return null
    }

    const session = JSON.parse(saved)
    if (!session?.token || new Date(session.expiresAt) <= new Date()) {
      localStorage.removeItem(STORAGE_KEY)
      return null
    }

    return session
  } catch {
    // Storage blocked or corrupted: just start logged out
    return null
  }
}

export function saveSession(session) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session))
  } catch {
    // Can't persist: stay logged in for this page only
  }
}

export function clearSession() {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Can't reach storage: logout still clears the session in memory
  }
}