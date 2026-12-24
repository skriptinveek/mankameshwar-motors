import { ArrowUpRight, CaretLeft, CaretRight, InstagramLogo, Sparkle } from '@phosphor-icons/react'
import { motion, useReducedMotion } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { FEED_POSTS, INSTAGRAM_PROFILE, SITE } from '../data'
import { riseChild, staggerParent } from '../motion'

const PROFILE_STATS = [
  { label: 'Posts', value: INSTAGRAM_PROFILE.posts },
  { label: 'Followers', value: INSTAGRAM_PROFILE.followers },
  { label: 'Following', value: INSTAGRAM_PROFILE.following },
] as const

export function Feed() {
  const trackRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)

  const updateControls = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    setCanPrev(track.scrollLeft > 8)
    setCanNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 8)
  }, [])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    updateControls()
    const observer = new ResizeObserver(updateControls)
    observer.observe(track)
    return () => observer.disconnect()
  }, [updateControls])

  const scrollByCard = (direction: 1 | -1) => {
    const track = trackRef.current
    if (!track) return
    const firstCard = track.querySelector<HTMLElement>('[data-feed-card]')
    const gap = 16
    const distance = firstCard ? firstCard.offsetWidth + gap : track.clientWidth * 0.8
    const maxScroll = track.scrollWidth - track.clientWidth
    const target = Math.max(0, Math.min(maxScroll, track.scrollLeft + direction * distance))
    // Update the arrows from the destination right away, so quick repeated clicks stay in step with smooth scrolling.
    setCanPrev(target > 8)
    setCanNext(target < maxScroll - 8)
    track.scrollBy({ left: direction * distance, behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  return (
    <section id="feed" className="section-pad relative overflow-hidden border-t border-line bg-paper-2" aria-labelledby="feed-title">
      <div className="shell">
        <motion.div
          className="grid gap-9 lg:grid-cols-12 lg:items-end lg:gap-10"
          variants={staggerParent}
          initial={reduceMotion ? 'show' : 'hidden'}
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div variants={riseChild} className="lg:col-span-7">
            <p className="flex items-center gap-2.5 text-xs font-bold uppercase leading-none tracking-[0.16em] text-muted">
              <span className="inline-block h-2 w-2 shrink-0 bg-red-text" aria-hidden="true" />
              Fresh off the feed
            </p>
            <h2 id="feed-title" className="section-title mt-4 text-ink">
              Real bikes. <span className="text-red-text">Real posts.</span>
            </h2>
            <p className="section-lead">
              Every bike below went up on our Instagram first. Models, down payments and offers are exactly as shared there.
            </p>
          </motion.div>

          <motion.aside
            variants={riseChild}
            aria-label="Mankameshwar Motors on Instagram"
            className="rounded-[2px] border-2 border-[var(--ink-panel)] bg-surface p-5 shadow-[6px_6px_0_var(--ink-panel)] sm:p-6 lg:col-span-5"
          >
            <div className="flex items-center gap-4">
              <img
                src={INSTAGRAM_PROFILE.image}
                width={96}
                height={96}
                alt="The owner of Mankameshwar Motors with a blue bike at the showroom."
                loading="lazy"
                decoding="async"
                className="h-[76px] w-[76px] shrink-0 rounded-full border-2 border-[var(--ink-panel)] object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="font-display text-[1.5rem] font-extrabold uppercase leading-none tracking-[0.01em] text-ink">
                  {INSTAGRAM_PROFILE.displayName}
                </p>
                <p className="mt-1.5 text-sm font-bold leading-none text-red-text">{INSTAGRAM_PROFILE.handle}</p>
                <p lang="hi" className="mt-2 font-hindi text-[0.95rem] leading-snug text-muted">
                  {INSTAGRAM_PROFILE.bioHindi}
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-4">
              <dl className="flex flex-wrap items-baseline gap-x-6 gap-y-3">
                {PROFILE_STATS.map((stat) => (
                  <div key={stat.label} className="flex items-baseline gap-1.5">
                    <dt className="text-[0.7rem] font-bold uppercase leading-none tracking-[0.13em] text-muted">{stat.label}</dt>
                    <dd className="order-first font-display text-[1.45rem] font-extrabold leading-none text-ink">{stat.value}</dd>
                  </div>
                ))}
              </dl>
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-sm w-full sm:ml-auto sm:w-auto"
              >
                <InstagramLogo size={16} weight="bold" aria-hidden="true" />
                Follow on Instagram
              </a>
            </div>
          </motion.aside>
        </motion.div>

        <div className="mt-11 flex items-center justify-between gap-4 lg:mt-14">
          <p className="text-xs font-bold uppercase leading-none tracking-[0.16em] text-muted">
            Latest posts <span className="text-red-text">/ 06</span>
          </p>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              className="rail-btn"
              onClick={() => scrollByCard(-1)}
              disabled={!canPrev}
              aria-label="Show previous posts"
              aria-controls="feed-rail"
            >
              <CaretLeft size={20} weight="bold" aria-hidden="true" />
            </button>
            <button
              type="button"
              className="rail-btn"
              onClick={() => scrollByCard(1)}
              disabled={!canNext}
              aria-label="Show next posts"
              aria-controls="feed-rail"
            >
              <CaretRight size={20} weight="bold" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          id="feed-rail"
          role="region"
          aria-label="Recent Instagram posts"
          tabIndex={0}
          onScroll={updateControls}
          className="feed-track -mx-1 mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-4 pt-1"
        >
          {FEED_POSTS.map((post, index) => (
            <article key={post.id} data-feed-card className="w-[80vw] max-w-[326px] shrink-0 snap-start sm:w-[326px]">
              <a
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col overflow-hidden rounded-[2px] border border-line bg-surface transition-[border-color,transform] duration-300 ease-out hover:-translate-y-1 hover:border-[var(--line-strong)]"
              >
                <div className="poster-mat relative flex h-[390px] items-center justify-center overflow-hidden p-3 sm:h-[438px]">
                  <img
                    src={post.image}
                    width={post.width}
                    height={post.height}
                    alt={post.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#fbf7ec] px-2.5 py-1 text-[0.65rem] font-bold uppercase leading-none tracking-[0.12em] text-[#1a1612]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <div className="flex flex-1 flex-col border-t border-line p-5">
                  <h3 className="font-display text-[1.6rem] font-extrabold uppercase leading-[0.95] text-ink">{post.title}</h3>
                  <p className="mt-2 text-[0.925rem] leading-relaxed text-muted">{post.blurb}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-red-text">
                    View post
                    <ArrowUpRight
                      size={16}
                      weight="bold"
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                    <span className="sr-only">(opens Instagram in a new tab)</span>
                  </span>
                </div>
              </a>
            </article>
          ))}
        </div>

        <p className="mt-2 flex items-start gap-2.5 text-sm leading-relaxed text-muted">
          <Sparkle size={16} weight="fill" className="mt-1 shrink-0 text-red-text" aria-hidden="true" />
          <span>
            <strong className="font-bold text-ink">Recent posts, not live stock.</strong> Prices and down payments are as posted. Confirm
            availability on WhatsApp before you ride over.
          </span>
        </p>
      </div>
    </section>
  )
}
