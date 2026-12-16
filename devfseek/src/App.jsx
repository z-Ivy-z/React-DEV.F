import { useState } from 'react'
import ChatPage from './pages/ChatPage'
import RegisterPage from './pages/RegisterPage'

const TABS = [
  { id: 'chat', label: 'Chat' },
  { id: 'registro', label: 'Registro' },
]

function App() {
  const [tab, setTab] = useState('chat')

  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-slate-100">
      <header className="flex items-center gap-6 border-b border-slate-800 px-6 py-3">
        <h1 className="text-lg font-bold text-sky-400">DevfSeek</h1>
        <nav className="flex gap-2">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded-md px-3 py-1 text-sm transition ${
                tab === t.id
                  ? 'bg-sky-600 text-white'
                  : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              {t.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-4 py-6">
        {tab === 'chat' ? <ChatPage /> : <RegisterPage />}
      </main>
    </div>
  )
}

export default App
