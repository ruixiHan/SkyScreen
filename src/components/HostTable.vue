<template>
  <div class="host-table">
    <div class="host-table__head">
      <span class="col col-host">主机</span>
      <span class="col col-owner">负责人</span>
      <span class="col col-model">型号</span>
      <span class="col col-loc">机房</span>
      <span class="col col-metric">CPU</span>
      <span class="col col-metric">内存</span>
      <span class="col col-metric">磁盘</span>
      <span class="col col-net">网络(MB/s)</span>
      <span class="col col-load">负载</span>
      <span class="col col-status">状态</span>
    </div>
    <div class="host-table__body">
      <div v-for="h in rows" :key="h.hostid" class="host-table__row">
        <span class="col col-host" :title="h.hostname">{{ h.hostname }}</span>
        <span class="col col-owner">{{ h.owner }}</span>
        <span class="col col-model">{{ h.model }}</span>
        <span class="col col-loc">{{ h.location1 }}</span>
        <span class="col col-metric">
          <span class="bar"><i :style="{ width: pct(h.cpu), background: barColor(h.cpu) }" /></span>
          <em>{{ h.cpu.toFixed(1) }}%</em>
        </span>
        <span class="col col-metric">
          <span class="bar"><i :style="{ width: pct(h.mem), background: barColor(h.mem) }" /></span>
          <em>{{ h.mem.toFixed(1) }}%</em>
        </span>
        <span class="col col-metric">
          <span class="bar"
            ><i :style="{ width: pct(h.diskUtil), background: barColor(h.diskUtil) }"
          /></span>
          <em>{{ h.diskUtil.toFixed(1) }}%</em>
        </span>
        <span class="col col-net">↓{{ h.netIn.toFixed(1) }} / ↑{{ h.netOut.toFixed(1) }}</span>
        <span class="col col-load">{{ h.load.toFixed(2) }}</span>
        <span class="col col-status">
          <span class="badge" :class="`badge--${h.status}`">{{ statusText(h.status) }}</span>
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { HostSnapshot, HostStatus } from '@/types/dashboard'

const props = defineProps<{
  hosts: HostSnapshot[]
}>()

const rows = computed(() => [...props.hosts].sort((a, b) => b.score - a.score))

function pct(v: number): string {
  return Math.min(100, Math.max(0, v)) + '%'
}
function barColor(v: number): string {
  if (v >= 85) return '#ff4d4f'
  if (v >= 70) return '#faad14'
  return '#40a9ff'
}
function statusText(s: HostStatus): string {
  return s === 'healthy' ? '正常' : s === 'warning' ? '预警' : '严重'
}
</script>

<style scoped>
.host-table {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  font-size: 12px;
}
.host-table__head,
.host-table__row {
  display: grid;
  grid-template-columns: 1.6fr 0.8fr 1fr 0.7fr 1.1fr 1.1fr 1.1fr 1.2fr 0.7fr 0.7fr;
  align-items: center;
  gap: 6px;
  padding: 0 10px;
}
.host-table__head {
  height: 30px;
  color: rgba(230, 247, 255, 0.55);
  border-bottom: 1px solid rgba(64, 169, 255, 0.18);
  font-size: 12px;
  flex-shrink: 0;
}
.host-table__body {
  flex: 1;
  overflow: hidden;
}
.host-table__row {
  height: 30px;
  border-bottom: 1px solid rgba(64, 169, 255, 0.06);
  transition: background 0.2s;
}
.host-table__row:hover {
  background: rgba(64, 169, 255, 0.08);
}
.col {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: rgba(230, 247, 255, 0.85);
}
.col-host {
  font-weight: 600;
  color: #e6f7ff;
}
.col-metric {
  display: flex;
  align-items: center;
  gap: 6px;
}
.col-metric em {
  font-style: normal;
  font-family: 'DIN Alternate', 'Helvetica Neue', Arial, sans-serif;
  width: 46px;
  text-align: right;
  color: rgba(230, 247, 255, 0.9);
}
.bar {
  flex: 1;
  height: 6px;
  border-radius: 3px;
  background: rgba(64, 169, 255, 0.12);
  overflow: hidden;
  min-width: 20px;
}
.bar i {
  display: block;
  height: 100%;
  border-radius: 3px;
}
.col-net {
  font-family: 'DIN Alternate', 'Helvetica Neue', Arial, sans-serif;
  color: rgba(230, 247, 255, 0.7);
}
.col-load {
  font-family: 'DIN Alternate', 'Helvetica Neue', Arial, sans-serif;
}
.badge {
  display: inline-block;
  padding: 1px 8px;
  border-radius: 10px;
  font-size: 11px;
}
.badge--healthy {
  color: #52c41a;
  background: rgba(82, 196, 26, 0.15);
}
.badge--warning {
  color: #faad14;
  background: rgba(250, 173, 20, 0.15);
}
.badge--critical {
  color: #ff4d4f;
  background: rgba(255, 77, 79, 0.15);
}
</style>
