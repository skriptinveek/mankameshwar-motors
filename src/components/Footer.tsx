import { ArrowUpRight, InstagramLogo, Phone, WhatsappLogo } from '@phosphor-icons/react'
import { NAV_LINKS, SITE } from '../data'

const YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[var(--ink-panel)] text-[var(--ink-panel-text)]">
      <div className="tricolor" aria-hidden="true" />

      <div className="shell relative pt-14 sm:pt-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <a href="#top" className="inline-flex items-center gap-3">
              <span className="logo-mark" aria-hidden="true">
                MM
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-[1.55rem] font-extrabold uppercase leading-none tracking-[0.015em] text-[var(--ink-panel-text)]">
                  Mankameshwar
                </span>
                <span className="mt-1.5 flex items-center gap-1.5 text-[0.62rem] font-bold uppercase leading-none tracking-[0.28em] text-[var(--yellow)]">
                  <span className="h-px w-3 bg-current" aria-hidden="true" />
                  <span>Motors</span>
                  <span className="h-px w-3 bg-current" aria-hidden="true" />
                </span>
              </span>
              <span className="sr-only">, back to top</span>
            </a>

            <p lang="hi" className="mt-6 font-hindi text-[1.55rem] leading-tight text-[var(--ink-panel-text)]">
              मनकामेश्वर मोटर्स
            </p>
            <p className="mt-2 font-display text-[1.35rem] font-extrabold uppercase italic leading-none tracking-[0.03em] text-[var(--yellow)]">
              Ride with Trust
            </p>
            <p className="mt-4 max-w-[38ch] text-[0.95rem] leading-relaxed text-[var(--ink-panel-muted)]">
              Second-hand bikes and scooties in best condition, with finance and paperwork sorted. Serving Prayagraj from Kydganj
              ADC Chauraha since 2021.
            </p>

            <ul className="mt-6 flex items-center gap-2.5" aria-label="Mankameshwar Motors on social media">
              <li>
                <a
                  href={SITE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn"
                  aria-label="Follow Mankameshwar Motors on Instagram"
                >
                  <InstagramLogo size={20} weight="bold" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={SITE.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn"
                  aria-label="Chat with Mankameshwar Motors on WhatsApp"
                >
                  <WhatsappLogo size={20} weight="bold" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href={SITE.phoneHref} className="social-btn" aria-label={`Call Mankameshwar Motors on ${SITE.phoneDisplay}`}>
                  <Phone size={19} weight="fill" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          <div className="grid grid-cols-1 gap-9 sm:grid-cols-3 sm:gap-6 lg:col-span-7 lg:gap-8">
            <nav aria-label="Explore">
              <h2 className="text-[0.7rem] font-bold uppercase leading-none tracking-[0.18em] text-[var(--yellow)]">Explore</h2>
              <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 sm:flex sm:flex-col sm:gap-3">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="footer-link">
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" className="footer-link inline-flex items-center gap-1">
                    Instagram
                    <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </nav>

            <div>
              <h2 className="text-[0.7rem] font-bold uppercase leading-none tracking-[0.18em] text-[var(--yellow)]">Showroom</h2>
              <address className="mt-4 text-[0.95rem] not-italic leading-relaxed text-[var(--ink-panel-muted)]">
                Kydganj ADC Chauraha,
                <br />
                near Gangotri Hospital,
                <br />
                Prayagraj, Uttar Pradesh 211003
              </address>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-[var(--ink-panel-muted)]">
                Office hours:
                <br />
                <span className="font-semibold text-[var(--ink-panel-text)]">{SITE.hours}</span>
              </p>
            </div>

            <div>
              <h2 className="text-[0.7rem] font-bold uppercase leading-none tracking-[0.18em] text-[var(--yellow)]">Talk to us</h2>
              <div className="mt-4 flex flex-col items-start gap-2.5">
                <a href={SITE.phoneHref} className="footer-link font-semibold text-[var(--ink-panel-text)]">
                  {SITE.phoneDisplay}
                </a>
                <a href={SITE.altPhoneHref} className="footer-link">
                  {SITE.altPhoneDisplay}
                </a>
              </div>
              <a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm mt-5">
                Book a test ride
                <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-[rgba(244,237,221,0.16)] py-6 text-xs leading-relaxed text-[var(--ink-panel-muted)] sm:flex-row sm:items-start sm:justify-between sm:gap-8">
          <p>
            © {YEAR} Mankameshwar Motors, Prayagraj. All rights reserved.
            <br className="hidden sm:block" /> Bike names and marks belong to their respective owners.
          </p>
          <p className="max-w-[52ch] sm:text-right">
            Availability, down payments and offers change often. Confirm current details on WhatsApp or at the showroom before you
            visit.
          </p>
        </div>
      </div>

      <div className="shell pointer-events-none select-none overflow-hidden" aria-hidden="true">
        <p className="whitespace-nowrap text-center font-display text-[clamp(2rem,13.7vw,12.4rem)] font-black uppercase leading-[0.78] tracking-[-0.02em] text-transparent [-webkit-text-stroke:1px_rgba(244,237,221,0.2)]">
          Mankameshwar
        </p>
      </div>
    </footer>
  )
}
