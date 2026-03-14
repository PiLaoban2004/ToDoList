import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { useAuthStore } from '@/stores/authStore'
import { isOverdue, loadTodos, saveTodos } from '@/utils/todoHelpers'

export const useTodoStore = defineStore('todo', () => {
  const authStore = useAuthStore()
  const todos = ref([])

  watch(
    () => authStore.currentUser?.id,
    (userId) => {
      todos.value = userId ? loadTodos(userId) : []
    },
    { immediate: true },
  )

  const totalCount = computed(() => todos.value.length)
  const completedCount = computed(() => todos.value.filter((todo) => todo.completed).length)
  const activeCount = computed(() => totalCount.value - completedCount.value)
  const overdueCount = computed(() =>
    todos.value.filter((todo) => !todo.completed && todo.dueDate && isOverdue(todo.dueDate)).length,
  )
  const completionRate = computed(() =>
    totalCount.value ? Math.round((completedCount.value / totalCount.value) * 100) : 0,
  )

  function persist(nextTodos) {
    const userId = authStore.currentUser?.id
    todos.value = nextTodos
    saveTodos(userId, nextTodos)
  }

  function addTodo(payload) {
    const title = payload.title.trim()
    const notes = payload.notes.trim()

    if (!title) return

    persist([
      {
        id: crypto.randomUUID(),
        title,
        notes,
        completed: false,
        priority: payload.priority,
        dueDate: payload.dueDate,
        createdAt: Date.now(),
      },
      ...todos.value,
    ])
  }

  function updateTodo(id, payload) {
    const title = payload.title.trim()
    const notes = payload.notes.trim()

    if (!title) return

    persist(
      todos.value.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              title,
              notes,
              priority: payload.priority,
              dueDate: payload.dueDate,
            }
          : todo,
      ),
    )
  }

  function removeTodo(id) {
    persist(todos.value.filter((todo) => todo.id !== id))
  }

  function toggleTodo(id) {
    persist(
      todos.value.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    )
  }

  function clearCompleted() {
    persist(todos.value.filter((todo) => !todo.completed))
  }

  function completeAllActive() {
    persist(todos.value.map((todo) => ({ ...todo, completed: true })))
  }

  function isTodoOverdue(todo) {
    return Boolean(todo.dueDate) && isOverdue(todo.dueDate)
  }

  return {
    todos,
    totalCount,
    completedCount,
    activeCount,
    overdueCount,
    completionRate,
    addTodo,
    updateTodo,
    removeTodo,
    toggleTodo,
    clearCompleted,
    completeAllActive,
    isTodoOverdue,
  }
})
