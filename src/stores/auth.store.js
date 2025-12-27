import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { api } from '../boot/axios'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('auth_token'))
  const user = ref(JSON.parse(localStorage.getItem('auth_user') || 'null'))
  
  const isAuthenticated = computed(() => !!token.value)
  const currentUser = computed(() => user.value)
  
  async function login(credentials) {
    try {
      const response = await api.post('/auth/login', credentials)
      
      token.value = response.data.access_token
      user.value = response.data.user
      
      localStorage.setItem('auth_token', token.value)
      localStorage.setItem('auth_user', JSON.stringify(user.value))
      
      return { success: true, data: response.data }
    } catch (error) {
      return { success: false, error: error.response?.data?.detail }
    }
  }
  
  function logout() {
    token.value = null
    user.value = null
    localStorage.removeItem('auth_token')
    localStorage.removeItem('auth_user')
  }
  
  return {
    token,
    user,
    isAuthenticated,
    currentUser,
    login,
    logout
  }
})