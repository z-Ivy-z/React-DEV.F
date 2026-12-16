import { useEffect, useRef } from 'react'

function MessageList({ messages }) {
  const finalRef = useRef(null)

  useEffect(() => {
    finalRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  if (messages.length === 0) {
    return (
      <p className="m-auto text-slate-500">Escribe algo para empezar la conversación.</p>
    )
  }

  return (
    <ul className="flex flex-col gap-3 overflow-y-auto">
      {messages.map((m) => (
        <li
          key={m.id}
          className={`max-w-[85%] rounded-2xl px-4 py-2 ${
            m.autor === 'usuario'
              ? 'self-end bg-sky-600'
              : 'self-start bg-slate-800 text-slate-200'
          }`}
        >
          {m.texto}
        </li>
      ))}
      <li ref={finalRef} aria-hidden="true" />
    </ul>
  )
}

export default MessageList
