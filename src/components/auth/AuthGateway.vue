<script setup>
import { computed, reactive, ref } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import { validateEmail, validatePassword } from '@/utils/authHelpers'

const authStore = useAuthStore()
const mode = ref('login')
const errorMessage = ref('')

const loginForm = reactive({
  email: '',
  password: '',
})

const registerForm = reactive({
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
})

const passwordChecks = computed(() => [
  {
    label: '至少 8 位字符',
    passed: registerForm.password.length >= 8,
  },
  {
    label: '包含字母和数字',
    passed: validatePassword(registerForm.password),
  },
  {
    label: '两次输入保持一致',
    passed: registerForm.password && registerForm.password === registerForm.confirmPassword,
  },
])

function switchMode(nextMode) {
  mode.value = nextMode
  errorMessage.value = ''
}

function submitLogin() {
  errorMessage.value = ''

  if (!validateEmail(loginForm.email)) {
    errorMessage.value = '请输入有效邮箱地址。'
    return
  }

  if (!loginForm.password) {
    errorMessage.value = '请输入登录密码。'
    return
  }

  try {
    authStore.login(loginForm)
  } catch (error) {
    errorMessage.value = error.message
  }
}

function submitRegister() {
  errorMessage.value = ''

  if (registerForm.name.trim().length < 2) {
    errorMessage.value = '昵称至少需要 2 个字符。'
    return
  }

  if (!validateEmail(registerForm.email)) {
    errorMessage.value = '请输入有效邮箱地址。'
    return
  }

  if (!validatePassword(registerForm.password)) {
    errorMessage.value = '密码至少 8 位，并同时包含字母和数字。'
    return
  }

  if (registerForm.password !== registerForm.confirmPassword) {
    errorMessage.value = '两次输入的密码不一致。'
    return
  }

  try {
    authStore.register(registerForm)
  } catch (error) {
    errorMessage.value = error.message
  }
}
</script>

<template>
  <section class="auth-shell">
    <div class="auth-showcase">
      <span class="eyebrow">Todo Workbench</span>
      <h1>先登录，再把今天的优先事项管理好。</h1>
      <p>
        这是一个前端本地演示版认证系统，包含注册、登录、会话持久化和按用户隔离的数据空间，适合面试展示完整业务流。
      </p>

      <div class="auth-feature-grid">
        <article class="auth-feature-card">
          <strong>本地会话</strong>
          <span>刷新页面后保持登录状态</span>
        </article>
        <article class="auth-feature-card">
          <strong>用户隔离</strong>
          <span>每个账号拥有独立任务列表</span>
        </article>
        <article class="auth-feature-card">
          <strong>表单校验</strong>
          <span>覆盖邮箱、密码强度与重复校验</span>
        </article>
      </div>

      <div class="auth-highlight">
        <div class="highlight-orb" />
        <div>
          <span class="panel-kicker">Interview Angle</span>
          <p>你可以围绕状态设计、表单校验、存储建模和组件拆分来讲这个登录系统。</p>
        </div>
      </div>
    </div>

    <div class="auth-panel">
      <div class="auth-tabs">
        <button
          class="auth-tab"
          :class="{ active: mode === 'login' }"
          type="button"
          @click="switchMode('login')"
        >
          登录
        </button>
        <button
          class="auth-tab"
          :class="{ active: mode === 'register' }"
          type="button"
          @click="switchMode('register')"
        >
          注册
        </button>
      </div>

      <div class="panel-header">
        <div>
          <span class="panel-kicker">{{ mode === 'login' ? 'Welcome Back' : 'Create Account' }}</span>
          <h2>{{ mode === 'login' ? '登录你的工作台' : '创建新的账号' }}</h2>
        </div>
        <p>
          {{
            mode === 'login'
              ? '输入邮箱和密码，继续管理你的待办清单。'
              : '注册后会自动登录，并为你初始化一份独立的任务数据。'
          }}
        </p>
      </div>

      <form v-if="mode === 'login'" class="composer-form auth-form" @submit.prevent="submitLogin">
        <label>
          <span>邮箱地址</span>
          <input v-model="loginForm.email" type="email" placeholder="you@example.com" />
        </label>

        <label>
          <span>登录密码</span>
          <input v-model="loginForm.password" type="password" placeholder="请输入密码" />
        </label>

        <p v-if="errorMessage" class="form-error">{{ errorMessage }}</p>

        <button class="primary-button" type="submit">立即登录</button>
      </form>

      <form v-else class="composer-form auth-form" @submit.prevent="submitRegister">
        <label>
          <span>昵称</span>
          <input v-model="registerForm.name" type="text" maxlength="24" placeholder="例如：Yang" />
        </label>

        <label>
          <span>邮箱地址</span>
          <input v-model="registerForm.email" type="email" placeholder="you@example.com" />
        </label>

        <label>
          <span>密码</span>
          <input v-model="registerForm.password" type="password" placeholder="至少 8 位，包含字母和数字" />
        </label>

        <label>
          <span>确认密码</span>
          <input v-model="registerForm.confirmPassword" type="password" placeholder="再次输入密码" />
        </label>

        <div class="password-checks">
          <span
            v-for="item in passwordChecks"
            :key="item.label"
            class="check-chip"
            :class="{ passed: item.passed }"
          >
            {{ item.label }}
          </span>
        </div>

        <p v-if="errorMessage" class="form-error">{{ errorMessage }}</p>

        <button class="primary-button" type="submit">创建账号</button>
      </form>
    </div>
  </section>
</template>
