import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import { AuthProvider } from './auth/AuthProvider'
import { useAuth } from './auth/useAuth'
import ProtectedRoute from './auth/ProtectedRoute'
import Home from './pages/Home'
import Profile from './pages/Profile'
import Login from './pages/Login'
import NotFound from './pages/NotFound'

function Navbar() {
  const { user, logout } = useAuth()

  return (
    <nav className="nav">
      <NavLink to="/" end>Inicio</NavLink>
      {user ? (
        <>
          <NavLink to="/profile">Perfil</NavLink>
          <button type="button" className="link" onClick={logout}>
            Cerrar sesión (@{user.username})
          </button>
        </>
      ) : (
        <NavLink to="/login">Iniciar sesión</NavLink>
      )}
    </nav>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Navbar />
        <main className="contenido">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
