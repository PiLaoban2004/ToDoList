<script setup>
defineProps({
  statusOptions: {
    type: Array,
    required: true,
  },
  priorityOptions: {
    type: Array,
    required: true,
  },
  sortOptions: {
    type: Array,
    required: true,
  },
})

defineEmits(['reset'])

const search = defineModel('search')
const statusFilter = defineModel('statusFilter')
const priorityFilter = defineModel('priorityFilter')
const sortBy = defineModel('sortBy')
</script>

<template>
  <div class="toolbar">
    <label class="search-field">
      <span>搜索</span>
      <input v-model="search" type="text" placeholder="按标题或说明检索任务" />
    </label>

    <label>
      <span>状态</span>
      <select v-model="statusFilter">
        <option v-for="option in statusOptions" :key="option.value" :value="option.value">
          {{ option.label }}
        </option>
      </select>
    </label>

    <label>
      <span>优先级</span>
      <select v-model="priorityFilter">
        <option v-for="option in priorityOptions" :key="option.value" :value="option.value">
          {{ option.label }}
        </option>
      </select>
    </label>

    <label>
      <span>排序</span>
      <select v-model="sortBy">
        <option v-for="option in sortOptions" :key="option.value" :value="option.value">
          {{ option.label }}
        </option>
      </select>
    </label>

    <button class="ghost-button" type="button" @click="$emit('reset')">重置筛选</button>
  </div>
</template>
