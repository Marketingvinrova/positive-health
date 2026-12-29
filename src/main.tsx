import { MotionConfig } from 'framer-motion'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, HashRouter } from 'react-router-dom'
import App from './App'
import './index.css'
import { startLook } from './lib/look'

/**
 * HashRouter lets every page load on any static host, or straight from disk, with
 * no server rules. Build with VITE_CLEAN_URLS=true for search-friendly addresses.
 */
const Router = import.meta.env.VITE_CLEAN_URLS === 'true' ? BrowserRouter : HashRouter

// The router and Home decide where a page opens, so the browser must not guess.
history.scrollRestoration = 'manual'

startLook()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <Router>
        <App />
      </Router>
    </MotionConfig>
  </StrictMode>,
)
