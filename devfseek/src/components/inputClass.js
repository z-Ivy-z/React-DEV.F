export const inputClass = (hayError) =>
  `rounded-lg border bg-slate-900 px-3 py-2 outline-none focus:border-sky-500 ${
    hayError ? 'border-rose-500' : 'border-slate-700'
  }`
