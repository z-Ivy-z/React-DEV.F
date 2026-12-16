import { useAuth } from '../auth/useAuth'
import { getTweets } from '../services/tweetService'
import TweetList from '../components/TweetList'

function Profile() {
  const { user } = useAuth()
  const misTweets = getTweets().filter((t) => t.author === user.username)

  return (
    <div>
      <h1>Perfil</h1>
      <p>Nombre de usuario: @{user.username}</p>
      <h2>Mis tweets ({misTweets.length})</h2>
      <TweetList tweets={misTweets} />
    </div>
  )
}

export default Profile
