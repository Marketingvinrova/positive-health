import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

/** Home page sections that have their own address, in page order. */
export const SECTIONS = ['about', 'services', 'departments', 'doctors', 'facilities', 'appointment', 'stories', 'blog', 'contact']

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** True while the page is travelling to a menu target, as opposed to the visitor scrolling. */
let travelling = false
let settle: () => void = () => {}
export const isTravelling = () => travelling

export function scrollToSection(id: string | undefined, instant: boolean) {
  settle()
  const target = id ? document.getElementById(id) : null
  if (id && !target) return
  travelling = true
  const done = () => {
    travelling = false
    clearTimeout(timer)
    window.removeEventListener('scrollend', done)
    window.dispatchEvent(new Event('ph:arrived'))
  }
  settle = done
  const timer = setTimeout(done, instant ? 120 : 2200)
  window.addEventListener('scrollend', done, { once: true })
  const behavior = instant || reduced() ? 'instant' : 'smooth'
  if (target) target.scrollIntoView({ behavior, block: 'start' })
  else window.scrollTo({ top: 0, behavior })
}

/** Remembers how far down each history entry was, so Back returns to the same spot. */
const offsets = new Map<string, number>()
export const savedOffset = (key: string) => offsets.get(key)
export function useSaveOffset() {
  const { key, pathname } = useLocation()
  useEffect(() => {
    const id = key + pathname
    const save = () => offsets.set(id, window.scrollY)
    window.addEventListener('scroll', save, { passive: true })
    return () => window.removeEventListener('scroll', save)
  }, [key, pathname])
}

/** Which menu item to highlight. */
export function useActiveMenu() {
  const { pathname } = useLocation()
  const [active, setActive] = useState('/')
  useEffect(() => {
    const read = () => {
      if (!document.getElementById('home')) return setActive('/' + pathname.split('/')[1])
      const line = window.innerHeight * 0.4
      let now = '/'
      for (const id of SECTIONS) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) now = '/' + id
      }
      setActive(now)
    }
    read()
    window.addEventListener('scroll', read, { passive: true })
    return () => window.removeEventListener('scroll', read)
  }, [pathname])
  return active
}

export function useScrolledPast(px: number) {
  const [past, setPast] = useState(false)
  useEffect(() => {
    const read = () => setPast(window.scrollY > px)
    read()
    window.addEventListener('scroll', read, { passive: true })
    return () => window.removeEventListener('scroll', read)
  }, [px])
  return past
}
