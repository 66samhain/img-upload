import { defineStore } from 'pinia'
import { ref } from 'vue'
import axiosClient from '../axios.js'

export const useUserStore = defineStore('user', () => {
  const user = ref(null)

  function fetchUser() {
    return axiosClient.get('/api/user').then(({ data }) => {
      user.value = data
    })
  }

  return { user, fetchUser }
})
