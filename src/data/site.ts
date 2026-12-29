import { Building2, LayoutGrid, MapPin, MessageCircleHeart, Newspaper } from 'lucide-react'

/**
 * HOSPITAL DETAILS. Replace every value below with verified information.
 *
 * Everything here is a placeholder until `verified` is set to true. While it is
 * false, the site shows small "sample" labels beside doctors, patient stories and
 * contact details so nobody mistakes them for real ones.
 */
export const site = {
  verified: false,

  name: 'Positive Health',
  tagline: 'Multispeciality Hospital',

  phone: '+1 555 010 0140',
  emergencyPhone: '+1 555 010 0199',
  email: 'care@positivehealth.example',
  address: ['24 Wellness Avenue', 'Sample City 000000'],

  /** Digits only, with country code. Empty opens WhatsApp and lets the visitor pick a chat. */
  whatsapp: '',

  hours: [
    { label: 'Outpatient clinics', value: 'Mon to Sat, 8 AM to 8 PM' },
    { label: 'Diagnostics and pharmacy', value: 'Every day, 7 AM to 10 PM' },
    { label: 'Emergency care', value: 'Open 24 hours, every day' },
  ],

  /** Google Maps > Share > Embed a map > copy the address inside src="...". Empty shows the placeholder. */
  mapEmbedUrl: '',

  /** Point these at the hospital's own pages. */
  social: {
    facebook: 'https://www.facebook.com/',
    instagram: 'https://www.instagram.com/',
    linkedin: 'https://www.linkedin.com/',
    youtube: 'https://www.youtube.com/',
  },
} as const

export const tel = (n: string) => `tel:${n.replace(/[^+\d]/g, '')}`
export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([site.name, ...site.address].join(', '))}`

/** Hospital figures supplied for the site. */
export const stats = [
  { value: 250, suffix: '+', label: 'Hospital beds', note: 'Across wards, private rooms and intensive care' },
  { value: 50, suffix: '+', label: 'Expert doctors', note: 'Consultants in ten specialities' },
  { value: 25, suffix: 'K+', label: 'Happy patients', note: 'Cared for by our teams' },
  { value: 24, suffix: '/7', label: 'Emergency support', note: 'Doctors on site day and night' },
]

/** The menu bar. `to` is a section of the home page, reachable from any page. */
export const menu = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Doctors', to: '/doctors' },
]

/** Listed under "More" in the menu bar. */
export const moreMenu = [
  { label: 'Departments', to: '/departments', note: 'Ten specialities in one hospital', icon: LayoutGrid },
  { label: 'Facilities', to: '/facilities', note: 'ICU, theatres, lab and pharmacy', icon: Building2 },
  { label: 'Patient Stories', to: '/stories', note: 'Recovery, in patients’ words', icon: MessageCircleHeart },
  { label: 'Health Blog', to: '/blog', note: 'Practical advice for every day', icon: Newspaper },
  { label: 'Contact Us', to: '/contact', note: 'Directions, phone and enquiries', icon: MapPin },
]
