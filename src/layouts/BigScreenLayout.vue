<template>
  <div class="big-screen-layout">
    <ScreenHeader />
    <main class="big-screen-layout__main">
      <div class="big-screen-layout__top">
        <MetricCard
          v-for="metric in metrics"
          :key="metric.label"
          :label="metric.label"
          :value="metric.value"
          :unit="metric.unit"
          :icon="metric.icon"
          :icon-bg="metric.iconBg"
          :is-percent="metric.isPercent"
        />
      </div>
      <div class="big-screen-layout__content">
        <div class="big-screen-layout__left">
          <BasePanel title="访问趋势">
            <LineTrendChart :data="trendData" />
          </BasePanel>
          <BasePanel title="分类占比">
            <PieStatusChart :data="categoryData" />
          </BasePanel>
        </div>
        <div class="big-screen-layout__center">
          <BasePanel title="态势总览">
            <MapOverviewChart :value="systemHealth" />
          </BasePanel>
        </div>
        <div class="big-screen-layout__right">
          <BasePanel title="城市排名">
            <BarRankingChart :data="rankingData" />
          </BasePanel>
          <BasePanel title="能力评估">
            <RadarAbilityChart :data="radarData" />
          </BasePanel>
        </div>
      </div>
      <div class="big-screen-layout__bottom">
        <BasePanel title="实时动态">
          <div class="activity-list">
            <div v-for="item in activityData" :key="item.id" class="activity-item">
              <span class="activity-item__time">{{ item.time }}</span>
              <span class="activity-item__dot" :class="`activity-item__dot--${item.type}`" />
              <span class="activity-item__content">{{ item.content }}</span>
            </div>
          </div>
        </BasePanel>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useDashboardStore } from '@/stores/dashboardStore'
import ScreenHeader from '@/components/ScreenHeader.vue'
import BasePanel from '@/components/BasePanel.vue'
import MetricCard from '@/components/MetricCard.vue'
import LineTrendChart from '@/charts/LineTrendChart.vue'
import BarRankingChart from '@/charts/BarRankingChart.vue'
import PieStatusChart from '@/charts/PieStatusChart.vue'
import RadarAbilityChart from '@/charts/RadarAbilityChart.vue'
import MapOverviewChart from '@/charts/MapOverviewChart.vue'

const store = useDashboardStore()

const metrics = computed(() => {
  const m = store.getMetrics()
  if (!m) return []
  return [
    {
      label: '今日访问量',
      value: m.todayVisits,
      unit: '',
      icon: '👁',
      iconBg: 'rgba(24, 144, 255, 0.15)',
    },
    {
      label: '实时订单数',
      value: m.realtimeOrders,
      unit: '笔',
      icon: '📦',
      iconBg: 'rgba(82, 196, 26, 0.15)',
    },
    {
      label: '活跃用户数',
      value: m.activeUsers,
      unit: '人',
      icon: '👥',
      iconBg: 'rgba(250, 173, 20, 0.15)',
    },
    {
      label: '系统健康度',
      value: m.systemHealth,
      unit: '%',
      icon: '💚',
      iconBg: 'rgba(64, 169, 255, 0.15)',
      isPercent: true,
    },
  ]
})

const trendData = computed(() => store.getTrend())
const categoryData = computed(() => store.getCategory())
const rankingData = computed(() => store.getRanking())
const radarData = computed(() => store.getRadar())
const activityData = computed(() => store.getActivity())
const systemHealth = computed(() => store.getMetrics()?.systemHealth ?? 0)
</script>

<style scoped>
.big-screen-layout {
  width: 100vw;
  height: 100vh;
  background: linear-gradient(135deg, #050d1f 0%, #0a1a3a 50%, #051028 100%);
  color: #e6f7ff;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  font-family: 'Helvetica Neue', Arial, 'PingFang SC', 'Microsoft YaHei', sans-serif;
}
.big-screen-layout__main {
  flex: 1;
  padding: 12px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-height: 0;
}
.big-screen-layout__top {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}
.big-screen-layout__content {
  flex: 1;
  display: grid;
  grid-template-columns: 1fr 1.4fr 1fr;
  gap: 12px;
  min-height: 0;
}
.big-screen-layout__left,
.big-screen-layout__center,
.big-screen-layout__right {
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.big-screen-layout__center {
  gap: 0;
}
.big-screen-layout__bottom {
  height: 140px;
}
.mt-3 {
  margin-top: 12px;
}
.activity-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  height: 100%;
  overflow: hidden;
}
.activity-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 8px;
  background: rgba(64, 169, 255, 0.05);
  border-radius: 3px;
  font-size: 12px;
  transition: background 0.2s;
}
.activity-item:hover {
  background: rgba(64, 169, 255, 0.12);
}
.activity-item__time {
  color: rgba(230, 247, 255, 0.5);
  font-family: 'DIN Alternate', 'Helvetica Neue', Arial, sans-serif;
  white-space: nowrap;
}
.activity-item__dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  flex-shrink: 0;
}
.activity-item__dot--info {
  background: #40a9ff;
  box-shadow: 0 0 6px rgba(64, 169, 255, 0.6);
}
.activity-item__dot--warning {
  background: #faad14;
  box-shadow: 0 0 6px rgba(250, 173, 20, 0.6);
}
.activity-item__dot--error {
  background: #ff4d4f;
  box-shadow: 0 0 6px rgba(255, 77, 79, 0.6);
}
.activity-item__content {
  flex: 1;
  color: rgba(230, 247, 255, 0.8);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>
