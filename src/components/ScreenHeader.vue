<template>
  <header class="screen-header">
    <div class="screen-header__left">
      <div class="screen-header__logo">S</div>
      <div class="screen-header__brand">
        <div class="screen-header__title">天际数据大屏</div>
        <div class="screen-header__subtitle">SkyScreen</div>
      </div>
    </div>
    <div class="screen-header__center">
      <div class="screen-header__decorator" />
      <h1 class="screen-header__main-title">服务器集群实时监控中心</h1>
      <div class="screen-header__decorator" />
    </div>
    <div class="screen-header__right">
      <div class="screen-header__meta">
        <span class="screen-header__meta-item">
          数据时段 <b>{{ timeRange }}</b>
        </span>
        <span class="screen-header__meta-item" :class="{ 'is-alert': alertCount > 0 }">
          告警 <b>{{ alertCount }}</b>
        </span>
      </div>
      <div class="screen-header__time">
        <span class="screen-header__date">{{ date }}</span>
        <span class="screen-header__clock">{{ clock }}</span>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useDashboardStore } from '@/stores/dashboardStore'

const store = useDashboardStore()

const date = ref('')
const clock = ref('')

const timeRange = computed(() => store.data?.timeRange ?? '加载中...')
const alertCount = computed(() => store.data?.kpi.alertCount ?? 0)

function updateTime() {
  const now = new Date()
  const pad = (n: number) => n.toString().padStart(2, '0')
  const weekDays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']
  date.value = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${weekDays[now.getDay()]}`
  clock.value = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`
}

let timer: number
onMounted(() => {
  updateTime()
  timer = window.setInterval(updateTime, 1000)
})

onUnmounted(() => {
  window.clearInterval(timer)
})
</script>

<style scoped>
.screen-header {
  height: 64px;
  background: linear-gradient(180deg, rgba(16, 42, 94, 0.9) 0%, rgba(10, 20, 50, 0.6) 100%);
  border-bottom: 1px solid rgba(64, 169, 255, 0.3);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  position: relative;
}
.screen-header::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 60%;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(64, 169, 255, 0.8), transparent);
}
.screen-header__left {
  display: flex;
  align-items: center;
  gap: 12px;
}
.screen-header__logo {
  width: 36px;
  height: 36px;
  background: linear-gradient(135deg, #40a9ff, #1890ff);
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-weight: 700;
  font-size: 18px;
  box-shadow: 0 0 12px rgba(64, 169, 255, 0.5);
}
.screen-header__title {
  font-size: 20px;
  font-weight: 700;
  color: #e6f7ff;
  letter-spacing: 2px;
}
.screen-header__subtitle {
  font-size: 11px;
  color: rgba(230, 247, 255, 0.5);
  letter-spacing: 1px;
}
.screen-header__center {
  display: flex;
  align-items: center;
  gap: 12px;
}
.screen-header__decorator {
  width: 60px;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(64, 169, 255, 0.6), transparent);
}
.screen-header__main-title {
  font-size: 22px;
  font-weight: 700;
  color: #40a9ff;
  letter-spacing: 4px;
  margin: 0;
  text-shadow: 0 0 8px rgba(64, 169, 255, 0.4);
}
.screen-header__right {
  display: flex;
  align-items: center;
  gap: 16px;
}
.screen-header__meta {
  display: flex;
  gap: 14px;
  font-size: 12px;
  color: rgba(230, 247, 255, 0.6);
}
.screen-header__meta-item b {
  color: #e6f7ff;
  font-family: 'DIN Alternate', 'Helvetica Neue', Arial, sans-serif;
  margin-left: 2px;
}
.screen-header__meta-item.is-alert b {
  color: #ff4d4f;
}
.screen-header__time {
  text-align: right;
}
.screen-header__date {
  display: block;
  font-size: 12px;
  color: rgba(230, 247, 255, 0.6);
}
.screen-header__clock {
  display: block;
  font-size: 18px;
  font-weight: 600;
  color: #e6f7ff;
  font-family: 'DIN Alternate', 'Helvetica Neue', Arial, sans-serif;
  letter-spacing: 2px;
}
</style>
