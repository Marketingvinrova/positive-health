import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp, ChevronRight, X } from 'lucide-react'
import { useRef, useState } from 'react'
import { site } from '../data/site'
import { useDismiss } from '../lib/hooks'
import { useScrolledPast } from '../lib/scroll'

const topics = ['I would like to book an appointment.', 'I have a question about a department.', 'I need help with a report or bill.']
const chatLink = (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hello ${site.name}. ${text}`)}`

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.100l-.8 1c-.1.200-.3.200-.5.100a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.300-.4.700-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.300 3 3 0 0 0-.9 2.2c0 1.3.9 2.5 1.1 2.7.1.200 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.500-.1 1.5-.6 1.7-1.2s.2-1.1.2-1.2z" />
    </svg>
  )
}

/** WhatsApp chat and back-to-top, stacked in the bottom right corner. */
export function Floating() {
  const [open, setOpen] = useState(false)
  const deep = useScrolledPast(1000)
  const ref = useRef<HTMLDivElement>(null)
  useDismiss(ref, open, () => setOpen(false))

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      <AnimatePresence>
        {deep && (
          <motion.button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })}
            aria-label="Back to top"
            className="grid size-12 place-items-center rounded-full border border-line bg-surface text-ink shadow-soft transition-colors hover:bg-contrast hover:text-on-contrast"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
          >
            <ArrowUp aria-hidden="true" className="size-5" />
          </motion.button>
        )}
      </AnimatePresence>
      <div ref={ref} className="relative">
        <AnimatePresence>
          {open && (
            <motion.div
              className="absolute right-0 bottom-full mb-3 w-[min(21rem,calc(100vw-2rem))] overflow-hidden rounded-3xl bg-surface text-ink shadow-lift"
              initial={{ opacity: 0, scale: 0.94, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 6 }}
              transition={{ duration: 0.22 }}
              style={{ transformOrigin: '100% 100%' }}
            >
              <div className="bg-petrol p-5 text-white">
                <p className="font-display text-lg font-bold">Chat with our team</p>
                <p className="mt-1 text-[0.9375rem] text-white/85">Pick a topic to open WhatsApp. For an emergency, please call instead.</p>
              </div>
              <ul className="p-2">
                {topics.map((t) => (
                  <li key={t}>
                    <a
                      href={chatLink(t)}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => setOpen(false)}
                      className="flex min-h-12 items-center justify-between gap-3 rounded-2xl px-3 py-2.5 text-[0.9375rem] font-medium hover:bg-mist"
                    >
                      {t}
                      <ChevronRight aria-hidden="true" className="size-4 shrink-0 text-link" />
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? 'Close WhatsApp options' : 'Chat on WhatsApp'}
          className="flex h-14 min-w-14 items-center justify-center gap-2.5 rounded-full bg-strong px-4 font-bold text-white shadow-lift transition-colors hover:bg-strong-hover sm:px-5"
        >
          {open ? <X aria-hidden="true" className="size-6" /> : <WhatsAppIcon className="size-6" />}
          <span className="max-sm:hidden">WhatsApp</span>
        </button>
      </div>
    </div>
  )
}
