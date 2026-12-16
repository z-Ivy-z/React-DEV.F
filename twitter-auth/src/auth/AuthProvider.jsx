import { useState } from 'react'
import { AuthContext } from './AuthContext'
import * as authService from '../services/authService'

export function AuthProvider({ children }) {
  // Se lee la sesión al crear el estado (no en un efecto), así una ruta protegida
  // no redirige a /login durante el primer render al recargar la página.
  const [user, setUser] = useState(authService.getSession)

  const login = async (username, password) => {
    setUser(await authService.login(username, password))
  }

  const register = async (username, password) => {
    setUser(await authService.register(username, password))
  }

  const logout = () => {
    authService.logout()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
