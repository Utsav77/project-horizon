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
const BASE_RECONNECT_DELAY = 1000 // Start at 1 second
const MAX_RECONNECT_DELAY = 60000 // Using your 6-second max
// const MAX_RECONNECT_DELAY = 30000 // (Original 30-second cap)

export function useWebSocket(url: string) {
  const marketDataStore = useMarketDataStore()
  let socket: WebSocket | null = null

  let reconnectAttempts = 0
  let reconnectTimer: number | null = null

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
      // 3. Update status on close
      marketDataStore.setConnectionStatus('disconnected')

      // --- Exponential Backoff Logic ---
      reconnectAttempts++

      const delay = Math.min(
        BASE_RECONNECT_DELAY * Math.pow(2, reconnectAttempts),
        MAX_RECONNECT_DELAY,
      )

      // Add "jitter" (randomness)
      const jitter = Math.random() * 1500
      const reconnectIn = delay + jitter

      console.log(`🔄 Reconnecting in ${(reconnectIn / 1000).toFixed(1)}s...`)

      // Schedule the *single* next connection attempt
      reconnectTimer = setTimeout(connect, reconnectIn) as unknown as number
    }
  }

  onMounted(() => {
    connect()
  })

  onUnmounted(() => {
    // 3. Clean up timers and listeners
    if (reconnectTimer) {
      clearTimeout(reconnectTimer)
    }
    if (socket) {
      socket.onclose = null // Prevent reconnect loop on unmount
      socket.close()
    }
  })
}
