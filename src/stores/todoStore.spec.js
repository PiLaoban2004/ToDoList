import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useAuthStore } from '@/stores/authStore'
import { useTodoStore } from '@/stores/todoStore'
import { getTodoStorageKey } from '@/utils/todoHelpers'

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

describe('todoStore', () => {
  beforeEach(() => {
    globalThis.localStorage = createStorageMock()
    setActivePinia(createPinia())

    const authStore = useAuthStore()
    authStore.register({
      name: 'Yang',
      email: 'yang@example.com',
      password: 'Demo1234',
    })
  })

  it('adds a todo and persists it', () => {
    const authStore = useAuthStore()
    const store = useTodoStore()
    const initialCount = store.totalCount

    store.addTodo({
      title: '编写项目 README',
      notes: '补充功能亮点和运行说明',
      priority: 'high',
      dueDate: '2026-03-20',
    })

    expect(store.totalCount).toBe(initialCount + 1)
    expect(store.todos[0].title).toBe('编写项目 README')

    const saved = JSON.parse(localStorage.getItem(getTodoStorageKey(authStore.currentUser.id)))
    expect(saved[0].title).toBe('编写项目 README')
  })

  it('toggles and clears completed todos', () => {
    const store = useTodoStore()
    const id = store.todos[0].id

    store.toggleTodo(id)

    expect(store.todos.find((todo) => todo.id === id)?.completed).toBe(true)

    store.clearCompleted()

    expect(store.todos.some((todo) => todo.id === id)).toBe(false)
  })

  it('updates an existing todo', () => {
    const store = useTodoStore()
    const id = store.todos[0].id

    store.updateTodo(id, {
      title: '更新后的任务标题',
      notes: '新的备注',
      priority: 'low',
      dueDate: '2026-03-22',
    })

    const updated = store.todos.find((todo) => todo.id === id)

    expect(updated).toMatchObject({
      title: '更新后的任务标题',
      notes: '新的备注',
      priority: 'low',
      dueDate: '2026-03-22',
    })
  })
})
