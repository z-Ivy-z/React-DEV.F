import { useState, useEffect, useMemo } from 'react'
import Planeta from './Planeta'

const PLANETAS_DISPONIBLES = ['Mercurio', 'Venus', 'Marte', 'Júpiter', 'Saturno', 'Neptuno']
const CONSUMO_POR_SEGUNDO = 5
const AVANCE_POR_SEGUNDO = 100

function App() {
  const [distancia, setDistancia] = useState(0)
  const [combustible, setCombustible] = useState(100)
  const [estadoNave, setEstadoNave] = useState('En órbita')
  const [planetasVisitados, setPlanetasVisitados] = useState([])

  // Montaje: mensaje inicial y simulación de vuelo. Desmontaje: limpieza.
  useEffect(() => {
    console.log('¡El panel de control está listo!')

    const intervalo = setInterval(() => {
      setCombustible((c) => Math.max(0, c - CONSUMO_POR_SEGUNDO))
      setDistancia((d) => d + AVANCE_POR_SEGUNDO)
    }, 1000)

    return () => {
      clearInterval(intervalo)
      console.log('El panel de control se ha apagado.')
    }
  }, [])

  // Actualización: se ejecuta cada vez que cambia el combustible.
  useEffect(() => {
    console.log('¡Combustible actualizado!')
  }, [combustible])

  const estadoActual = combustible === 0 ? 'Sin combustible' : estadoNave

  const mensajeEstado = useMemo(() => {
    console.log('Recalculando mensajeEstado')
    return `Estado: ${estadoActual}`
  }, [estadoActual])

  const aterrizar = () => {
    const siguiente = PLANETAS_DISPONIBLES.find((p) => !planetasVisitados.includes(p))
    if (!siguiente) return
    setEstadoNave('Aterrizando')
    setPlanetasVisitados((lista) => [...lista, siguiente])
  }

  const despegar = () => {
    setEstadoNave('En órbita')
  }

  const reiniciar = () => {
    setDistancia(0)
    setCombustible(100)
    setEstadoNave('En órbita')
    setPlanetasVisitados([])
  }

  const sinCombustible = combustible === 0
  const sinPlanetas = planetasVisitados.length >= PLANETAS_DISPONIBLES.length

  return (
    <main className="panel">
      <h1>🚀 Panel de control</h1>

      <section className="datos">
        <p>Distancia: <strong>{distancia} km</strong></p>
        <p>
          Combustible: <strong>{combustible}%</strong>
        </p>
        <progress value={combustible} max="100" />
        <p>{mensajeEstado}</p>
      </section>

      <section className="acciones">
        <button onClick={aterrizar} disabled={sinPlanetas}>Aterrizar</button>
        <button onClick={despegar} disabled={estadoNave !== 'Aterrizando' || sinCombustible}>
          Despegar
        </button>
        <button onClick={reiniciar}>Reiniciar</button>
      </section>

      <h2>Planetas visitados</h2>
      {planetasVisitados.length === 0 ? (
        <p>Aún no has visitado ningún planeta.</p>
      ) : (
        <ul>
          {planetasVisitados.map((planeta) => (
            <Planeta key={planeta} nombre={planeta} />
          ))}
        </ul>
      )}
    </main>
  )
}

export default App
