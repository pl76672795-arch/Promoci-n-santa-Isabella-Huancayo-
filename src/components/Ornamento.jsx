export default function Ornamento({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px w-14 bg-gradient-to-r from-transparent to-oro" />
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6L12 2z" fill="#C59B38" />
      </svg>
      <span className="h-px w-14 bg-gradient-to-l from-transparent to-oro" />
    </div>
  )
}
