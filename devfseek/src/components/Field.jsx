// Campo de formulario con etiqueta y mensaje de error accesibles.
function Field({ id, label, error, children }) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm text-slate-300">{label}</label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-sm text-rose-400">
          {error.message}
        </p>
      )}
    </div>
  )
}

export default Field
