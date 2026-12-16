import { useForm } from 'react-hook-form'

const MAX_LENGTH = 2000

function ChatForm({ onSend }) {
  const {
    register,
    handleSubmit,
    reset,
    setFocus,
    formState: { errors, isValid },
  } = useForm({ mode: 'onChange', defaultValues: { mensaje: '' } })

  const enviar = ({ mensaje }) => {
    onSend(mensaje.trim())
    reset()
    setFocus('mensaje')
  }

  return (
    <form onSubmit={handleSubmit(enviar)} className="flex flex-col gap-1" noValidate>
      <div className="flex gap-2">
        <input
          type="text"
          autoComplete="off"
          placeholder="Escribe tu mensaje..."
          aria-invalid={errors.mensaje ? 'true' : 'false'}
          className="flex-1 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 outline-none focus:border-sky-500"
          {...register('mensaje', {
            required: 'Escribe un mensaje.',
            maxLength: { value: MAX_LENGTH, message: `Máximo ${MAX_LENGTH} caracteres.` },
            validate: (v) => v.trim().length > 0 || 'El mensaje no puede estar vacío.',
          })}
        />
        <button
          type="submit"
          disabled={!isValid}
          className="rounded-lg bg-sky-600 px-4 py-2 font-medium transition hover:bg-sky-500 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Enviar
        </button>
      </div>
      {errors.mensaje && (
        <p role="alert" className="text-sm text-rose-400">{errors.mensaje.message}</p>
      )}
    </form>
  )
}

export default ChatForm
