// Autenticación SIMULADA: todo vive en localStorage del navegador.
// No es seguridad real. Un sistema real valida credenciales y emite la sesión en un servidor.

const USERS_KEY = 'twitter-auth:users'
const SESSION_KEY = 'twitter-auth:session'

function leerJSON(clave, porDefecto) {
  try {
    const valor = JSON.parse(localStorage.getItem(clave))
    return valor ?? porDefecto
  } catch {
    return porDefecto
  }
}

// Hash SHA-256 con sal aleatoria por usuario: nunca se guarda la contraseña en texto plano.
async function hashPassword(password, salt) {
  const datos = new TextEncoder().encode(`${salt}:${password}`)
  const buffer = await crypto.subtle.digest('SHA-256', datos)
  return Array.from(new Uint8Array(buffer), (b) => b.toString(16).padStart(2, '0')).join('')
}

function nuevaSal() {
  return Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) =>
    b.toString(16).padStart(2, '0'),
  ).join('')
}

function leerUsuarios() {
  const usuarios = leerJSON(USERS_KEY, [])
  return Array.isArray(usuarios) ? usuarios : []
}

function normalizar(username) {
  return username.trim().toLowerCase()
}

export async function register(username, password) {
  const nombre = username.trim()
  if (!/^[a-zA-Z0-9_]{3,15}$/.test(nombre)) {
    throw new Error('El usuario debe tener de 3 a 15 caracteres: letras, números o guion bajo.')
  }
  if (password.length < 6) {
    throw new Error('La contraseña debe tener al menos 6 caracteres.')
  }

  const usuarios = leerUsuarios()
  if (usuarios.some((u) => normalizar(u.username) === normalizar(nombre))) {
    throw new Error('Ese nombre de usuario ya existe.')
  }

  const salt = nuevaSal()
  const passwordHash = await hashPassword(password, salt)
  localStorage.setItem(USERS_KEY, JSON.stringify([...usuarios, { username: nombre, salt, passwordHash }]))
  return startSession(nombre)
}

export async function login(username, password) {
  const usuario = leerUsuarios().find((u) => normalizar(u.username) === normalizar(username))
  // Mismo mensaje para usuario inexistente y contraseña incorrecta.
  const errorGenerico = new Error('Usuario o contraseña incorrectos.')
  if (!usuario) throw errorGenerico

  const hash = await hashPassword(password, usuario.salt)
  if (hash !== usuario.passwordHash) throw errorGenerico
  return startSession(usuario.username)
}

function startSession(username) {
  const sesion = { username }
  localStorage.setItem(SESSION_KEY, JSON.stringify(sesion))
  return sesion
}

export function logout() {
  localStorage.removeItem(SESSION_KEY)
}

// Devuelve la sesión guardada solo si el usuario todavía existe.
export function getSession() {
  const sesion = leerJSON(SESSION_KEY, null)
  if (!sesion || typeof sesion.username !== 'string') return null
  const existe = leerUsuarios().some((u) => u.username === sesion.username)
  return existe ? { username: sesion.username } : null
}
