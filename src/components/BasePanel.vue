<template>
  <div class="base-panel">
    <div v-if="title" class="base-panel__header">
      <div class="base-panel__title">
        {{ title }}
      </div>
      <div class="base-panel__line" />
    </div>
    <div class="base-panel__body">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title?: string
}>()
</script>

<style scoped>
.base-panel {
  background: rgba(16, 28, 58, 0.6);
  border: 1px solid rgba(64, 169, 255, 0.2);
  border-radius: 4px;
  backdrop-filter: blur(8px);
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
}
.base-panel__header {
  padding: 12px 16px;
  border-bottom: 1px solid rgba(64, 169, 255, 0.15);
  position: relative;
}
.base-panel__title {
  font-size: 16px;
  font-weight: 600;
  color: #e6f7ff;
  letter-spacing: 1px;
}
.base-panel__line {
  position: absolute;
  bottom: -1px;
  left: 16px;
  width: 40px;
  height: 2px;
  background: linear-gradient(90deg, #40a9ff, transparent);
}
.base-panel__body {
  flex: 1;
  padding: 12px;
  overflow: hidden;
}
</style>
