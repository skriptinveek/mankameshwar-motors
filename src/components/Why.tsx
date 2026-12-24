import { CheckCircle, FileText, Motorcycle, Wallet } from '@phosphor-icons/react'
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from 'motion/react'
import { useEffect, useRef } from 'react'
import { CHECKS } from '../data'
import { EASE, riseChild, staggerParent } from '../motion'

const PAPER_TAGS = ['RTO transfer', 'Insurance', 'HSRP', 'PUC'] as const

function DeliveredCounter() {
  const reduceMotion = useReducedMotion()
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const count = useMotionValue(reduceMotion ? 2500 : 0)
  const display = useTransform(count, (latest) => Math.round(latest).toLocaleString('en-IN'))

  useEffect(() => {
    if (reduceMotion) {
      count.set(2500)
      return
    }
    if (!inView) return

    const controls = animate(count, 2500, { duration: 1.5, ease: EASE })
    return () => controls.stop()
  }, [count, inView, reduceMotion])

  return (
    <span ref={ref}>
      <span className="sr-only">2,500 plus</span>
      <span aria-hidden="true">
        <motion.span>{display}</motion.span>+
      </span>
    </span>
  )
}

export function Why() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="why" className="section-pad relative bg-paper" aria-labelledby="why-title">
      <div className="shell">
        <motion.div
          className="max-w-4xl"
          variants={staggerParent}
          initial={reduceMotion ? 'show' : 'hidden'}
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
        >
          <motion.h2 id="why-title" variants={riseChild} className="section-title text-ink">
            A used bike shouldn't <span className="text-red-text">feel like a gamble.</span>
          </motion.h2>
          <motion.p variants={riseChild} className="section-lead">
            We check the bike, handle the paperwork and stay honest about the price. You just ride.
          </motion.p>
        </motion.div>

        <motion.div
          className="mt-11 grid gap-4 lg:mt-14 lg:grid-cols-12"
          variants={staggerParent}
          initial={reduceMotion ? 'show' : 'hidden'}
          whileInView="show"
          viewport={{ once: true, amount: 0.12 }}
        >
          <motion.article
            variants={riseChild}
            className="group relative flex min-h-[460px] flex-col overflow-hidden rounded-[2px] border border-line bg-surface lg:col-span-7 lg:row-span-2 lg:min-h-[520px]"
          >
            <div className="relative min-h-[340px] flex-1 overflow-hidden">
              <img
                src="/images/feed-delivery.webp"
                width={720}
                height={950}
                alt="A bike handover in front of the Mankameshwar Motors showroom in Kydganj, Prayagraj."
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover object-[50%_36%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-line px-5 py-4 sm:px-6">
              <p className="text-sm leading-snug text-ink">A handover at Kydganj. The key is still our favourite part.</p>
              <Motorcycle size={26} weight="duotone" className="shrink-0 text-red-text" aria-hidden="true" />
            </div>
          </motion.article>

          <motion.article
            variants={riseChild}
            className="flex flex-col justify-between gap-6 overflow-hidden rounded-[2px] border-2 border-[var(--ink-panel)] bg-red p-6 text-on-red sm:p-7 lg:col-span-5 lg:min-h-[238px]"
          >
            <div className="flex items-start justify-between gap-4">
              <p className="font-display text-[4.6rem] font-black leading-[0.8] tracking-[-0.01em] sm:text-[5.2rem]">
                <DeliveredCounter />
              </p>
              <Motorcycle size={36} weight="fill" className="mt-1 shrink-0 text-[var(--yellow)]" aria-hidden="true" />
            </div>
            <div>
              <p className="font-display text-[1.7rem] font-bold uppercase leading-[0.95] tracking-[0.015em] sm:text-[1.9rem]">
                Two-wheelers delivered
              </p>
              <p className="mt-2 max-w-[36ch] text-sm leading-relaxed opacity-85">
                Since 2021, from first scooties to big-bike upgrades across Prayagraj.
              </p>
            </div>
          </motion.article>

          <motion.article
            variants={riseChild}
            className="flex flex-col overflow-hidden rounded-[2px] border-2 border-[var(--ink-panel)] bg-yellow p-6 text-[#1a1612] sm:p-7 lg:col-span-5 lg:min-h-[238px]"
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-display text-[2rem] font-extrabold uppercase leading-[0.92] sm:text-[2.2rem]">
                Paperwork? Sab sorted.
              </h3>
              <FileText size={32} weight="duotone" className="mt-0.5 shrink-0" aria-hidden="true" />
            </div>
            <p className="mt-3 max-w-[44ch] text-[0.975rem] leading-relaxed opacity-85">
              RTO transfer, insurance, HSRP and PUC are handled in-house, so you don't chase files.
            </p>
            <ul className="mt-auto flex flex-wrap gap-2 pt-5" aria-label="Paperwork we handle">
              {PAPER_TAGS.map((tag) => (
                <li key={tag} className="rounded-full border-[1.5px] border-[#1a1612] px-3 py-1 text-xs font-bold leading-none">
                  {tag}
                </li>
              ))}
            </ul>
          </motion.article>

          <motion.article
            variants={riseChild}
            className="relative flex flex-col overflow-hidden rounded-[2px] border-2 border-[var(--ink-panel)] bg-blue p-6 text-[#fff8ea] sm:p-7 lg:col-span-4 lg:min-h-[250px]"
          >
            <Wallet size={32} weight="duotone" className="relative z-10 text-[var(--yellow)]" aria-hidden="true" />
            <div className="relative z-10 mt-4">
              <h3 className="font-display text-[2.1rem] font-extrabold uppercase leading-[0.92]">Easy finance.</h3>
              <p className="mt-3 max-w-[33ch] text-[0.975rem] leading-relaxed opacity-90">
                Low down payment options and EMI support for almost every budget.
              </p>
            </div>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-7 right-2 select-none font-display text-[9rem] font-black leading-none text-white/10"
            >
              ₹
            </span>
          </motion.article>

          <motion.article
            variants={riseChild}
            className="flex flex-col rounded-[2px] border border-line bg-surface p-6 sm:p-7 lg:col-span-8 lg:min-h-[250px]"
          >
            <h3 className="font-display text-[2rem] font-extrabold uppercase leading-[0.92] text-ink sm:text-[2.2rem]">
              Five checks before we say "ready".
            </h3>
            <ul className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
              {CHECKS.map((check) => (
                <li key={check} className="flex items-center gap-2.5 text-[0.975rem] font-semibold text-ink">
                  <CheckCircle size={22} weight="fill" className="shrink-0 text-red-text" aria-hidden="true" />
                  {check}
                </li>
              ))}
            </ul>
            <p className="mt-auto border-t border-line pt-4 text-sm leading-relaxed text-muted">
              If something doesn't feel right, we tell you before you pay.
            </p>
          </motion.article>
        </motion.div>
      </div>
    </section>
  )
}
