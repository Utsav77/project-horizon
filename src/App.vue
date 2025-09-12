<script setup lang="ts">
import { RouterView } from 'vue-router'
import TickerBar from '@/components/TickerBar.vue'
import { useWebSocket } from '@/composables/useWebSocket' // 1. Import the composable

// 2. Initialize the WebSocket connection at the root of the application.
// This ensures our data stream is always active, regardless of the current page.
useWebSocket('ws://localhost:8080')
</script>

<template>
  <header>
    <TickerBar />
  </header>

  <RouterView />
</template>

<style scoped>
/* You can adjust styling here if needed */
header {
  line-height: 1.5;
  max-height: 100vh;
}
</style>
