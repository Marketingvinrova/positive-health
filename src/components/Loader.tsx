import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { site } from '../data/site'

let heroLoaded: () => void
const heroReady = new Promise<void>((resolve) => (heroLoaded = resolve))
/** The hero calls this once its photo has arrived. */
export const markHeroReady = () => heroLoaded()

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))

/** Opening screen. Covers the hero photo while it loads, but never for long. */
export function Loader() {
  const [show, setShow] = useState(true)
  useEffect(() => {
    let live = true
    const photo = document.getElementById('home') ? Promise.race([heroReady, wait(2600)]) : Promise.resolve()
    Promise.all([wait(900), photo]).then(() => live && setShow(false))
    return () => {
      live = false
    }
  }, [])
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          role="status"
          aria-label={`Loading ${site.name}`}
          className="fixed inset-0 z-[100] grid place-items-center bg-navy text-white"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
        >
          <div className="grid justify-items-center gap-5">
            <svg viewBox="0 0 220 60" className="w-56" fill="none" aria-hidden="true">
              <path d="M0 32h70l10-20 16 40 14-32 8 12h102" stroke="rgb(255 255 255 / 0.16)" strokeWidth="2.5" strokeLinejoin="round" />
              <motion.path
                d="M0 32h70l10-20 16 40 14-32 8 12h102"
                stroke="var(--color-tint)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, ease: 'easeInOut' }}
              />
            </svg>
            <p className="font-display text-2xl font-bold">{site.name}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
