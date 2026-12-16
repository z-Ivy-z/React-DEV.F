import { useReducer, useRef, useCallback, useEffect, memo } from 'react'

const STORAGE_KEY = 'contador-juego'
const initialState = { count: 0, history: [] }

// Cada entrada del historial guarda el valor anterior para poder deshacer.
function reducer(state, action) {
  switch (action.type) {
    case 'increment': {
      const nuevo = state.count + action.amount
      return {
        count: nuevo,
        history: [
          ...state.history,
          { texto: `+${action.amount} (Nuevo valor: ${nuevo})`, anterior: state.count },
        ],
      }
    }
    case 'decrement': {
      const nuevo = state.count - action.amount
      return {
        count: nuevo,
        history: [
          ...state.history,
          { texto: `-${action.amount} (Nuevo valor: ${nuevo})`, anterior: state.count },
        ],
      }
    }
    case 'undo': {
      if (state.history.length === 0) return state
      const ultima = state.history[state.history.length - 1]
      return { count: ultima.anterior, history: state.history.slice(0, -1) }
    }
    case 'reset':
      return initialState
    default:
      return state
  }
}

// Recupera el estado guardado; si no existe o es inválido, usa el inicial.
function cargarEstado() {
  try {
    const guardado = JSON.parse(localStorage.getItem(STORAGE_KEY))
    const valido =
      guardado &&
      Number.isFinite(guardado.count) &&
      Array.isArray(guardado.history) &&
      guardado.history.every((h) => typeof h.texto === 'string' && Number.isFinite(h.anterior))
    return valido ? guardado : initialState
  } catch {
    return initialState
  }
}

// memo + useCallback en el padre: este botón solo se vuelve a renderizar si cambian sus props.
const ActionButton = memo(function ActionButton({ onClick, children, disabled, buttonRef }) {
  console.log(`Render botón: ${children}`)
  return (
    <button ref={buttonRef} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  )
})

function CounterGame() {
  const [state, dispatch] = useReducer(reducer, undefined, cargarEstado)
  const incrementBtnRef = useRef(null)
  const amountRef = useRef(null)

  // useRef: enfoca el botón de incremento al montar.
  useEffect(() => {
    incrementBtnRef.current.focus()
  }, [])

  // Persistencia: guarda el estado cada vez que cambia.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  // Lee el valor del input sin guardarlo en estado. Mínimo 1, solo enteros.
  const leerCantidad = () => {
    const n = Math.trunc(Number(amountRef.current.value))
    return Number.isFinite(n) && n >= 1 ? n : 1
  }

  const handleIncrement = useCallback(() => {
    dispatch({ type: 'increment', amount: leerCantidad() })
  }, [])

  const handleDecrement = useCallback(() => {
    dispatch({ type: 'decrement', amount: leerCantidad() })
  }, [])

  const handleUndo = useCallback(() => dispatch({ type: 'undo' }), [])
  const handleReset = useCallback(() => dispatch({ type: 'reset' }), [])

  return (
    <div className="counter">
      <h2>Contador: {state.count}</h2>

      <label>
        Cantidad:{' '}
        <input ref={amountRef} type="number" min="1" step="1" defaultValue={1} />
      </label>

      <div className="botones">
        <ActionButton buttonRef={incrementBtnRef} onClick={handleIncrement}>+</ActionButton>
        <ActionButton onClick={handleDecrement}>-</ActionButton>
        <ActionButton onClick={handleUndo} disabled={state.history.length === 0}>
          Deshacer
        </ActionButton>
        <ActionButton onClick={handleReset}>Reset</ActionButton>
      </div>

      <h3>Historial de cambios:</h3>
      {state.history.length === 0 ? (
        <p>Sin cambios todavía.</p>
      ) : (
        <ul>
          {state.history.map((entrada, index) => (
            <li key={index}>{entrada.texto}</li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default CounterGame
