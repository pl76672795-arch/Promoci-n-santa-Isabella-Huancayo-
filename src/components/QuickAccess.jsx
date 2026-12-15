const ITEMS = [
  { id: 'ubicacion', etiqueta: 'Ubicación', icono: 'M12 2a7 7 0 00-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 00-7-7zm0 9.5A2.5 2.5 0 1112 6a2.5 2.5 0 010 5.5z' },
  { id: 'programa', etiqueta: 'Programa', icono: 'M7 2v2H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V6a2 2 0 00-2-2h-2V2h-2v2H9V2H7zm-2 8h14v10H5V10z' },
  { id: 'integrantes', etiqueta: '29 Alumnos', icono: 'M16 11a3 3 0 100-6 3 3 0 000 6zM8 11a3 3 0 100-6 3 3 0 000 6zm0 2c-2.3 0-7 1.2-7 3.5V19h14v-2.5C15 14.2 10.3 13 8 13zm8 0c-.3 0-.6 0-1 .1 1.2.8 2 1.9 2 3.4V19h6v-2.5c0-2.3-4.700-3.500-7-3.500z' },
  { id: 'confirmar', etiqueta: 'Confirmar', icono: 'M9 16.2l-3.5-3.5L4 14.2l5 5 11-11-1.500-1.500L9 16.200z' },
]

export default function QuickAccess() {
  const ir = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  return (
    <nav aria-label="Accesos rápidos" className="-mt-7 px-5">
      <ul className="grid grid-cols-4 gap-2 rounded-sm border border-oro/60 bg-perla p-3 shadow-[0_10px_28px_-10px_rgba(90,20,36,0.5)]">
        {ITEMS.map((it) => (
          <li key={it.id}>
            <button onClick={() => ir(it.id)} className="flex w-full flex-col items-center gap-1.5 rounded-sm py-1.5 text-vino transition active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-vino">
              <span className="grid h-11 w-11 place-items-center rounded-full border border-oro bg-marfil">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#5A1424"><path d={it.icono} /></svg>
              </span>
              <span className="font-jakarta text-[11px] font-semibold leading-tight">{it.etiqueta}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
