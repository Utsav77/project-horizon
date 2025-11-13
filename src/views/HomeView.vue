<script setup lang="ts">
import WatchlistPanel from '@/components/WatchlistPanel.vue'
import MainChartView from '@/components/MainChartView.vue'
import PortfolioSummary from '@/components/PortfolioSummary.vue'
import TradeExecutionPanel from '@/components/TradeExecutionPanel.vue'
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
  flex-direction: row; /* Explicitly set row */
  height: 100%; /* Fill the remaining height from App.vue */
  width: 100%;
  background-color: #121212;
  overflow: hidden; /* Stop the whole page from scrolling */
}

.center-content {
  flex-grow: 1; /* Take up all available space */
  display: flex;
  flex-direction: column;
  padding: 24px;
  overflow-y: auto; /* Only the center part should scroll if needed */
  border-right: 1px solid #333;
}
</style>
