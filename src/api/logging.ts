
import { http, LOG_ENDPOINT } from './client'

export type LogPayload = {
  stack: 'backend' | 'frontend' | string
  level: 'debug' | 'info' | 'warn' | 'error' | 'fatal' | string
  package: string
  message: string
}

export async function sendLog(payload: LogPayload) {
  const res = await http.post(LOG_ENDPOINT, payload)
  return res.data
}
