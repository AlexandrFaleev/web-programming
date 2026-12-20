import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { LocalStorage } from 'quasar'
import { findUser } from '@/api/auth'
import { errorMessage } from '@/api/client'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(LocalStorage.getItem('auth-user'))
  const isAuthenticated = computed(() => !!user.value?.username)
  const loading = ref(false)
  const error = ref('')
  const failures = ref(0)
  const remaining = ref(0)

  async function login(username, password) {
    if (loading.value || remaining.value) return false
    loading.value = true
    error.value = ''
    try {
      const account = await findUser(username, password)
      if (!account) {
        error.value = 'Неверный логин или пароль'
        if (++failures.value === 3) {
          failures.value = 0
          remaining.value = 10
          const timer = setInterval(() => {
            if (--remaining.value === 0) clearInterval(timer)
          }, 1000)
        }
        return false
      }
      const { id, name } = account
      const profile = { id, username, name }
      LocalStorage.set('auth-user', profile)
      user.value = profile
      failures.value = 0
      return true
    } catch (e) {
      error.value = errorMessage(e)
      return false
    } finally {
      loading.value = false
    }
  }

  function logout() {
    LocalStorage.remove('auth-user')
    user.value = null
  }
  return { user, isAuthenticated, loading, remaining, error, login, logout }
})
