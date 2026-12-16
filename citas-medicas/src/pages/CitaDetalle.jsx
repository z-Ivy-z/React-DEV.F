import { Link, useParams } from 'react-router-dom'
import { buscarCita } from '../data/citas'

function CitaDetalle() {
  const { id } = useParams()
  const cita = buscarCita(id)

  if (!cita) {
    return (
      <div>
        <h2>Cita no encontrada</h2>
        <p>No existe una cita con ID "{id}".</p>
        <Link to="/citas">Volver a la lista</Link>
      </div>
    )
  }

  return (
    <div>
      <h2>Detalles de la Cita</h2>
      <p>ID de la cita: {cita.id}</p>
      <p>Paciente: {cita.paciente}</p>
      <p>Doctor: {cita.doctor} ({cita.especialidad})</p>
      <p>Fecha: {cita.fecha} a las {cita.hora}</p>
      <p>Motivo: {cita.motivo}</p>
      <Link to="/citas">Volver a la lista</Link>
    </div>
  )
}

export default CitaDetalle
