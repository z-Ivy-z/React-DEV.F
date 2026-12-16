import { Link } from 'react-router-dom'
import { citas } from '../data/citas'

function Citas() {
  return (
    <div>
      <h2>Citas médicas</h2>
      <ul className="lista">
        {citas.map((cita) => (
          <li key={cita.id}>
            <Link to={`/cita/${cita.id}`}>
              {cita.fecha} {cita.hora} · {cita.paciente} con {cita.doctor}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Citas
