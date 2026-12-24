import { ArrowUpRight, List, Phone, X } from '@phosphor-icons/react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { NAV_LINKS, SITE } from '../data'
import { EASE } from '../motion'
import { Logo } from './Logo'
import { ThemeToggle } from './ThemeToggle'

export function Header() {
  const [open, setOpen] = useState(false)
  const reduceMotion = useReducedMotion()
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const wasOpenRef = useRef(false)

  useEffect(() => {
    if (open) {
      wasOpenRef.current = true
      closeButtonRef.current?.focus()
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false
      menuButtonRef.current?.focus()
    }
  }, [open])

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        return
      }

      if (event.key !== 'Tab') return

      const panel = panelRef.current
      const closeButton = closeButtonRef.current
      if (!panel || !closeButton) return

      const focusable = [
        closeButton,
        ...Array.from(panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')),
      ]
      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  return (
    <>
      <header className="site-header sticky top-0 z-40">
        <div className="tricolor" aria-hidden="true" />
        <div className="shell flex h-[68px] items-center justify-between gap-2 sm:gap-5">
          <Logo />

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="nav-link">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <ThemeToggle />
            <a href={SITE.phoneHref} className="btn btn-outline btn-sm hidden md:inline-flex">
              <Phone size={16} weight="fill" aria-hidden="true" />
              Call {SITE.phoneDisplay}
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              className="icon-btn lg:hidden"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(true)}
            >
              <List size={22} weight="bold" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-50 flex flex-col bg-paper text-ink lg:hidden"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.22, ease: EASE }}
          >
            <div className="tricolor" aria-hidden="true" />
            <div className="shell flex h-[68px] shrink-0 items-center justify-between border-b border-line">
              <Logo onClick={() => setOpen(false)} />
              <button
                ref={closeButtonRef}
                type="button"
                className="icon-btn"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
              >
                <X size={22} weight="bold" aria-hidden="true" />
              </button>
            </div>

            <div ref={panelRef} className="shell flex flex-1 flex-col justify-between overflow-y-auto pb-8 pt-6">
              <nav aria-label="Mobile" className="flex flex-col">
                {NAV_LINKS.map((link, index) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between border-b border-line py-4 font-display text-[2.45rem] font-extrabold uppercase leading-none"
                    initial={reduceMotion ? false : { opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: reduceMotion ? 0 : 0.06 + index * 0.05, duration: 0.35, ease: EASE }}
                  >
                    {link.label}
                    <ArrowUpRight size={26} weight="bold" className="text-red-text" aria-hidden="true" />
                  </motion.a>
                ))}
              </nav>

              <div className="mt-10">
                <div className="grid gap-3">
                  <a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full">
                    Book a test ride
                    <ArrowUpRight size={18} weight="bold" aria-hidden="true" />
                  </a>
                  <a href={SITE.phoneHref} className="btn btn-outline w-full">
                    <Phone size={17} weight="fill" aria-hidden="true" />
                    Call {SITE.phoneDisplay}
                  </a>
                </div>
                <p className="mt-5 text-sm leading-relaxed text-muted">
                  Kydganj ADC Chauraha, Prayagraj
                  <br />
                  Office hours: {SITE.hours}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
