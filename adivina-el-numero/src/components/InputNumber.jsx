import { useState } from 'react'

function InputNumber({ min, max, onSubmit }) {
  const [valor, setValor] = useState('')

  const numero = Number(valor)
  const esValido = valor !== '' && Number.isInteger(numero) && numero >= min && numero <= max

  const manejarEnvio = (e) => {
    e.preventDefault()
    if (!esValido) return
    onSubmit(numero)
    setValor('')
  }

  return (
    <form onSubmit={manejarEnvio}>
      <input
        type="number"
        min={min}
        max={max}
        value={valor}
        onChange={(e) => setValor(e.target.value)}
        placeholder={`${min} - ${max}`}
        aria-label="Tu número"
        autoFocus
      />
      <button type="submit" disabled={!esValido}>Probar</button>
      {valor !== '' && !esValido && (
        <p className="error">Escribe un entero entre {min} y {max}.</p>
      )}
    </form>
  )
}

export default InputNumber
