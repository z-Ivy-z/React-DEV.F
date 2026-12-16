import { useState } from 'react'
import { useForm } from 'react-hook-form'
import Field from '../components/Field'
import { inputClass } from '../components/inputClass'

function RegisterPage() {
  const [enviado, setEnviado] = useState(null)

  const {
    register,
    handleSubmit,
    getValues,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: 'onTouched',
    defaultValues: { nombre: '', email: '', password: '', confirmar: '', terminos: false },
  })

  // Registro simulado: no se envía nada a ningún servidor.
  const onSubmit = async ({ nombre, email }) => {
    await new Promise((r) => setTimeout(r, 400))
    setEnviado({ nombre, email })
    reset()
  }

  if (enviado) {
    return (
      <section className="rounded-xl bg-slate-900 p-6">
        <h2 className="text-xl font-semibold text-emerald-400">¡Registro exitoso!</h2>
        <p className="mt-2">Bienvenido, {enviado.nombre} ({enviado.email}).</p>
        <button
          type="button"
          onClick={() => setEnviado(null)}
          className="mt-4 rounded-lg bg-sky-600 px-4 py-2 hover:bg-sky-500"
        >
          Registrar otra cuenta
        </button>
      </section>
    )
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-4 rounded-xl bg-slate-900 p-6"
    >
      <h2 className="text-xl font-semibold">Crear cuenta</h2>

      <Field id="nombre" label="Nombre" error={errors.nombre}>
        <input
          id="nombre"
          type="text"
          autoComplete="name"
          aria-invalid={!!errors.nombre}
          aria-describedby={errors.nombre ? 'nombre-error' : undefined}
          className={inputClass(errors.nombre)}
          {...register('nombre', {
            required: 'El nombre es obligatorio.',
            minLength: { value: 2, message: 'Mínimo 2 caracteres.' },
            maxLength: { value: 40, message: 'Máximo 40 caracteres.' },
          })}
        />
      </Field>

      <Field id="email" label="Correo electrónico" error={errors.email}>
        <input
          id="email"
          type="email"
          autoComplete="email"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'email-error' : undefined}
          className={inputClass(errors.email)}
          {...register('email', {
            required: 'El correo es obligatorio.',
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: 'Escribe un correo válido.',
            },
          })}
        />
      </Field>

      <Field id="password" label="Contraseña" error={errors.password}>
        <input
          id="password"
          type="password"
          autoComplete="new-password"
          aria-invalid={!!errors.password}
          aria-describedby={errors.password ? 'password-error' : undefined}
          className={inputClass(errors.password)}
          {...register('password', {
            deps: ['confirmar'], // revalida la confirmación si cambia la contraseña
            required: 'La contraseña es obligatoria.',
            minLength: { value: 8, message: 'Mínimo 8 caracteres.' },
            validate: {
              letra: (v) => /[a-zA-Z]/.test(v) || 'Incluye al menos una letra.',
              numero: (v) => /\d/.test(v) || 'Incluye al menos un número.',
            },
          })}
        />
      </Field>

      <Field id="confirmar" label="Confirmar contraseña" error={errors.confirmar}>
        <input
          id="confirmar"
          type="password"
          autoComplete="new-password"
          aria-invalid={!!errors.confirmar}
          aria-describedby={errors.confirmar ? 'confirmar-error' : undefined}
          className={inputClass(errors.confirmar)}
          {...register('confirmar', {
            required: 'Confirma tu contraseña.',
            validate: (v) => v === getValues('password') || 'Las contraseñas no coinciden.',
          })}
        />
      </Field>

      <div className="flex flex-col gap-1">
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            aria-invalid={!!errors.terminos}
            {...register('terminos', { required: 'Debes aceptar los términos.' })}
          />
          Acepto los términos y condiciones
        </label>
        {errors.terminos && (
          <p role="alert" className="text-sm text-rose-400">{errors.terminos.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="rounded-lg bg-sky-600 px-4 py-2 font-medium transition hover:bg-sky-500 disabled:opacity-50"
      >
        {isSubmitting ? 'Registrando...' : 'Registrarme'}
      </button>
    </form>
  )
}

export default RegisterPage
