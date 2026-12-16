import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../auth/useAuth'
import { addTweet, getTweets, TWEET_MAX_LENGTH } from '../services/tweetService'
import TweetList from '../components/TweetList'

function Home() {
  const { user } = useAuth()
  const [tweets, setTweets] = useState(getTweets)
  const [texto, setTexto] = useState('')
  const [error, setError] = useState('')

  const publicar = (e) => {
    e.preventDefault()
    try {
      setTweets(addTweet(user.username, texto))
      setTexto('')
      setError('')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div>
      <h1>Línea de tiempo</h1>

      {user ? (
        <form className="card" onSubmit={publicar}>
          <p>Hola, {user.username}.</p>
          <textarea
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            maxLength={TWEET_MAX_LENGTH}
            placeholder="¿Qué está pasando?"
            rows={3}
          />
          <small>{texto.length}/{TWEET_MAX_LENGTH}</small>
          {error && <p className="error" role="alert">{error}</p>}
          <button type="submit" disabled={!texto.trim()}>Publicar</button>
        </form>
      ) : (
        <p className="card">
          <Link to="/login">Inicia sesión</Link> para publicar tweets.
        </p>
      )}

      <TweetList tweets={tweets} />
    </div>
  )
}

export default Home
