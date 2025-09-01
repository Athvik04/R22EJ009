
import axios from 'axios'

export const API_BASE = import.meta.env.VITE_API_BASE || 'http://20.244.56.144/evaluation-service'
export const LOG_ENDPOINT = import.meta.env.VITE_LOG_ENDPOINT || '/log'
export const AUTH_ENDPOINT = import.meta.env.VITE_AUTH_ENDPOINT || '/auth'

export const http = axios.create({
  baseURL: API_BASE,
  timeout: 15000
})

http.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token')
  if (token) {
    config.headers = config.headers || {}
    config.headers['Authorization'] = `Bearer ${token}`
  }
  return config
})

export const authRequest = (body: any) => {
  return axios.post(API_BASE + AUTH_ENDPOINT, body)
}
