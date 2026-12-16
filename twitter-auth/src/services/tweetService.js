const TWEETS_KEY = 'twitter-auth:tweets'
const MAX_LENGTH = 280

const tweetsIniciales = [
  { id: 1, author: 'react_dev', text: 'Los hooks cambiaron la forma de escribir componentes.', createdAt: '2025-01-10T10:00:00.000Z' },
  { id: 2, author: 'vite_fan', text: 'Vite arranca en milisegundos. No vuelvo atrás.', createdAt: '2025-01-11T15:30:00.000Z' },
]

export const TWEET_MAX_LENGTH = MAX_LENGTH

export function getTweets() {
  try {
    const guardados = JSON.parse(localStorage.getItem(TWEETS_KEY))
    return Array.isArray(guardados) ? guardados : tweetsIniciales
  } catch {
    return tweetsIniciales
  }
}

// Guarda un tweet nuevo al inicio de la lista y devuelve la lista actualizada.
export function addTweet(author, text) {
  const limpio = text.trim()
  if (!limpio || limpio.length > MAX_LENGTH) {
    throw new Error(`El tweet debe tener entre 1 y ${MAX_LENGTH} caracteres.`)
  }
  const nuevo = { id: Date.now(), author, text: limpio, createdAt: new Date().toISOString() }
  const lista = [nuevo, ...getTweets()]
  localStorage.setItem(TWEETS_KEY, JSON.stringify(lista))
  return lista
}
