<template>
  <div class="vp-steps">
    <slot />
  </div>
</template>

<style scoped>
.vp-steps {
  position: relative;
  padding-left: 2.25rem;
  margin: 1.5rem 0;
  counter-reset: vp-step;
}

.vp-steps::before {
  content: '';
  position: absolute;
  left: 0.85rem;
  top: 0.5rem;
  bottom: 0.5rem;
  width: 2px;
  background-color: var(--vp-c-divider);
}
</style>