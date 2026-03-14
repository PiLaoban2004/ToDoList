export const AUTH_USERS_KEY = 'todo-auth-users'
export const AUTH_SESSION_KEY = 'todo-auth-session'

export function loadUsers() {
  const saved = localStorage.getItem(AUTH_USERS_KEY)

  if (!saved) return []

  try {
    const parsed = JSON.parse(saved)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveUsers(users) {
  localStorage.setItem(AUTH_USERS_KEY, JSON.stringify(users))
}

export function loadSession() {
  const saved = localStorage.getItem(AUTH_SESSION_KEY)

  if (!saved) return null

  try {
    return JSON.parse(saved)
  } catch {
    return null
  }
}

export function saveSession(session) {
  localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(session))
}

export function clearSession() {
  localStorage.removeItem(AUTH_SESSION_KEY)
}

export function normalizeEmail(email) {
  return email.trim().toLowerCase()
}

export function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizeEmail(email))
}

export function validatePassword(password) {
  return /^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(password)
}
