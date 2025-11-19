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

@media (max-width: 1024px) {
  .dashboard-layout {
    flex-direction: column; /* Stack panels vertically */
    height: auto; /* Let height grow naturally */
    overflow: visible; /* Disable internal clipping */
  }

  .center-content {
    border-right: none; /* Remove side borders */
    border-bottom: 1px solid #333;
    overflow: visible; /* Disable internal scroll */
    order: -1; /* Optional: Move Chart/Summary to top on mobile */
    padding: 16px;
  }

  .panel-watchlist {
    width: 100%; /* Full width */
    height: 300px; /* Fixed height for scrolling list */
    border-right: none;
    border-bottom: 1px solid #333;
    overflow-y: auto;
  }

  .panel-trade {
    width: 100%; /* Full width */
    border-left: none;
    border-top: 1px solid #333;
  }
}
</style>
