import { onMounted, onUnmounted } from 'vue'
import { useMarketDataStore } from '@/stores/marketDataStore'

// 2. Define the shape of the data we EXPECT from the server
interface StockMessagePayload {
  symbol: string
  price: number
  timestamp: number
}

// Helper interface for the raw WebSocket message
interface WebSocketMessage {
  type: string
  payload: StockMessagePayload
}

// --- Reconnection Logic Configuration ---
const BASE_RECONNECT_DELAY = 1000 // 1 second
const MAX_RECONNECT_DELAY = 30000 // 30 seconds
// [Point 3] Add max attempts limit
const MAX_RECONNECT_ATTEMPTS = 10

export function useWebSocket(url: string) {
  const marketDataStore = useMarketDataStore()
  let socket: WebSocket | null = null

  let reconnectAttempts = 0
  let reconnectTimer: number | null = null
  // [Point 2] Flag to control reconnection logic
  let shouldReconnect = true

  const connect = () => {
    // 1. Clear any timers, so we don't have duplicates
    if (reconnectTimer) {
      clearTimeout(reconnectTimer)
      reconnectTimer = null
    }

    // 2. Log our actual connection attempt
    console.log('Attempting to connect...')
    marketDataStore.setConnectionStatus('connecting')
    socket = new WebSocket(url)

    socket.onopen = () => {
      console.log('✅ WebSocket connection established.')
      // 1. Update status to connected
      marketDataStore.setConnectionStatus('connected')
      reconnectAttempts = 0 // Reset attempts on success
    }

    socket.onmessage = (event) => {
      try {
        const message: WebSocketMessage = JSON.parse(event.data)
        if (message.type === 'stock_update') {
          marketDataStore.processIncomingMessage({
            symbol: message.payload.symbol,
            price: message.payload.price,
          })
        }
      } catch (error) {
        console.error('Error parsing message JSON:', error)
      }
    }

    socket.onerror = (error) => {
      console.error('WebSocket Error:', error)
      // We let onclose handle the state change
    }

    socket.onclose = () => {
      console.log('ℹ️ WebSocket connection closed.')

      // [Point 2] Check if we should be reconnecting
      if (!shouldReconnect) {
        console.log('ℹ️ Intentional disconnect. Not reconnecting.')
        return
      }

      // [Point 3] Check max reconnection attempts
      if (reconnectAttempts >= MAX_RECONNECT_ATTEMPTS) {
        console.error(`🛑 Max reconnect attempts (${MAX_RECONNECT_ATTEMPTS}) reached. Stopping.`)
        marketDataStore.setConnectionStatus('failed')
        return
      }

      marketDataStore.setConnectionStatus('disconnected')

      // --- Exponential Backoff Logic ---
      // We use `reconnectAttempts` (which is 0 on first failure) *before* incrementing
      const delay = Math.min(
        BASE_RECONNECT_DELAY * Math.pow(2, reconnectAttempts),
        MAX_RECONNECT_DELAY,
      )

      // Add "jitter" (randomness)
      const jitter = Math.random() * 1500
      const reconnectIn = delay + jitter

      // Improve logging
      console.log(
        `🔄 Reconnect attempt #${reconnectAttempts + 1} in ${(reconnectIn / 1000).toFixed(1)}s...`,
      )

      // Increment *after* calculation for the next loop
      reconnectAttempts++

      reconnectTimer = setTimeout(connect, reconnectIn) as unknown as number
    }
  }

  // Create a dedicated disconnect function
  const disconnect = () => {
    console.log('ℹ️ Disconnecting WebSocket intentionally...')
    shouldReconnect = false
    if (reconnectTimer) {
      clearTimeout(reconnectTimer)
      reconnectTimer = null
    }
    if (socket) {
      socket.onclose = null // Prevent onclose handler from firing
      socket.close()
      socket = null // Clean up reference
    }
  }

  onMounted(() => {
    // Initialize shouldReconnect
    shouldReconnect = true
    connect()
  })

  onUnmounted(() => {
    // Call disconnect on unmount
    disconnect()
  })
}
