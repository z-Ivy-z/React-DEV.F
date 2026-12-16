import { useState } from 'react'
import ChatForm from '../components/ChatForm'
import MessageList from '../components/MessageList'

function ChatPage() {
  const [messages, setMessages] = useState([])

  // Respuesta simulada: la conexión con una IA real llega en una parte posterior.
  const enviar = (texto) => {
    const ahora = Date.now()
    setMessages((prev) => [
      ...prev,
      { id: `u-${ahora}`, autor: 'usuario', texto },
      { id: `a-${ahora}`, autor: 'asistente', texto: 'Respuesta simulada. Aún no hay IA conectada.' },
    ])
  }

  return (
    <section className="flex flex-1 flex-col gap-4">
      <div className="flex min-h-[50vh] flex-1 flex-col">
        <MessageList messages={messages} />
      </div>
      <ChatForm onSend={enviar} />
    </section>
  )
}

export default ChatPage
