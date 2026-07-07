<template>
  <div class="dashboard-view">
    <BigScreenLayout />
  </div>
</template>

<script setup lang="ts">
import BigScreenLayout from '@/layouts/BigScreenLayout.vue'
import { useDashboardStore } from '@/stores/dashboardStore'
import { onMounted } from 'vue'

const store = useDashboardStore()

onMounted(() => {
  store.load()
})
</script>

<style scoped>
.dashboard-view {
  width: 100%;
  height: 100%;
}
</style>
