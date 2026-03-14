<script setup>
import TodoListItem from '@/components/todo/TodoListItem.vue'

defineProps({
  todos: {
    type: Array,
    required: true,
  },
})

defineEmits(['toggle', 'remove', 'update'])
</script>

<template>
  <TransitionGroup v-if="todos.length" name="todo-list" tag="section" class="todo-list">
    <TodoListItem
      v-for="todo in todos"
      :key="todo.id"
      :todo="todo"
      @remove="$emit('remove', todo.id)"
      @toggle="$emit('toggle', todo.id)"
      @update="(payload) => $emit('update', todo.id, payload)"
    />
  </TransitionGroup>

  <section v-else class="empty-state">
    <div class="empty-orb" />
    <h3>当前没有匹配的任务</h3>
    <p>可以调整筛选条件，或者新增一条任务来继续推进今天的工作。</p>
  </section>
</template>
