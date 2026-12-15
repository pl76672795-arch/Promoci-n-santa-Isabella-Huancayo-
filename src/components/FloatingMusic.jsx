export default function FloatingMusic({ playing, onToggle }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center">
      <div className="flex w-full max-w-[480px] justify-end px-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <button
          type="button"
          onClick={onToggle}
          aria-label={playing ? 'Pausar música' : 'Reproducir música'}
          className="pointer-events-auto inline-flex items-center gap-2.5 rounded-full border border-oro/80 bg-[#FAF6EE]/95 px-4 py-2.5 text-vino shadow-[0_12px_28px_-8px_rgba(35,6,13,0.65)] backdrop-blur-md transition active:scale-95"
        >
          {playing ? (
            <>
              <span className="flex h-3.5 items-end gap-[2px]" aria-hidden="true">
                <span className="eq-bar h-full w-[2.5px] rounded-full bg-vino" style={{ animationDelay: '0ms' }} />
                <span className="eq-bar h-full w-[2.5px] rounded-full bg-oro-oscuro" style={{ animationDelay: '180ms' }} />
                <span className="eq-bar h-full w-[2.5px] rounded-full bg-vino" style={{ animationDelay: '340ms' }} />
              </span>
              <span className="font-cinzel text-[10.5px] font-semibold tracking-[0.18em]">PAUSAR</span>
            </>
          ) : (
            <>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
              <span className="font-cinzel text-[10.5px] font-semibold tracking-[0.18em]">MÚSICA</span>
            </>
          )}
        </button>
      </div>
    </div>
  )
}
