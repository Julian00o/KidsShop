import axios from 'axios'

export const apiClient = axios.create({
  baseURL: 'https://692d6a1ce5f67cd80a4b6a3f.mockapi.io',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
})
