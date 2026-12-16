import { useEffect } from 'react'

function Planeta({ nombre }) {
  useEffect(() => {
    console.log(`¡El planeta ${nombre} ha aparecido!`) // Montaje

    return () => {
      console.log(`¡El planeta ${nombre} ha desaparecido!`) // Desmontaje
    }
  }, [nombre])

  return <li className="planeta">🪐 {nombre}</li>
}

export default Planeta
