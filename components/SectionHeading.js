export default function SectionHeading({ children, className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`}>
      {/* Left bracket bar */}
      <span
        aria-hidden="true"
        className="block w-1 rounded-full"
        style={{ height: '1.2em', background: '#c9a84c' }}
      />
      <h2 className="text-base md:text-lg font-semibold text-text-primary tracking-wide">
        {children}
      </h2>
      {/* Right bracket bar */}
      <span
        aria-hidden="true"
        className="block w-1 rounded-full"
        style={{ height: '1.2em', background: '#c9a84c' }}
      />
    </div>
  )
}
