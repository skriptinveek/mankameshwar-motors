import { Sparkle } from '@phosphor-icons/react'
import { MARQUEE_ITEMS } from '../data'

export function Marquee() {
  return (
    <section className="marquee border-y-2 border-[var(--ink-panel)] bg-red text-on-red" aria-label="What every deal includes">
      <p className="sr-only">
        Easy finance available, insurance transfer free, sealed engine, first owner, less running, honest Prayagraj prices.
      </p>

      <div className="marquee-track" aria-hidden="true">
        {[0, 1].map((group) => (
          <div key={group} className="marquee-group" aria-hidden={group === 1 ? 'true' : undefined}>
            {MARQUEE_ITEMS.map((item) => (
              <span key={item} className="flex shrink-0 items-center gap-5 sm:gap-7">
                <span className="whitespace-nowrap font-display text-[1.2rem] font-extrabold uppercase leading-none tracking-[0.05em] sm:text-[1.35rem]">
                  {item}
                </span>
                <Sparkle size={17} weight="fill" className="shrink-0 text-[var(--yellow)]" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
