<script setup>
import { reactive } from 'vue'

const emit = defineEmits(['submit'])

const draft = reactive({
  title: '',
  notes: '',
  priority: 'medium',
  dueDate: '',
})

function submitForm() {
  if (!draft.title.trim()) return

  emit('submit', { ...draft })
  draft.title = ''
  draft.notes = ''
  draft.priority = 'medium'
  draft.dueDate = ''
}
</script>

<template>
  <aside class="panel composer-panel">
    <div class="panel-header">
      <div>
        <span class="panel-kicker">Create</span>
        <h2>新增任务</h2>
      </div>
      <p>把今天的重要事项快速放进系统。</p>
    </div>

    <form class="composer-form" @submit.prevent="submitForm">
      <label>
        <span>任务标题</span>
        <input
          v-model="draft.title"
          maxlength="60"
          type="text"
          placeholder="例如：准备下周项目复盘"
        />
      </label>

      <label>
        <span>补充说明</span>
        <textarea
          v-model="draft.notes"
          rows="4"
          maxlength="180"
          placeholder="补充上下文、交付标准或需要协作的人。"
        />
      </label>

      <div class="field-row">
        <label>
          <span>优先级</span>
          <select v-model="draft.priority">
            <option value="high">高优先级</option>
            <option value="medium">中优先级</option>
            <option value="low">低优先级</option>
          </select>
        </label>

        <label>
          <span>截止日期</span>
          <input v-model="draft.dueDate" type="date" />
        </label>
      </div>

      <button class="primary-button" type="submit">添加任务</button>
    </form>

    <div class="focus-card">
      <span class="panel-kicker">Value</span>
      <strong>这个版本能讲什么</strong>
      <p>组件拆分、Pinia 状态管理、本地持久化、动效和可维护性设计都已经具备。</p>
    </div>
  </aside>
</template>
