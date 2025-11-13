<script setup lang="ts">
import WatchlistPanel from '@/components/WatchlistPanel.vue'
import MainChartView from '@/components/MainChartView.vue'
import PortfolioSummary from '@/components/PortfolioSummary.vue' // 1. Import it
</script>

<template>
  <main class="dashboard-layout">
    <WatchlistPanel />
    <div class="main-content">
      <PortfolioSummary />
      <MainChartView />
    </div>
  </main>
</template>

<style scoped>
.dashboard-layout {
  display: flex;
  height: calc(100vh - 50px);
}

.main-content {
  flex-grow: 1;
  display: flex; /* Make this a flex container */
  flex-direction: column; /* Stack children vertically */
  padding: 24px; /* Add some padding to the layout area */
  background-color: #1e1e1e; /* Ensure background matches */
  overflow-y: auto; /* Allow scrolling if height exceeds viewport */
}
</style>
