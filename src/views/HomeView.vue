<script setup lang="ts">
import WatchlistPanel from '@/components/WatchlistPanel.vue'
import MainChartView from '@/components/MainChartView.vue'
import PortfolioSummary from '@/components/PortfolioSummary.vue'
import TradeExecutionPanel from '@/components/TradeExecutionPanel.vue' // 1. Import it
</script>

<template>
  <main class="dashboard-layout">
    <WatchlistPanel />

    <div class="center-content">
      <PortfolioSummary />
      <MainChartView />
    </div>

    <TradeExecutionPanel />
  </main>
</template>

<style scoped>
.dashboard-layout {
  display: flex;
  height: calc(100vh - 50px); /* Full height minus ticker */
  background-color: #121212;
}

.center-content {
  flex-grow: 1; /* Takes up remaining space */
  display: flex;
  flex-direction: column;
  padding: 24px;
  overflow-y: auto;
  border-right: 1px solid #333; /* Visual separator */
}
</style>
