import { ChatCircleDots, FileText, Key, MagnifyingGlass } from '@phosphor-icons/react'
import { motion, useReducedMotion } from 'motion/react'
import { PROCESS_STEPS } from '../data'
import { riseChild, staggerParent } from '../motion'

const STEP_ICONS = [ChatCircleDots, MagnifyingGlass, FileText, Key] as const

export function Process() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="process" className="section-pad relative overflow-hidden border-t border-line bg-paper" aria-labelledby="process-title">
      <div className="shell">
        <motion.div
          className="max-w-4xl"
          variants={staggerParent}
          initial={reduceMotion ? 'show' : 'hidden'}
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
        >
          <motion.h2 id="process-title" variants={riseChild} className="section-title text-ink">
            Four stops. <span className="text-red-text">Zero runaround.</span>
          </motion.h2>
          <motion.p variants={riseChild} className="section-lead">
            From the first WhatsApp message to the key in your hand, here is how buying a bike from us actually goes.
          </motion.p>
        </motion.div>

        <div className="relative mt-12 lg:mt-16">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-8 hidden border-t-2 border-dashed border-line-strong lg:block"
          />

          <motion.ol
            className="grid lg:grid-cols-4 lg:gap-x-7"
            variants={staggerParent}
            initial={reduceMotion ? 'show' : 'hidden'}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            {PROCESS_STEPS.map((step, index) => {
              const Icon = STEP_ICONS[index]

              return (
                <motion.li
                  key={step.number}
                  variants={riseChild}
                  className="relative grid grid-cols-[56px_1fr] gap-x-5 pb-9 last:pb-0 lg:flex lg:flex-col lg:items-center lg:gap-x-0 lg:pb-0 lg:text-center"
                >
                  {index < PROCESS_STEPS.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute left-[27px] top-[60px] h-[calc(100%-60px)] border-l-2 border-dashed border-line-strong lg:hidden"
                    />
                  )}

                  <span className="relative z-10 grid h-14 w-14 place-items-center rounded-full border-2 border-[var(--ink-panel)] bg-red font-display text-[1.45rem] font-black leading-none tracking-[0.02em] text-on-red lg:h-16 lg:w-16 lg:text-[1.65rem] lg:shadow-[0_0_0_7px_var(--bg)]">
                    {step.number}
                  </span>

                  <div className="pt-0.5 lg:pt-8">
                    <span
                      aria-hidden="true"
                      className="hidden h-12 w-12 items-center justify-center rounded-[2px] border-2 border-[var(--ink-panel)] bg-yellow text-[#1a1612] shadow-[3px_3px_0_var(--ink-panel)] lg:mx-auto lg:flex"
                    >
                      <Icon size={26} weight="bold" />
                    </span>

                    <h3 className="flex items-center gap-2.5 font-display text-[1.75rem] font-extrabold uppercase leading-[0.95] text-ink sm:text-[1.95rem] lg:mt-5 lg:justify-center">
                      <Icon size={24} weight="bold" className="shrink-0 text-red-text lg:hidden" aria-hidden="true" />
                      {step.title}
                    </h3>
                    <p className="mt-2.5 max-w-[34ch] text-[0.975rem] leading-relaxed text-muted lg:mx-auto">{step.text}</p>
                  </div>
                </motion.li>
              )
            })}
          </motion.ol>
        </div>
      </div>
    </section>
  )
}
