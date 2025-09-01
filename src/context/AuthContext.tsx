
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { authRequest } from '../api/client'

type AuthCtx = {
  token: string | null
  loading: boolean
  login: (payload: any) => Promise<void>
  logout: () => void
}

const Ctx = createContext<AuthCtx>({
  token: null,
  loading: false,
  login: async () => {},
  logout: () => {}
})

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('access_token'))
  const [loading, setLoading] = useState(false)

  const login = async (payload: any) => {
    setLoading(true)
    try {
      const res = await authRequest(payload)
      const tok = res?.data?.access_token
      if (tok) {
        localStorage.setItem('access_token', tok)
        setToken(tok)
      } else {
        throw new Error('No access_token in response')
      }
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    localStorage.removeItem('access_token')
    setToken(null)
  }

  const value = useMemo(() => ({ token, loading, login, logout }), [token, loading])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const useAuth = () => useContext(Ctx)
