// src/composables/useWebSocket.ts
import { onMounted, onUnmounted } from 'vue';
// 1. Import the store and the StockData interface
import { useMarketDataStore, type StockData } from '@/stores/marketDataStore';

// Helper interface for the raw WebSocket message
interface WebSocketMessage {
  type: string;
  payload: StockData;
}

export function useWebSocket(url: string) {
  // 2. Get a reference to our Pinia store instance
  const marketDataStore = useMarketDataStore();
  let socket: WebSocket | null = null;

  onMounted(() => {
    socket = new WebSocket(url);

    socket.onopen = () => {
      console.log('✅ WebSocket connection established.');
    };

    socket.onmessage = (event) => {
      try {
        const message: WebSocketMessage = JSON.parse(event.data);

        // A good practice to check the message type
        if (message.type === 'stock_update') {
          // 3. *** THE KEY CHANGE ***
          // Instead of console.log, we call the action from our store.
          marketDataStore.updateStock(message.payload);
        }
      } catch (error) {
        console.error('Error parsing message JSON:', error);
      }
    };

    socket.onerror = (error) => {
      console.error('WebSocket Error:', error);
    };

    socket.onclose = () => {
      console.log('ℹ️ WebSocket connection closed.');
    };
  });

  onUnmounted(() => {
    if (socket) {
      socket.close();
    }
  });
}