<script setup>
import { storeToRefs } from 'pinia'
import AuthGateway from '@/components/auth/AuthGateway.vue'
import TodoWorkspace from '@/components/todo/TodoWorkspace.vue'
import { useAuthStore } from '@/stores/authStore'

const authStore = useAuthStore()
const { isAuthenticated } = storeToRefs(authStore)
</script>

<template>
  <AuthGateway v-if="!isAuthenticated" />
  <TodoWorkspace v-else />
</template>
