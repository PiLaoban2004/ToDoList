<script setup>
defineProps({
  totalCount: {
    type: Number,
    required: true,
  },
  completedCount: {
    type: Number,
    required: true,
  },
  activeCount: {
    type: Number,
    required: true,
  },
  overdueCount: {
    type: Number,
    required: true,
  },
  completionRate: {
    type: Number,
    required: true,
  },
  focusTitle: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <section class="hero-card">
    <div class="hero-copy">
      <span class="eyebrow">Vue 3 Todo Workbench</span>
      <h1>TODO</h1>
      <p>
        覆盖新增、编辑、筛选、搜索、统计、批量操作与本地持久化，配合顺滑过渡和响应式布局
      </p>
    </div>

    <div class="hero-metrics">
      <article class="metric-card">
        <span>完成率</span>
        <strong>{{ completionRate }}%</strong>
        <small>{{ completedCount }}/{{ totalCount }} 已完成</small>
      </article>
      <article class="metric-card">
        <span>进行中</span>
        <strong>{{ activeCount }}</strong>
        <small>{{ focusTitle }}</small>
      </article>
      <article class="metric-card alert">
        <span>逾期事项</span>
        <strong>{{ overdueCount }}</strong>
        <small>及时处理风险项</small>
      </article>
    </div>
  </section>
</template>
