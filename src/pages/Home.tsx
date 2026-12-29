import { useEffect, useRef } from 'react'
import { useLocation, useNavigationType, useParams } from 'react-router-dom'
import { usePopups } from '../components/Popups'
import { isDialogOpen, useTitle } from '../lib/hooks'
import { useLook } from '../lib/look'
import { isTravelling, savedOffset, scrollToSection, SECTIONS } from '../lib/scroll'
import { About } from '../sections/About'
import { Appointment } from '../sections/Appointment'
import { Blog } from '../sections/Blog'
import { Contact } from '../sections/Contact'
import { Departments } from '../sections/Departments'
import { Doctors } from '../sections/Doctors'
import { Facilities } from '../sections/Facilities'
import { Hero } from '../sections/Hero'
import { Highlights } from '../sections/Highlights'
import { Services } from '../sections/Services'
import { Stats } from '../sections/Stats'
import { Stories } from '../sections/Stories'
import { NotFound } from './Info'

/**
 * Suggests a demo once the visitor has read three major sections and moves into
 * a fourth. Sections flown past on a menu jump don't count, and it never interrupts
 * someone who is typing or trying out the appearance settings.
 */
function useDemoSuggestion() {
  const { suggestDemo } = usePopups()
  const { design } = useLook()
  const seen = useRef(new Set<string>()).current
  // A design switch draws new sections, so they are observed again.
  useEffect(() => {
    let current = ''
    const visit = (id: string) => {
      if (!id) return
      seen.add(id)
      const busy = document.activeElement?.matches('input, textarea, [role=combobox]') || document.querySelector('[data-customizer]')
      if (seen.size > 3 && !busy && !isDialogOpen()) suggestDemo()
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            current = e.target.id
            if (!isTravelling()) visit(current)
          } else if (current === e.target.id) current = ''
        }
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    document.querySelectorAll('[data-major]').forEach((el) => io.observe(el))
    const arrived = () => visit(current)
    window.addEventListener('ph:arrived', arrived)
    return () => {
      io.disconnect()
      window.removeEventListener('ph:arrived', arrived)
    }
  }, [suggestDemo, design, seen])
}

export function HomePage() {
  const { section } = useParams()
  return section && !SECTIONS.includes(section) ? <NotFound /> : <HomeSections section={section} />
}

function HomeSections({ section }: { section?: string }) {
  const { key, pathname } = useLocation()
  const how = useNavigationType()
  const landed = useRef(false)
  useTitle()
  useDemoSuggestion()

  // The address decides the section: /doctors is the home page, scrolled to Doctors.
  useEffect(() => {
    const first = !landed.current
    landed.current = true
    const saved = how === 'POP' ? savedOffset(key + pathname) : undefined
    if (saved !== undefined) window.scrollTo({ top: saved, behavior: 'instant' })
    else scrollToSection(section, first)
  }, [key, pathname, section, how])

  return (
    <>
      <Hero />
      <Highlights />
      <About />
      <Services />
      <Departments />
      <Stats />
      <Doctors />
      <Facilities />
      <Appointment />
      <Stories />
      <Blog />
      <Contact />
    </>
  )
}
