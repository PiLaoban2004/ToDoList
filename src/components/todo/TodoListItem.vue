<script setup>
import { reactive, ref } from 'vue'
import { formatDueDate, isOverdue, priorityLabel, relativeDueText } from '@/utils/todoHelpers'

const props = defineProps({
  todo: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['toggle', 'remove', 'update'])

const editing = ref(false)
const editDraft = reactive(createEditDraft(props.todo))

function createEditDraft(todo) {
  return {
    title: todo.title,
    notes: todo.notes,
    priority: todo.priority,
    dueDate: todo.dueDate,
  }
}

function startEdit() {
  Object.assign(editDraft, createEditDraft(props.todo))
  editing.value = true
}

function saveEdit() {
  emit('update', { ...editDraft })
  editing.value = false
}

function cancelEdit() {
  Object.assign(editDraft, createEditDraft(props.todo))
  editing.value = false
}
</script>

<template>
  <article
    class="todo-card"
    :class="[
      `priority-${todo.priority}`,
      { done: todo.completed, overdue: !todo.completed && todo.dueDate && isOverdue(todo.dueDate) },
    ]"
  >
    <div class="todo-topline">
      <label class="checkbox-wrap">
        <input :checked="todo.completed" type="checkbox" @change="$emit('toggle')" />
        <span class="checkbox-ui" />
      </label>

      <div class="todo-meta">
        <span class="priority-pill">{{ priorityLabel(todo.priority) }}</span>
        <span class="due-pill">{{ formatDueDate(todo.dueDate) }}</span>
        <span class="state-pill" :class="{ warning: !todo.completed && todo.dueDate && isOverdue(todo.dueDate) }">
          {{ todo.completed ? '已完成' : relativeDueText(todo) }}
        </span>
      </div>
    </div>

    <template v-if="editing">
      <div class="edit-grid">
        <input v-model="editDraft.title" maxlength="60" type="text" />
        <textarea v-model="editDraft.notes" rows="3" maxlength="180" />
        <div class="field-row">
          <select v-model="editDraft.priority">
            <option value="high">高优先级</option>
            <option value="medium">中优先级</option>
            <option value="low">低优先级</option>
          </select>
          <input v-model="editDraft.dueDate" type="date" />
        </div>
        <div class="card-actions">
          <button class="primary-button small" type="button" @click="saveEdit">保存</button>
          <button class="ghost-button small" type="button" @click="cancelEdit">取消</button>
        </div>
      </div>
    </template>

    <template v-else>
      <div class="todo-content">
        <h3>{{ todo.title }}</h3>
        <p>{{ todo.notes || '当前任务没有额外说明，可以继续补充更清晰的执行上下文。' }}</p>
      </div>

      <div class="card-actions">
        <button class="ghost-button small" type="button" @click="startEdit">编辑</button>
        <button class="ghost-button small danger" type="button" @click="$emit('remove')">删除</button>
      </div>
    </template>
  </article>
</template>
