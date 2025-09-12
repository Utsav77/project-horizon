// src/composables/useWebSocket.js
import { onMounted, onUnmounted } from 'vue'

export function useWebSocket(url) {
  let socket = null

  onMounted(() => {
    // 1. Create a new WebSocket connection.
    socket = new WebSocket(url)

    // 2. Add an event listener for when the connection opens successfully.
    socket.onopen = () => {
      console.log('✅ WebSocket connection established.')
    }

    // 3. Add an event listener for incoming messages.
    socket.onmessage = (event) => {
      try {
        // The data from the server is a JSON string, so we parse it.
        const message = JSON.parse(event.data)
        console.log('Received:', message)
      } catch (error) {
        console.error('Error parsing message JSON:', error)
      }
    }

    // 4. Add an event listener for any errors.
    socket.onerror = (error) => {
      console.error('WebSocket Error:', error)
    }

    // 5. Add an event listener for when the connection is closed.
    socket.onclose = () => {
      console.log('ℹ️ WebSocket connection closed.')
    }
  })

  onUnmounted(() => {
    // 6. Make sure to close the connection when the component is unmounted.
    if (socket) {
      socket.close()
    }
  })

  // For now, we don't need to return anything.
  // Later, we might return state like `isConnected` or the latest message.
}
