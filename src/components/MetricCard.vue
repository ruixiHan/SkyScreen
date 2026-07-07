<template>
  <div class="metric-card">
    <div class="metric-card__icon" :style="{ background: iconBg }">
      <span class="metric-card__icon-text">{{ icon }}</span>
    </div>
    <div class="metric-card__content">
      <div class="metric-card__label">
        {{ label }}
      </div>
      <div class="metric-card__value" :style="{ color: valueColor }">
        {{ formattedValue }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { formatNumber, formatPercent } from '@/utils/format'

const props = defineProps<{
  label: string
  value: number
  unit?: string
  icon?: string
  iconBg?: string
  isPercent?: boolean
}>()

const formattedValue = computed(() => {
  if (props.isPercent) {
    return formatPercent(props.value)
  }
  return formatNumber(props.value) + (props.unit ? props.unit : '')
})

const valueColor = computed(() => {
  if (props.isPercent) {
    return props.value >= 90 ? '#52c41a' : props.value >= 70 ? '#faad14' : '#ff4d4f'
  }
  return '#40a9ff'
})
</script>

<style scoped>
.metric-card {
  background: rgba(16, 28, 58, 0.6);
  border: 1px solid rgba(64, 169, 255, 0.2);
  border-radius: 4px;
  backdrop-filter: blur(8px);
  padding: 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  transition:
    transform 0.3s ease,
    border-color 0.3s ease;
}
.metric-card:hover {
  transform: translateY(-2px);
  border-color: rgba(64, 169, 255, 0.5);
}
.metric-card__icon {
  width: 48px;
  height: 48px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  flex-shrink: 0;
}
.metric-card__content {
  flex: 1;
  min-width: 0;
}
.metric-card__label {
  font-size: 13px;
  color: rgba(230, 247, 255, 0.65);
  margin-bottom: 4px;
}
.metric-card__value {
  font-size: 24px;
  font-weight: 700;
  font-family: 'DIN Alternate', 'Helvetica Neue', Arial, sans-serif;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>
