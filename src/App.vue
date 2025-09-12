<script setup lang="ts">
import { RouterView } from 'vue-router'
import TickerBar from '@/components/TickerBar.vue' // <-- Import it here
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
