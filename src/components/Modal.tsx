import { AnimatePresence, motion, PresenceContext } from 'framer-motion'
import { X } from 'lucide-react'
import { useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useDialog } from '../lib/hooks'
import { cx } from './ui'

interface ModalProps {
  open: boolean
  onClose: () => void
  label: string
  /** While true the dialog cannot be dismissed, so a request is never cut off. */
  busy?: boolean
  className?: string
  children: ReactNode
}

export function Modal({ open, ...rest }: ModalProps) {
  return createPortal(<AnimatePresence>{open && <Panel {...rest} />}</AnimatePresence>, document.body)
}

function Panel({ onClose, label, busy, className, children }: Omit<ModalProps, 'open'>) {
  const ref = useRef<HTMLDivElement>(null)
  const close = () => !busy && onClose()
  useDialog(ref, close)
  return (
    <motion.div
      className="fixed inset-0 z-[80] grid place-items-center overflow-y-auto overscroll-contain bg-navy-deep/65 p-4 backdrop-blur-sm sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.22 } }}
      transition={{ duration: 0.3 }}
      onPointerDown={(e) => e.target === e.currentTarget && close()}
    >
      <motion.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        className={cx('relative w-full rounded-[1.75rem] border border-(--glass-line) bg-surface/94 text-ink elite:rounded-[2.25rem] elite:bg-surface/86 shadow-[0_40px_120px_-30px_rgb(5_31_45/0.75)] backdrop-blur-2xl focus:outline-none', className)}
        initial={{ opacity: 0, scale: 0.92, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12, transition: { duration: 0.2 } }}
        transition={{ type: 'spring', stiffness: 260, damping: 26 }}
      >
        <button
          type="button"
          onClick={close}
          disabled={busy}
          aria-label="Close"
          className="absolute top-4 right-4 z-10 grid size-11 place-items-center rounded-full bg-mist/90 text-ink transition-colors hover:bg-contrast hover:text-on-contrast disabled:opacity-40"
        >
          <X aria-hidden="true" className="size-5" />
        </button>
        {/* Inner animations must not delay the closing one. */}
        <PresenceContext.Provider value={null}>{children}</PresenceContext.Provider>
      </motion.div>
    </motion.div>
  )
}
