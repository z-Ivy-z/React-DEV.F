import { Link } from 'react-router-dom'

function Home() {
  return (
    <div>
      <h1>Gestión de Citas Médicas</h1>
      <p>Consulta las citas programadas y revisa el detalle de cada una.</p>
      <Link to="/citas">Ir a la lista de citas</Link>
    </div>
  )
}

export default Home
