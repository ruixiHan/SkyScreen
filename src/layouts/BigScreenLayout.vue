<template>
  <div class="big-screen-layout">
    <ScreenHeader />
    <main class="big-screen-layout__main">
      <div v-if="!store.data && store.loading" class="big-screen-layout__loading">
        正在加载监控数据...
      </div>
      <div v-else-if="store.error" class="big-screen-layout__loading big-screen-layout__error">
        数据加载失败：{{ store.error }}
      </div>
      <template v-else-if="store.data">
        <div class="big-screen-layout__top">
          <MetricCard
            label="主机总数"
            :value="kpi.hostCount"
            unit="台"
            icon="主机"
            icon-bg="rgba(24, 144, 255, 0.15)"
          />
          <MetricCard
            label="平均CPU使用率"
            :value="kpi.avgCpu"
            unit="%"
            icon="CPU"
            icon-bg="rgba(64, 169, 255, 0.15)"
            is-percent
          />
          <MetricCard
            label="平均内存使用率"
            :value="kpi.avgMem"
            unit="%"
            icon="内存"
            icon-bg="rgba(82, 196, 26, 0.15)"
            is-percent
          />
          <MetricCard
            label="平均磁盘使用率"
            :value="kpi.avgDisk"
            unit="%"
            icon="磁盘"
            icon-bg="rgba(250, 173, 20, 0.15)"
            is-percent
          />
          <MetricCard
            label="网络总吞吐"
            :value="(kpi.netTotalIn + kpi.netTotalOut) / 1024"
            unit="GB/s"
            icon="网络"
            icon-bg="rgba(19, 194, 194, 0.15)"
          />
          <MetricCard
            label="运行进程数"
            :value="kpi.runningProcs"
            unit="个"
            icon="进程"
            icon-bg="rgba(179, 127, 235, 0.15)"
          />
        </div>
        <div class="big-screen-layout__content">
          <div class="big-screen-layout__left">
            <BasePanel title="集群资源使用趋势">
              <LineTrendChart :data="store.data.trends" />
            </BasePanel>
            <BasePanel title="机房主机分布">
              <PieStatusChart :data="store.data.locationDist" title="机房" />
            </BasePanel>
          </div>
          <div class="big-screen-layout__center">
            <BasePanel title="集群资源概览">
              <MapOverviewChart :data="store.data.gauges" />
            </BasePanel>
            <BasePanel title="集群资源画像">
              <RadarAbilityChart :data="store.data.radar" />
            </BasePanel>
          </div>
          <div class="big-screen-layout__right">
            <BasePanel title="CPU使用率 TOP10">
              <BarRankingChart :data="store.data.cpuRanking" unit="%" />
            </BasePanel>
            <BasePanel title="内存使用率 TOP10">
              <BarRankingChart :data="store.data.memRanking" unit="%" />
            </BasePanel>
          </div>
        </div>
        <div class="big-screen-layout__bottom">
          <BasePanel title="实时主机监控列表">
            <HostTable :hosts="store.data.hosts" />
          </BasePanel>
        </div>
      </template>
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
import HostTable from '@/components/HostTable.vue'

const store = useDashboardStore()
const kpi = computed(() => store.data!.kpi)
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
  grid-template-columns: repeat(6, 1fr);
  gap: 12px;
  flex-shrink: 0;
}
.big-screen-layout__content {
  flex: 1;
  display: grid;
  grid-template-columns: 1fr 1.25fr 1fr;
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
.big-screen-layout__bottom {
  height: 240px;
  flex-shrink: 0;
}
.big-screen-layout__loading {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  color: rgba(230, 247, 255, 0.7);
  letter-spacing: 2px;
}
.big-screen-layout__error {
  color: #ff7875;
}
</style>
