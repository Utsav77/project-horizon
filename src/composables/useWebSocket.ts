// src/composables/useWebSocket.ts
import { onMounted, onUnmounted } from 'vue'
// 1. We just need the store itself
import { useMarketDataStore } from '@/stores/marketDataStore'

// 2. Define the shape of the data we EXPECT from the server
interface StockMessagePayload {
  symbol: string
  price: number
  timestamp: number // The server might still send this, which is fine
}

// Helper interface for the raw WebSocket message
interface WebSocketMessage {
  type: string
  payload: StockMessagePayload
}

export function useWebSocket(url: string) {
  // 2. Get a reference to our Pinia store instance
  const marketDataStore = useMarketDataStore()
  let socket: WebSocket | null = null

  onMounted(() => {
    socket = new WebSocket(url)

    socket.onopen = () => {
      console.log('✅ WebSocket connection established.')
    }

    socket.onmessage = (event) => {
      try {
        const message: WebSocketMessage = JSON.parse(event.data)

        // A good practice to check the message type
        if (message.type === 'stock_update') {
          // 3. *** THE KEY CHANGE ***
          // Call the NEW action 'processIncomingMessage'
          // We pass only the data it requires, decoupling it
          // from the full server payload.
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
    }

    socket.onclose = () => {
      console.log('ℹ️ WebSocket connection closed.')
    }
  })

  onUnmounted(() => {
    if (socket) {
      socket.close()
    }
  })
}
