import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/useAuth'

function Login() {
  const { user, login, register } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const destino = location.state?.from ?? '/'

  const [modo, setModo] = useState('login') // 'login' | 'registro'
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [enviando, setEnviando] = useState(false)

  // Si ya hay sesión, no tiene sentido mostrar el formulario.
  if (user) return <Navigate to={destino} replace />

  const esRegistro = modo === 'registro'

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setEnviando(true)
    try {
      if (esRegistro) await register(username, password)
      else await login(username, password)
      navigate(destino, { replace: true })
    } catch (err) {
      setError(err.message)
      setEnviando(false)
    }
  }

  const cambiarModo = () => {
    setModo(esRegistro ? 'login' : 'registro')
    setError('')
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h1>{esRegistro ? 'Crear cuenta' : 'Iniciar sesión'}</h1>

      {location.state?.from && !esRegistro && (
        <p className="aviso">Inicia sesión para ver {location.state.from}.</p>
      )}

      <label>
        Nombre de usuario
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          autoComplete="username"
          required
        />
      </label>
      <label>
        Contraseña
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete={esRegistro ? 'new-password' : 'current-password'}
          required
        />
      </label>

      {error && <p className="error" role="alert">{error}</p>}

      <button type="submit" disabled={enviando}>
        {esRegistro ? 'Registrarme' : 'Iniciar sesión'}
      </button>
      <button type="button" className="link" onClick={cambiarModo}>
        {esRegistro ? '¿Ya tienes cuenta? Inicia sesión' : '¿No tienes cuenta? Regístrate'}
      </button>
    </form>
  )
}

export default Login
