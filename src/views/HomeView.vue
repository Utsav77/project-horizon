<script setup lang="ts">
import { useWebSocket } from '../composables/useWebSocket.js'

// Connect to the server we just created
useWebSocket('ws://localhost:8080')
</script>

<template>
  <h1>Project Horizon</h1>
  <p>Check the browser console for live data...</p>
</template>
