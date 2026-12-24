export const SITE = {
  name: 'Mankameshwar Motors',
  tagline: 'Ride with Trust',
  phoneDisplay: '87870 54576',
  phoneHref: 'tel:+918787054576',
  altPhoneDisplay: '70807 86635',
  altPhoneHref: 'tel:+917080786635',
  whatsappHref: `https://wa.me/918787054576?text=${encodeURIComponent(
    'Hi Mankameshwar Motors! I want to book a test ride. Please share the available bikes and down payment options.',
  )}`,
  instagramHandle: '@mankameshwarmotors',
  instagramUrl: 'https://www.instagram.com/mankameshwarmotors/',
  addressLine: 'Kydganj ADC Chauraha, near Gangotri Hospital, Prayagraj, Uttar Pradesh 211003',
  hours: '11:00 am - 7:00 pm',
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3603.1218969329284!2d81.85827347576796!3d25.434187922060158!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39853560e96cd159%3A0x93af6ab9acad33bb!2sMankameshwar%20Motors!5e0!3m2!1sen!2sin!4v1773221300723!5m2!1sen!2sin',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Mankameshwar+Motors,+Kydganj+ADC+Chauraha,+Prayagraj,+Uttar+Pradesh+211003',
} as const

export const NAV_LINKS = [
  { label: 'Why us', href: '#why' },
  { label: 'The feed', href: '#feed' },
  { label: 'How it works', href: '#process' },
  { label: 'Visit', href: '#visit' },
] as const

export type FeedPost = {
  id: string
  title: string
  blurb: string
  image: string
  width: number
  height: number
  alt: string
  url: string
}

// Posts, captions and profile numbers were collected from @mankameshwarmotors on 24 Dec 2026.
export const FEED_POSTS: FeedPost[] = [
  {
    id: 'DhMzBuozzEu',
    title: 'Royal Enfield Classic 350',
    blurb: 'Only 2 months old, 450 km, first owner. Down payment from ₹50,000.',
    image: '/images/hero-classic.webp',
    width: 912,
    height: 1200,
    alt: 'Mankameshwar Motors Instagram poster for a two-month-old Royal Enfield Classic 350 with 450 km on the clock.',
    url: 'https://www.instagram.com/p/DhMzBuozzEu/',
  },
  {
    id: 'DhHTmJvTXy4',
    title: 'Hero Splendor',
    blurb: '2022 model, sealed engine, first owner. Down payment from ₹15,000.',
    image: '/images/feed-splendor.webp',
    width: 1200,
    height: 1312,
    alt: 'Mankameshwar Motors Instagram poster for a 2022 Hero Splendor with easy finance and a ₹15,000 down payment.',
    url: 'https://www.instagram.com/p/DhHTmJvTXy4/',
  },
  {
    id: 'DgZIE2xzLcI',
    title: 'TVS Apache RTR 160',
    blurb: '2020 model, first owner, helmet and bike cover free. Down payment from ₹15,000.',
    image: '/images/feed-apache.webp',
    width: 1024,
    height: 1360,
    alt: 'Mankameshwar Motors Instagram poster for a 2020 TVS Apache RTR 160 with a ₹15,000 to ₹20,000 down payment.',
    url: 'https://www.instagram.com/p/DgZIE2xzLcI/',
  },
  {
    id: 'Dg-fnKRTEZs',
    title: 'Bajaj Pulsar N125',
    blurb: '2025 model, first owner, 6,000 km. Priced at ₹84,500 with finance available.',
    image: '/images/feed-pulsar.webp',
    width: 720,
    height: 1280,
    alt: 'Mankameshwar Motors Instagram post for a 2025 Bajaj Pulsar N125 priced at ₹84,500.',
    url: 'https://www.instagram.com/p/Dg-fnKRTEZs/',
  },
  {
    id: 'DgQRF8ozW2n',
    title: 'Ola Roadster X+',
    blurb: 'Electric ride with insurance transfer free, one helmet and one bike cover included.',
    image: '/images/feed-ola.webp',
    width: 720,
    height: 1280,
    alt: 'Mankameshwar Motors Instagram post for an Ola Roadster X+ electric motorcycle with insurance transfer free.',
    url: 'https://www.instagram.com/p/DgQRF8ozW2n/',
  },
  {
    id: 'DgwUKwkz47M',
    title: 'Delivery day at Kydganj',
    blurb: 'Another key handed over at our ADC Chauraha showroom. Ride with Trust.',
    image: '/images/feed-delivery.webp',
    width: 720,
    height: 950,
    alt: 'A bike handover in front of the Mankameshwar Motors showroom in Kydganj, Prayagraj.',
    url: 'https://www.instagram.com/p/DgwUKwkz47M/',
  },
]

export const INSTAGRAM_PROFILE = {
  displayName: 'Mankameshwar Motors',
  handle: '@mankameshwarmotors',
  followers: '8,333',
  posts: '784',
  following: '384',
  bioHindi: 'ADC चौराहा, किडगंज, प्रयाग्राज',
  image: '/images/profile.webp',
} as const

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Find your fit',
    text: "Tell us your budget on WhatsApp or drop by the showroom. We'll shortlist bikes that actually fit.",
  },
  {
    number: '02',
    title: 'Inspect & test ride',
    text: 'See the bike in person, ask us anything and take a test ride before you decide.',
  },
  {
    number: '03',
    title: 'Papers & payment',
    text: 'RTO transfer, insurance, HSRP, PUC and finance options are sorted by our team.',
  },
  {
    number: '04',
    title: 'Key handover',
    text: "Sign, smile and ride out. We're around for advice even after the sale.",
  },
] as const

export const CHECKS = ['Engine & clutch', 'Brakes & tyres', 'Electricals', 'Documents', 'Insurance'] as const

export const MARQUEE_ITEMS = [
  'Easy finance available',
  'Insurance transfer free',
  'Sealed engine',
  'First owner',
  'Less running',
  'Honest Prayagraj prices',
] as const
