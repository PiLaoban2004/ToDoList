<script setup>
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'
import TodoComposer from '@/components/todo/TodoComposer.vue'
import TodoHero from '@/components/todo/TodoHero.vue'
import TodoList from '@/components/todo/TodoList.vue'
import TodoToolbar from '@/components/todo/TodoToolbar.vue'
import { useAuthStore } from '@/stores/authStore'
import { useTodoStore } from '@/stores/todoStore'
import { PRIORITY_OPTIONS, SORT_OPTIONS, STATUS_OPTIONS, sortTodos } from '@/utils/todoHelpers'

const authStore = useAuthStore()
const todoStore = useTodoStore()

const { currentUser } = storeToRefs(authStore)
const { todos, totalCount, completedCount, activeCount, overdueCount, completionRate } =
  storeToRefs(todoStore)

const search = ref('')
const statusFilter = ref('all')
const priorityFilter = ref('all')
const sortBy = ref('smart')

const filteredTodos = computed(() => {
  const term = search.value.trim().toLowerCase()

  return [...todos.value]
    .filter((todo) => {
      const matchesSearch =
        !term ||
        todo.title.toLowerCase().includes(term) ||
        todo.notes.toLowerCase().includes(term)

      const matchesStatus =
        statusFilter.value === 'all' ||
        (statusFilter.value === 'active' && !todo.completed) ||
        (statusFilter.value === 'completed' && todo.completed) ||
        (statusFilter.value === 'overdue' && !todo.completed && todo.dueDate && todoStore.isTodoOverdue(todo))

      const matchesPriority =
        priorityFilter.value === 'all' || todo.priority === priorityFilter.value

      return matchesSearch && matchesStatus && matchesPriority
    })
    .sort((a, b) => sortTodos(a, b, sortBy.value))
})

const todayFocus = computed(() => {
  const candidate = filteredTodos.value.find((todo) => !todo.completed)
  return candidate ? candidate.title : '把当前节奏保持住，今天的事项已经清空。'
})

function resetFilters() {
  search.value = ''
  statusFilter.value = 'all'
  priorityFilter.value = 'all'
  sortBy.value = 'smart'
}
</script>

<template>
  <div class="page-shell">
    <header class="workspace-topbar panel">
      <div>
        <span class="panel-kicker">Workspace</span>
        <h2>你好，{{ currentUser?.name }}</h2>
        <p>今天也把事情安排得清楚一点。</p>
      </div>

      <div class="workspace-actions">
        <div class="user-pill">
          <strong>{{ currentUser?.name }}</strong>
          <span>{{ currentUser?.email }}</span>
        </div>
        <button class="ghost-button" type="button" @click="authStore.logout">退出登录</button>
      </div>
    </header>

    <TodoHero
      :active-count="activeCount"
      :completed-count="completedCount"
      :completion-rate="completionRate"
      :focus-title="todayFocus"
      :overdue-count="overdueCount"
      :total-count="totalCount"
    />

    <section class="workspace-grid">
      <TodoComposer @submit="todoStore.addTodo" />

      <main class="panel board-panel">
        <div class="panel-header board-header">
          <div>
            <span class="panel-kicker">Overview</span>
            <h2>任务面板</h2>
          </div>
          <div class="header-actions">
            <button class="ghost-button" type="button" @click="todoStore.completeAllActive">
              全部完成
            </button>
            <button class="ghost-button danger" type="button" @click="todoStore.clearCompleted">
              清除已完成
            </button>
          </div>
        </div>

        <TodoToolbar
          v-model:priority-filter="priorityFilter"
          v-model:search="search"
          v-model:sort-by="sortBy"
          v-model:status-filter="statusFilter"
          :priority-options="PRIORITY_OPTIONS"
          :sort-options="SORT_OPTIONS"
          :status-options="STATUS_OPTIONS"
          @reset="resetFilters"
        />

        <div class="summary-bar">
          <span>{{ filteredTodos.length }} 条结果</span>
          <span>{{ activeCount }} 条待处理</span>
          <span>{{ completedCount }} 条已完成</span>
        </div>

        <TodoList
          :todos="filteredTodos"
          @remove="todoStore.removeTodo"
          @toggle="todoStore.toggleTodo"
          @update="todoStore.updateTodo"
        />
      </main>
    </section>
  </div>
</template>
