<script setup lang="ts">
import { useMarketDataStore } from '@/stores/marketDataStore'
import { computed } from 'vue'

const marketStore = useMarketDataStore()

const status = computed(() => marketStore.connectionStatus)
const message = computed(() => {
  if (status.value === 'connecting') return 'Connecting to market data...'
  if (status.value === 'disconnected') return 'Connection lost. Attempting to reconnect...'
  return ''
})
</script>

<template>
  <Transition name="slide-down">
    <div v-if="status !== 'connected'" class="status-banner" :class="status">
      <span class="icon" v-if="status === 'disconnected'">⚠️</span>
      <span class="icon" v-if="status === 'connecting'">🔄</span>
      {{ message }}
    </div>
  </Transition>
</template>

<style scoped>
.status-banner {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  padding: 8px;
  text-align: center;
  font-size: 0.9rem;
  font-weight: 600;
  z-index: 9999;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
}

.status-banner.disconnected {
  background-color: #ff4d4f; /* Red */
  color: white;
}

.status-banner.connecting {
  background-color: #e6a23c; /* Orange/Yellow */
  color: white;
}

/* Vue Transition Styles */
.slide-down-enter-active,
.slide-down-leave-active {
  transition: transform 0.3s ease;
}

.slide-down-enter-from,
.slide-down-leave-to {
  transform: translateY(-100%);
}
</style>
