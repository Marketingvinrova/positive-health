import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { Route, Routes, useLocation, useNavigationType } from 'react-router-dom'
import { Floating } from './components/Floating'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Loader } from './components/Loader'
import { PopupProvider } from './components/Popups'
import { useElite } from './lib/look'
import { savedOffset, SECTIONS, useSaveOffset } from './lib/scroll'
import { ArticlePage, DepartmentPage, DoctorPage } from './pages/Details'
import { HomePage } from './pages/Home'
import { NotFound, PrivacyPage, StoryPage, TermsPage } from './pages/Info'

/** Inner pages open at the top, or where you left them when going Back. */
function usePageScroll() {
  const { key, pathname } = useLocation()
  const how = useNavigationType()
  const main = useRef<HTMLElement>(null)
  const first = useRef(true)
  useSaveOffset()
  useEffect(() => {
    const landing = first.current
    first.current = false
    const id = pathname.slice(1)
    if (!id || SECTIONS.includes(id)) return // The home page looks after itself.
    window.scrollTo({ top: (how === 'POP' && savedOffset(key + pathname)) || 0, behavior: 'instant' })
    if (!landing) main.current?.focus({ preventScroll: true })
  }, [key, pathname, how])
  return main
}

export default function App() {
  const main = usePageScroll()
  const elite = useElite()
  const { pathname } = useLocation()
  // Home and its sections are one page; every other address fades in as a new one.
  const top = pathname.slice(1)
  const page = !top || SECTIONS.includes(top) ? 'home' : pathname
  return (
    <PopupProvider>
      <a
        href="#main"
        onClick={(e) => {
          e.preventDefault()
          main.current?.focus()
        }}
        className="fixed top-3 left-3 z-[90] -translate-y-24 rounded-xl bg-white px-5 py-3 font-bold text-navy shadow-lift focus:translate-y-0"
      >
        Skip to content
      </a>
      <Header />
      {elite && <div aria-hidden="true" className="aura" />}
      <main ref={main} id="main" tabIndex={-1} className="focus:outline-none">
        <motion.div key={page} data-flow initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }}>
          <Routes>
            <Route path="/about/our-story" element={<StoryPage />} />
            <Route path="/departments/:slug" element={<DepartmentPage />} />
            <Route path="/doctors/:slug" element={<DoctorPage />} />
            <Route path="/blog/:slug" element={<ArticlePage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/:section?" element={<HomePage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </motion.div>
      </main>
      <Footer />
      <Floating />
      <Loader />
    </PopupProvider>
  )
}
