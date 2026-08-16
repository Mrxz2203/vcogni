import { createContext, useContext, useState } from 'react'
import { loginLocal, registroLocal } from '../services/localAuth'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  // Inicialización lazy: lee localStorage una sola vez, sin pasar por un efecto
  const [usuario, setUsuario] = useState(() => {
    const token = localStorage.getItem('token')
    const user = localStorage.getItem('usuario')
    if (token && user) {
      return JSON.parse(user)
    }
    return null
  })
  const [cargando] = useState(false)

  const login = async (codigo, password) => {
    const data = loginLocal(codigo, password)

    // Guardar token y datos del usuario
    localStorage.setItem('token', data.access_token)
    localStorage.setItem('usuario', JSON.stringify({
      id: data.user_id,
      nombre: data.nombre,
      rol: data.rol
    }))

    setUsuario({
      id: data.user_id,
      nombre: data.nombre,
      rol: data.rol
    })

    return data.rol
  }

  const registro = async (form) => {
    const nuevoUsuario = registroLocal(form)
    return nuevoUsuario
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('usuario')
    setUsuario(null)
  }

  return (
    <AuthContext.Provider value={{ usuario, login, registro, logout, cargando }}>
      {children}
    </AuthContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  return useContext(AuthContext)
}