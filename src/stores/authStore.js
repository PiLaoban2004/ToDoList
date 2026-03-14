import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import {
  clearSession,
  loadSession,
  loadUsers,
  normalizeEmail,
  saveSession,
  saveUsers,
} from '@/utils/authHelpers'

export const useAuthStore = defineStore('auth', () => {
  const users = ref(loadUsers())
  const session = ref(loadSession())

  const currentUser = computed(() => {
    if (!session.value?.userId) return null
    return users.value.find((user) => user.id === session.value.userId) ?? null
  })

  const isAuthenticated = computed(() => Boolean(currentUser.value))

  function persistUsers(nextUsers) {
    users.value = nextUsers
    saveUsers(nextUsers)
  }

  function register(payload) {
    const email = normalizeEmail(payload.email)

    if (users.value.some((user) => user.email === email)) {
      throw new Error('该邮箱已经注册，请直接登录。')
    }

    const user = {
      id: crypto.randomUUID(),
      name: payload.name.trim(),
      email,
      password: payload.password,
      createdAt: Date.now(),
    }

    persistUsers([...users.value, user])
    session.value = { userId: user.id }
    saveSession(session.value)

    return user
  }

  function login(payload) {
    const email = normalizeEmail(payload.email)
    const user = users.value.find(
      (candidate) => candidate.email === email && candidate.password === payload.password,
    )

    if (!user) {
      throw new Error('邮箱或密码不正确。')
    }

    session.value = { userId: user.id }
    saveSession(session.value)

    return user
  }

  function logout() {
    session.value = null
    clearSession()
  }

  return {
    currentUser,
    isAuthenticated,
    register,
    login,
    logout,
  }
})
