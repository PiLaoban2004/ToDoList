export const STORAGE_KEY = 'interview-todo-workbench'

export const PRIORITY_OPTIONS = [
  { label: '全部', value: 'all' },
  { label: '高优先级', value: 'high' },
  { label: '中优先级', value: 'medium' },
  { label: '低优先级', value: 'low' },
]

export const STATUS_OPTIONS = [
  { label: '全部', value: 'all' },
  { label: '进行中', value: 'active' },
  { label: '已完成', value: 'completed' },
  { label: '已逾期', value: 'overdue' },
]

export const SORT_OPTIONS = [
  { label: '智能排序', value: 'smart' },
  { label: '最近创建', value: 'latest' },
  { label: '截止日期', value: 'due' },
  { label: '优先级', value: 'priority' },
]

export function createSeedTodos() {
  return [
    {
      id: crypto.randomUUID(),
      title: '完善首页交互动效',
      notes: '补充空状态动画和列表进入过渡，提升第一屏体验。',
      completed: false,
      priority: 'high',
      dueDate: '2026-03-16',
      createdAt: Date.now() - 1000 * 60 * 60 * 5,
    },
    {
      id: crypto.randomUUID(),
      title: '补齐单元测试边界用例',
      notes: '覆盖空输入、重复提交、批量完成后统计刷新。',
      completed: false,
      priority: 'medium',
      dueDate: '2026-03-18',
      createdAt: Date.now() - 1000 * 60 * 60 * 26,
    },
    {
      id: crypto.randomUUID(),
      title: '整理项目亮点',
      notes: '准备面试时可讲的状态管理、性能和可访问性设计。',
      completed: true,
      priority: 'low',
      dueDate: '2026-03-12',
      createdAt: Date.now() - 1000 * 60 * 60 * 48,
    },
  ]
}

export function getTodoStorageKey(userId) {
  return `${STORAGE_KEY}:${userId}`
}

export function loadTodos(userId) {
  if (!userId) return []

  const saved = localStorage.getItem(getTodoStorageKey(userId))

  if (!saved) return createSeedTodos()

  try {
    const parsed = JSON.parse(saved)
    return Array.isArray(parsed) ? parsed : createSeedTodos()
  } catch {
    return createSeedTodos()
  }
}

export function saveTodos(userId, todos) {
  if (!userId) return
  localStorage.setItem(getTodoStorageKey(userId), JSON.stringify(todos))
}

export function isOverdue(dateString) {
  const target = new Date(`${dateString}T23:59:59`).getTime()
  return target < Date.now()
}

export function formatDueDate(dateString) {
  if (!dateString) return '未设置日期'

  const date = new Date(`${dateString}T00:00:00`)

  return new Intl.DateTimeFormat('zh-CN', {
    month: 'short',
    day: 'numeric',
    weekday: 'short',
  }).format(date)
}

export function relativeDueText(todo) {
  if (!todo.dueDate) return '灵活安排'

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const due = new Date(`${todo.dueDate}T00:00:00`)
  const diff = Math.round((due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))

  if (diff === 0) return '今天截止'
  if (diff === 1) return '明天处理'
  if (diff > 1) return `${diff} 天后`
  if (diff === -1) return '已逾期 1 天'
  return `已逾期 ${Math.abs(diff)} 天`
}

export function priorityLabel(priority) {
  return { high: '高优先级', medium: '中优先级', low: '低优先级' }[priority]
}

export function sortTodos(a, b, mode) {
  const priorityScore = { high: 0, medium: 1, low: 2 }
  const aDue = a.dueDate ? new Date(a.dueDate).getTime() : Number.MAX_SAFE_INTEGER
  const bDue = b.dueDate ? new Date(b.dueDate).getTime() : Number.MAX_SAFE_INTEGER

  if (mode === 'latest') return b.createdAt - a.createdAt
  if (mode === 'due') return aDue - bDue
  if (mode === 'priority') return priorityScore[a.priority] - priorityScore[b.priority]

  if (a.completed !== b.completed) return Number(a.completed) - Number(b.completed)
  if (priorityScore[a.priority] !== priorityScore[b.priority]) {
    return priorityScore[a.priority] - priorityScore[b.priority]
  }
  if (aDue !== bDue) return aDue - bDue
  return b.createdAt - a.createdAt
}
