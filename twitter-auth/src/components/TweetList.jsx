function TweetList({ tweets }) {
  if (tweets.length === 0) {
    return <p>Aún no hay tweets.</p>
  }

  return (
    <ul className="tweets">
      {tweets.map((t) => (
        <li key={t.id} className="card">
          <strong>@{t.author}</strong>{' '}
          <small>{new Date(t.createdAt).toLocaleString('es-MX')}</small>
          <p>{t.text}</p>
        </li>
      ))}
    </ul>
  )
}

export default TweetList
