export default function FloatingMusic({ playing, onToggle }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center">
      <div className="flex w-full max-w-[480px] justify-end px-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <button
          onClick={onToggle}
          aria-label={playing ? 'Pausar música' : 'Reproducir música'}
          className={`pointer-events-auto grid h-12 w-12 place-items-center rounded-full border border-oro bg-vino-oscuro/90 text-oro-claro shadow-lg backdrop-blur ${playing ? 'animar-pulso' : ''}`}
        >
          {playing ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3v10.550A4 4 0 1014 17V7h4V3h-6z" /></svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3v10.550A4 4 0 1014 17V7h4V3h-6z" opacity=".55" /><path d="M3 3l18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          )}
        </button>
      </div>
    </div>
  )
}
