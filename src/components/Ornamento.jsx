export default function Ornamento({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-2 ${className}`} aria-hidden="true">
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-oro" />
      <span className="h-1.5 w-1.5 rotate-45 bg-oro" />
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M12 1l2.8 8.2L23 12l-8.200 2.800L12 23l-2.800-8.200L1 12l8.200-2.800L12 1z" fill="#C59B38" />
        <circle cx="12" cy="12" r="2" fill="#F9F5ED" />
      </svg>
      <span className="h-1.5 w-1.5 rotate-45 bg-oro" />
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-oro" />
    </div>
  )
}
