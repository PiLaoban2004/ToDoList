import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { AUTH_SESSION_KEY, AUTH_USERS_KEY } from '@/utils/authHelpers'
import { useAuthStore } from '@/stores/authStore'

function createStorageMock() {
  let storage = {}

  return {
    getItem(key) {
      return Object.hasOwn(storage, key) ? storage[key] : null
    },
    setItem(key, value) {
      storage[key] = String(value)
    },
    removeItem(key) {
      delete storage[key]
    },
    clear() {
      storage = {}
    },
  }
}

describe('authStore', () => {
  beforeEach(() => {
    globalThis.localStorage = createStorageMock()
    setActivePinia(createPinia())
  })

  it('registers a user and persists session', () => {
    const store = useAuthStore()

    store.register({
      name: 'Yang',
      email: 'yang@example.com',
      password: 'Demo1234',
    })

    expect(store.isAuthenticated).toBe(true)
    expect(store.currentUser?.email).toBe('yang@example.com')
    expect(JSON.parse(localStorage.getItem(AUTH_USERS_KEY))).toHaveLength(1)
    expect(JSON.parse(localStorage.getItem(AUTH_SESSION_KEY))).toMatchObject({
      userId: store.currentUser?.id,
    })
  })

  it('logs in an existing user', () => {
    const store = useAuthStore()

    store.register({
      name: 'Yang',
      email: 'yang@example.com',
      password: 'Demo1234',
    })
    store.logout()
    store.login({
      email: 'yang@example.com',
      password: 'Demo1234',
    })

    expect(store.currentUser?.name).toBe('Yang')
  })

  it('clears session on logout', () => {
    const store = useAuthStore()

    store.register({
      name: 'Yang',
      email: 'yang@example.com',
      password: 'Demo1234',
    })
    store.logout()

    expect(store.isAuthenticated).toBe(false)
    expect(localStorage.getItem(AUTH_SESSION_KEY)).toBe(null)
  })
})
