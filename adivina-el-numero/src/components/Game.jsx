import { useState } from 'react'
import InputNumber from './InputNumber'
import Message from './Message'
import RestartButton from './RestartButton'

const MIN = 1
const MAX = 100

function generarNumero() {
  return Math.floor(Math.random() * (MAX - MIN + 1)) + MIN
}

function Game() {
  // La función inicial de useState solo se ejecuta en el primer render.
  const [secreto, setSecreto] = useState(generarNumero)
  const [ultimoIntento, setUltimoIntento] = useState(null)
  const [intentos, setIntentos] = useState(0)

  // El resultado se deriva del estado, no se guarda aparte.
  let resultado = 'inicio'
  if (ultimoIntento !== null) {
    if (ultimoIntento === secreto) resultado = 'correcto'
    else if (ultimoIntento < secreto) resultado = 'mayor'
    else resultado = 'menor'
  }

  const acertado = resultado === 'correcto'

  const manejarIntento = (numero) => {
    setUltimoIntento(numero)
    setIntentos((n) => n + 1)
  }

  const reiniciar = () => {
    setSecreto(generarNumero())
    setUltimoIntento(null)
    setIntentos(0)
  }

  return (
    <section className="game">
      {!acertado && <InputNumber min={MIN} max={MAX} onSubmit={manejarIntento} />}

      <Message resultado={resultado} intento={ultimoIntento} />

      {intentos > 0 && (
        <p className="intentos">
          Intentos: <strong>{intentos}</strong>
        </p>
      )}

      {acertado && <RestartButton onRestart={reiniciar} />}
    </section>
  )
}

export default Game
