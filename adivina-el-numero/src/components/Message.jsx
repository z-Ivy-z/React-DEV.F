function Message({ resultado, intento }) {
  if (resultado === 'inicio') {
    return <p className="message">Escribe un número para empezar.</p>
  }

  if (resultado === 'correcto') {
    return <p className="message ok">¡Correcto! El número era {intento}.</p>
  }

  return (
    <p className="message pista">
      {intento} no es. {resultado === 'mayor' ? 'El número es mayor.' : 'El número es menor.'}
    </p>
  )
}

export default Message
