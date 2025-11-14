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

export function useWebSocket(url: string) {
  const marketDataStore = useMarketDataStore()
  let socket: WebSocket | null = null
  let retryInterval: number | null = null

  const connect = () => {
    marketDataStore.setConnectionStatus('connecting')
    socket = new WebSocket(url)

    socket.onopen = () => {
      console.log('✅ WebSocket connection established.')
      // 1. Update status to connected
      marketDataStore.setConnectionStatus('connected')

      // Clear any retry logic if it was running
      if (retryInterval) {
        clearInterval(retryInterval)
        retryInterval = null
      }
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
      // 2. Update status on error
      marketDataStore.setConnectionStatus('disconnected')
    }

    socket.onclose = () => {
      console.log('ℹ️ WebSocket connection closed.')
      // 3. Update status on close
      marketDataStore.setConnectionStatus('disconnected')

      // Simple retry logic: try to reconnect every 5 seconds
      if (!retryInterval) {
        retryInterval = setInterval(() => {
          console.log('🔄 Attempting to reconnect...')
          connect()
        }, 5000) as unknown as number
      }
    }
  }

  onMounted(() => {
    connect()
  })

  onUnmounted(() => {
    if (socket) {
      socket.close()
    }
    if (retryInterval) {
      clearInterval(retryInterval)
    }
  })
}
