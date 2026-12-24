# Mankameshwar Motors, Prayagraj

Landing page for Mankameshwar Motors, a second-hand bike and scooty dealership at Kydganj ADC Chauraha, Prayagraj. The page is built around the dealership's real Instagram feed, poster art and Hinglish voice: "Bike badlo. Tension nahi."

This is page one of the site. More pages can be added alongside it in `src/`.

## Run locally

```bash
npm install
npm run dev
```

```bash
npm run build    # type-check and production build
npm run preview  # serve the production build
npm run lint     # oxlint
```

Requires Node 20.19 or newer (or 22.12 or newer), as needed by Vite 8.

## What is on the page

- **Hero**: "Bike badlo. Tension nahi." with the Royal Enfield Classic 350 post from the feed and the two main actions, WhatsApp test ride booking and a phone call.
- **Promises marquee**: the offers that show up again and again in the dealership's posts.
- **Why us**: bento grid covering the 2,500+ two-wheelers delivered since 2021, paperwork handled in-house, finance support and the five checks before a bike is marked ready.
- **The feed**: real profile numbers and six recent Instagram posts, with a swipeable rail and prev/next controls.
- **How it works**: four steps from first WhatsApp message to key handover.
- **Visit**: marigold block with address, office hours, phone numbers, a "Get directions" link and the Google Maps embed.
- **Footer**: Devanagari brand line, social links, explore links, showroom details and disclaimers.

## Stack

- React 19, Vite, TypeScript, Tailwind CSS v4
- Motion for scroll reveals, the hero parallax and the delivered counter
- Phosphor Icons
- Self-hosted fonts in `public/fonts/`: Barlow Condensed (display), DM Sans (body), Tiro Devanagari Hindi (Hindi lines). All are open fonts under the SIL Open Font License.

## Project layout

```text
index.html                 meta, theme init script, AutoDealer JSON-LD
src/App.tsx                page composition and MotionConfig
src/data.ts                single source of truth for contact details, posts, steps, checks
src/index.css              theme tokens, font faces, component classes, reduced-motion rules
src/motion.ts              shared easing and reveal variants
src/components/            Header, Hero, Marquee, Why, Feed, Process, Visit, Footer and helpers
public/images/             compressed post images and profile photo from the feed
public/og-cover.jpg        1200x630 social share card
```

### Editing business details

Update `src/data.ts` for the phone numbers, WhatsApp message, address, map links, feed posts, process steps and checks. The components all read from that file. The JSON-LD block in `index.html` is static, so update its phone number and address there as well when they change.

## Theme

Light and dark themes share one set of CSS variables in `src/index.css`, switched with `data-theme` on `<html>`.

- An inline script in `index.html` applies the saved choice from `localStorage` (`mm-theme`) or the system preference before first paint, so there is no flash.
- The header toggle updates the theme, `color-scheme` and the `theme-color` meta tag.
- The Visit block stays marigold in both themes on purpose. Its color tokens are pinned in CSS so contrast stays predictable.

## Accessibility and motion

- Skip link to the main content, visible focus rings, and a single H1.
- The mobile menu is a modal dialog with a focus trap, Escape to close and focus returned to the menu button. Background scroll is locked while it is open.
- The feed rail is a labelled, focusable scroll region; arrows disable at either end and update immediately during smooth scrolling.
- All motion is CSS and JavaScript only, with no autoplaying video. `prefers-reduced-motion` disables the marquee animation, smooth scrolling and Motion transforms; the counter jumps straight to 2,500.

## Data source and content notes

- Profile details (784 posts, 8,333 followers, 384 following, bio) and the six feed posts were collected from [@mankameshwarmotors](https://www.instagram.com/mankameshwarmotors/) on 24 December 2026. Captions, down payments, models and offers are reproduced as posted at that time.
- The page labels the rail "Recent posts, not live stock." Availability, prices and offers should be confirmed on WhatsApp or at the showroom.
- Contact numbers on the page: 87870 54576 (primary call and WhatsApp) and 70807 86635 (alternate).
- Address: Kydganj ADC Chauraha, near Gangotri Hospital, Prayagraj, Uttar Pradesh 211003. Office hours: 11:00 am to 7:00 pm.
- Poster images belong to Mankameshwar Motors. Barlow Condensed, DM Sans and Tiro Devanagari Hindi are used under the SIL Open Font License. Brand names shown in the posters belong to their respective owners.

## Deployment

- Repository: [skriptinveek/mankameshwar-motors](https://github.com/skriptinveek/mankameshwar-motors). The `main` branch is connected to the Vercel project `mankameshwar-motors`, so every push to `main` starts a production deployment.
- Live site: [mankameshwar-motors.vercel.app](https://mankameshwar-motors.vercel.app/). Vercel runs `npm run build` and serves `dist`.
- The canonical link, `og:url`, `og:image` and JSON-LD `url` in `index.html` point at this domain. If a custom domain is added later, update those four values.

## Before going live

- The map is a standard Google Maps embed and needs network access in the browser to render.
