import { ArrowUpRight, InstagramLogo, Phone } from '@phosphor-icons/react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { FEED_POSTS, SITE } from '../data'
import { EASE, riseChild, staggerParent } from '../motion'

const spotlight = FEED_POSTS[0]

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const posterY = useTransform(scrollYProgress, [0, 1], [0, 34])

  return (
    <section ref={sectionRef} className="hero relative overflow-hidden" aria-labelledby="hero-title">
      <div className="hero-dots pointer-events-none absolute -bottom-8 left-[-24px] h-36 w-52 opacity-60" aria-hidden="true" />

      <div className="shell relative grid items-center gap-12 pb-16 pt-9 sm:pt-12 lg:min-h-[calc(100dvh-72px)] lg:grid-cols-12 lg:gap-8 lg:pb-14 lg:pt-10">
        <motion.div
          className="relative z-10 lg:col-span-7"
          variants={staggerParent}
          initial={reduceMotion ? 'show' : 'hidden'}
          animate="show"
        >
          <motion.p
            variants={riseChild}
            className="flex items-center gap-2.5 text-xs font-bold uppercase leading-none tracking-[0.16em] text-muted"
          >
            <span className="inline-block h-2 w-2 shrink-0 bg-red-text" aria-hidden="true" />
            Kydganj ADC Chauraha, Prayagraj
          </motion.p>

          <motion.h1 id="hero-title" variants={riseChild} className="hero-title mt-5 text-ink sm:mt-6">
            <span className="block">Bike badlo.</span>
            <span className="mt-1 block">
              <span className="highlight-word">Tension</span> <em className="text-red-text">nahi.</em>
            </span>
          </motion.h1>

          <motion.p variants={riseChild} className="mt-6 max-w-[43ch] text-[1.05rem] leading-[1.65] text-muted sm:text-[1.14rem]">
            Quality-checked second-hand bikes and scooties. Easy finance, insurance transfer free and honest Prayagraj prices.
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
        </motion.div>

        <div className="relative lg:col-span-5">
          <motion.div style={reduceMotion ? undefined : { y: posterY }} className="relative mx-auto w-full max-w-[440px] px-2 pb-5 pt-3 sm:px-3 lg:ml-auto lg:mr-0 lg:max-w-[460px] lg:px-0">
            <motion.figure
              className="relative z-10"
              initial={reduceMotion ? false : { opacity: 0, x: 34, rotate: 2.4 }}
              animate={{ opacity: 1, x: 0, rotate: -1.3 }}
              transition={{ duration: 0.85, delay: 0.12, ease: EASE }}
            >
              <div className="relative pb-5 sm:pb-6">
                <div className="hero-dots pointer-events-none absolute right-0 top-0 h-28 w-28 opacity-70 sm:h-36 sm:w-36" aria-hidden="true" />
                <div
                  className="absolute -inset-x-2 -bottom-1 top-6 rotate-[-2.2deg] rounded-[2px] border-2 border-[var(--ink-panel)] bg-[var(--blue)] sm:-inset-x-4 sm:top-7"
                  aria-hidden="true"
                />

                <div className="relative">
                  <span className="tape absolute -top-4 left-1/2 z-20 h-8 w-24 -translate-x-1/2 -rotate-2 sm:w-28" aria-hidden="true" />

                  <div className="overflow-hidden rounded-[2px] border-[6px] border-[var(--surface)] bg-[var(--surface)] shadow-[10px_10px_0_var(--ink-panel)] sm:shadow-[14px_14px_0_var(--ink-panel)]">
                    <img
                      src={spotlight.image}
                      width={spotlight.width}
                      height={spotlight.height}
                      alt={spotlight.alt}
                      fetchPriority="high"
                      decoding="async"
                      className="mx-auto h-auto max-h-[clamp(340px,56vh,600px)] w-auto max-w-full object-contain"
                    />
                  </div>

                  <span className="absolute left-[-8px] top-[46%] z-20 inline-block -rotate-[5deg] border-2 border-[var(--ink-panel)] bg-red px-3 py-1.5 font-display text-[1.1rem] font-extrabold uppercase leading-none tracking-[0.06em] text-on-red shadow-[3px_3px_0_var(--ink-panel)] sm:left-[-20px] sm:text-[1.2rem]">
                    Ride with Trust
                  </span>
                </div>
              </div>

              <figcaption className="relative mt-6 flex items-end justify-between gap-4 border-t-2 border-[var(--line-strong)] pt-4">
                <div className="min-w-0">
                  <p className="text-[0.7rem] font-bold uppercase leading-none tracking-[0.15em] text-red-text">This week's pick</p>
                  <p className="mt-2 font-display text-[1.75rem] font-extrabold uppercase leading-[0.95] text-ink sm:text-[2rem]">
                    Royal Enfield Classic 350
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">First owner. 450 km. Down payment from ₹50,000.</p>
                </div>
                <a
                  href={spotlight.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open the Royal Enfield Classic 350 post on Instagram"
                  className="icon-btn mb-0.5 shrink-0"
                >
                  <InstagramLogo size={20} weight="bold" aria-hidden="true" />
                </a>
              </figcaption>
            </motion.figure>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
