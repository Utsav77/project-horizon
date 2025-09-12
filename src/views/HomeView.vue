<script setup lang="ts">
import WatchlistPanel from '@/components/WatchlistPanel.vue'
</script>

<template>
  <main class="dashboard-layout">
    <WatchlistPanel />
    <div class="main-content">
      <h1>Select a stock to see the chart.</h1>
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
  padding: 24px;
}
</style>
