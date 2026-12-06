<script setup lang="ts">
defineProps<{ title: string }>()
</script>

<template>
  <div class="vp-step">
    <div class="vp-step-title">{{ title }}</div>
    <div class="vp-step-content">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.vp-step {
  position: relative;
  margin-bottom: 1.5rem;
  counter-increment: vp-step;
}

.vp-step:last-child {
  margin-bottom: 0;
}

.vp-step-title {
  font-weight: 600;
  font-size: 1.05rem;
  line-height: 1.75rem;
  margin-bottom: 0.4rem;
}

.vp-step-title::before {
  content: counter(vp-step);
  position: absolute;
  left: -2.25rem;
  top: 0;
  width: 1.75rem;
  height: 1.75rem;
  border-radius: 50%;
  background-color: var(--vp-c-bg-soft);
  border: 2px solid var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
  font-size: 0.85rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>