export const citas = [
  { id: 1, paciente: 'Ana Torres', doctor: 'Dra. Salazar', especialidad: 'Cardiología', fecha: '2025-03-10', hora: '09:00', motivo: 'Chequeo anual' },
  { id: 2, paciente: 'Luis Ramírez', doctor: 'Dr. Ortega', especialidad: 'Dermatología', fecha: '2025-03-11', hora: '11:30', motivo: 'Revisión de lunar' },
  { id: 3, paciente: 'María López', doctor: 'Dra. Vega', especialidad: 'Pediatría', fecha: '2025-03-12', hora: '16:00', motivo: 'Vacunación' },
  { id: 4, paciente: 'Carlos Pérez', doctor: 'Dr. Ortega', especialidad: 'Dermatología', fecha: '2025-03-14', hora: '10:15', motivo: 'Seguimiento de tratamiento' },
]

export function buscarCita(id) {
  return citas.find((c) => c.id === Number(id))
}
