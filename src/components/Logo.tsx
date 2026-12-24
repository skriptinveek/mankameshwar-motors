type LogoProps = {
  onClick?: () => void
  className?: string
}

export function Logo({ onClick, className = '' }: LogoProps) {
  return (
    <a href="#top" onClick={onClick} className={`site-logo inline-flex items-center gap-2.5 ${className}`}>
      <span className="logo-mark" aria-hidden="true">
        MM
      </span>
      <span className="flex flex-col leading-none">
        <span className="logo-word font-display text-[1.3rem] font-extrabold uppercase leading-none tracking-[0.015em] text-ink">
          Mankameshwar
        </span>
        <span className="mt-1 flex items-center gap-1.5 text-[0.6rem] font-bold uppercase leading-none tracking-[0.28em] text-blue-text">
          <span className="h-px w-3 bg-current" aria-hidden="true" />
          <span>Motors</span>
          <span className="h-px w-3 bg-current" aria-hidden="true" />
        </span>
      </span>
      <span className="sr-only">, back to top</span>
    </a>
  )
}
