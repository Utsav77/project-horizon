<script setup lang="ts">
import { RouterView } from 'vue-router'
import TickerBar from '@/components/TickerBar.vue'
import ConnectionStatus from '@/components/ConnectionStatus.vue' // 1. Import it
import { useWebSocket } from '@/composables/useWebSocket'

useWebSocket()
</script>

<template>
  <div class="app-container">
    <ConnectionStatus />
    <header>
      <TickerBar />
    </header>

    <RouterView />
  </div>
</template>

<style scoped>
/* Reset these styles to allow full width */
header {
  width: 100%;
  line-height: 1.5;
}

.app-container {
  display: flex;
  flex-direction: column;
  height: 100vh; /* Force full viewport height */
  width: 100vw; /* Force full viewport width */
  overflow: hidden; /* Prevent double scrollbars */
}

@media (max-width: 1024px) {
  .app-container {
    height: auto; /* Allow container to grow with content */
    min-height: 100vh; /* Ensure it covers at least the full screen */
    overflow-y: auto; /* Enable native window scrolling */
    overflow-x: auto;
  }
}
</style>
