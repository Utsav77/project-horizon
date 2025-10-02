<script setup lang="ts">
import WatchlistPanel from '@/components/WatchlistPanel.vue'
import MainChartView from '@/components/MainChartView.vue'
</script>

<template>
  <main class="dashboard-layout">
    <WatchlistPanel />
    <div class="main-content">
      <MainChartView />
    </div>
  </main>
</template>

<style scoped>
.dashboard-layout {
  display: flex;
  height: calc(100vh - 50px); /* Full height minus the ticker bar */
}
.main-content {
  flex-grow: 1;
}
</style>
