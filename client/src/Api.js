import axios from 'axios'
import { ref } from 'vue'

// Create a reactive variable to store error state
export const isBackendError = ref(false)

export const Api = axios.create({
  baseURL: import.meta.env.VITE_API_ENDPOINT || 'http://localhost:3000/api',
  timeout: 1000
})

// Axios interceptor to catch errors globally
Api.interceptors.response.use(
  response => {
    // If the request is successful, reset the error state
    isBackendError.value = false
    return response
  },
  error => {
    // If there's an error, set the error state to true
    if (error.code === 'ECONNABORTED' || error.response === undefined || error.response.status >= 500) {
      isBackendError.value = true // Backend is down or unreachable
    }
    return Promise.reject(error)
  }
)
