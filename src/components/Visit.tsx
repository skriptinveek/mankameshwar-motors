import { ArrowUpRight, Clock, MapPin, Phone } from '@phosphor-icons/react'
import { motion, useReducedMotion } from 'motion/react'
import { SITE } from '../data'
import { riseChild, staggerParent } from '../motion'

export function Visit() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="visit" className="visit-section section-pad relative overflow-hidden" aria-labelledby="visit-title">
      <div className="visit-dots pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="shell relative grid gap-11 lg:grid-cols-12 lg:items-start lg:gap-10">
        <motion.div
          className="lg:col-span-5"
          variants={staggerParent}
          initial={reduceMotion ? 'show' : 'hidden'}
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h2
            id="visit-title"
            variants={riseChild}
            className="font-display text-[clamp(2.5rem,4.7vw,4.25rem)] font-black uppercase leading-[0.88] tracking-[-0.01em] text-[#1a1612]"
          >
            Aapki next bike.
            <span className="mt-1 block text-red-text">Yahin khadi hai.</span>
          </motion.h2>

          <motion.p variants={riseChild} className="mt-6 max-w-[40ch] text-[1.05rem] leading-[1.65] text-[#3d352c] sm:text-[1.12rem]">
            Come see the bikes in person at Kydganj ADC Chauraha. Take a test ride, talk finance and walk out with the paperwork
            sorted.
          </motion.p>

          <motion.div variants={riseChild} className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Book a test ride
              <ArrowUpRight size={18} weight="bold" aria-hidden="true" />
            </a>
            <a href={SITE.phoneHref} className="btn btn-outline">
              <Phone size={17} weight="fill" aria-hidden="true" />
              Call {SITE.phoneDisplay}
            </a>
          </motion.div>

          <motion.p variants={riseChild} className="mt-7 flex items-center gap-3 text-sm font-semibold text-[#3d352c]">
            <span className="inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-[#1a1612]" aria-hidden="true" />
            2,500+ two-wheelers delivered since 2021
          </motion.p>
        </motion.div>

        <motion.div
          className="lg:col-span-7"
          variants={riseChild}
          initial={reduceMotion ? 'show' : 'hidden'}
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="visit-card rounded-[2px] border-2 border-[#1a1612] bg-surface p-5 text-ink shadow-[8px_8px_0_#1a1612] sm:p-7 sm:shadow-[12px_12px_0_#1a1612]">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-[0.7rem] font-bold uppercase leading-none tracking-[0.16em] text-red-text">Showroom</p>
                <p className="mt-2 font-display text-[1.9rem] font-extrabold uppercase leading-none text-ink sm:text-[2.15rem]">
                  Kydganj ADC Chauraha
                </p>
              </div>
              <a href={SITE.directionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-dark btn-sm">
                <MapPin size={16} weight="fill" aria-hidden="true" />
                Get directions
              </a>
            </div>

            <dl className="mt-6 grid gap-x-8 gap-y-5 border-t border-line pt-6 sm:grid-cols-[1.2fr_1fr]">
              <div>
                <dt className="flex items-center gap-2 text-[0.7rem] font-bold uppercase leading-none tracking-[0.15em] text-muted">
                  <MapPin size={15} weight="fill" className="text-red-text" aria-hidden="true" />
                  Address
                </dt>
                <dd className="mt-2.5 text-[0.975rem] font-medium leading-relaxed text-ink">
                  Kydganj ADC Chauraha,
                  <br />
                  near Gangotri Hospital,
                  <br />
                  Prayagraj, Uttar Pradesh 211003
                </dd>

                <dt className="mt-5 flex items-center gap-2 text-[0.7rem] font-bold uppercase leading-none tracking-[0.15em] text-muted">
                  <Clock size={15} weight="bold" className="text-red-text" aria-hidden="true" />
                  Office hours
                </dt>
                <dd className="mt-2 font-display text-[1.5rem] font-extrabold uppercase leading-none tracking-[0.01em] text-ink">
                  {SITE.hours}
                </dd>
              </div>

              <div>
                <dt className="flex items-center gap-2 text-[0.7rem] font-bold uppercase leading-none tracking-[0.15em] text-muted">
                  <Phone size={15} weight="fill" className="text-red-text" aria-hidden="true" />
                  Call or WhatsApp
                </dt>
                <dd className="mt-2.5">
                  <span className="flex flex-col items-start gap-2">
                    <a
                      href={SITE.phoneHref}
                      className="font-display text-[1.85rem] font-extrabold uppercase leading-none tracking-[0.01em] text-ink underline decoration-2 underline-offset-4 transition-colors hover:text-red-text"
                    >
                      {SITE.phoneDisplay}
                    </a>
                    <a
                      href={SITE.altPhoneHref}
                      className="text-[0.95rem] font-semibold text-muted underline decoration-1 underline-offset-4 transition-colors hover:text-ink"
                    >
                      Alt: {SITE.altPhoneDisplay}
                    </a>
                  </span>
                  <span className="mt-4 block max-w-[28ch] text-sm leading-relaxed text-muted">
                    Message us on WhatsApp to check which bikes are in stock right now.
                  </span>
                </dd>
              </div>
            </dl>

            <div className="relative mt-6 h-[270px] overflow-hidden rounded-[2px] border-2 border-[#1a1612] bg-[var(--surface-2)] sm:h-[320px]">
              <iframe
                src={SITE.mapEmbedUrl}
                title="Google Map showing Mankameshwar Motors at Kydganj ADC Chauraha, Prayagraj"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
