import { useEffect, useLayoutEffect, useRef, type RefObject } from 'react'
import { site } from '../data/site'

const FOCUSABLE =
  'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])'

/** Freezes page scroll without letting the layout jump when the scrollbar goes. */
let locks = 0
export function useScrollLock() {
  useLayoutEffect(() => {
    const root = document.documentElement
    if (locks++ === 0) {
      const gap = window.innerWidth - root.clientWidth
      root.style.overflow = 'hidden'
      if (gap > 0) root.style.paddingRight = `${gap}px`
    }
    return () => {
      if (--locks > 0) return
      root.style.overflow = ''
      root.style.paddingRight = ''
    }
  }, [])
}

/** Open dialogs, newest last. Only the newest one handles the keyboard. */
const dialogs: symbol[] = []
export const isDialogOpen = () => dialogs.length > 0

/** Dialog behaviour: focus moves in, stays in, and returns; Escape closes. */
export function useDialog(ref: RefObject<HTMLElement | null>, onClose: () => void) {
  const close = useRef(onClose)
  close.current = onClose
  useScrollLock()
  useEffect(() => {
    const me = Symbol()
    dialogs.push(me)
    const before = document.activeElement as HTMLElement | null
    ref.current?.focus({ preventScroll: true })
    const onKey = (e: KeyboardEvent) => {
      if (dialogs[dialogs.length - 1] !== me) return
      if (e.key === 'Escape') {
        e.stopImmediatePropagation()
        close.current()
      }
      if (e.key !== 'Tab' || !ref.current) return
      const items = [...ref.current.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((el) => el.offsetParent !== null)
      if (!items.length) return
      const first = items[0]
      const last = items[items.length - 1]
      const at = document.activeElement
      if (!ref.current.contains(at)) {
        e.preventDefault()
        first.focus()
      } else if (e.shiftKey && (at === first || at === ref.current)) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && at === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      dialogs.splice(dialogs.indexOf(me), 1)
      document.removeEventListener('keydown', onKey)
      before?.focus?.({ preventScroll: true })
    }
  }, [ref])
}

/** Closes popovers on an outside press or Escape. */
export function useDismiss(ref: RefObject<HTMLElement | null>, active: boolean, onDismiss: () => void) {
  const dismiss = useRef(onDismiss)
  dismiss.current = onDismiss
  useEffect(() => {
    if (!active) return
    const down = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) dismiss.current()
    }
    const key = (e: KeyboardEvent) => e.key === 'Escape' && dismiss.current()
    document.addEventListener('pointerdown', down)
    document.addEventListener('keydown', key)
    return () => {
      document.removeEventListener('pointerdown', down)
      document.removeEventListener('keydown', key)
    }
  }, [active, ref])
}

export function useTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${site.name}` : `${site.name} | ${site.tagline}`
  }, [title])
}
