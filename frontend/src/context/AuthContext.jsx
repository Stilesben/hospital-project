import React, { createContext, useContext, useState, useEffect } from 'react'
import api, { setAuthToken } from '../api'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(localStorage.getItem('token'))

  useEffect(() => {
    setAuthToken(token)
    if (token) localStorage.setItem('token', token)
    else localStorage.removeItem('token')
  }, [token])

  const login = async (email, password) => {
    const res = await api.post('/auth/login', { email, password })
    setToken(res.data.token)
    setUser(res.data.user)
    return res.data
  }

  const logout = () => {
    setToken(null)
    setUser(null)
  }

  const register = async (payload) => {
    const res = await api.post('/auth/register', payload)
    setToken(res.data.token)
    setUser(res.data.user)
    return res.data
  }

  return (
    <AuthContext.Provider value={{ user, token, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
