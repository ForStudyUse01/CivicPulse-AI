import { Component, lazy, Suspense, useEffect, useRef, type ReactNode } from 'react'
import { Nav } from './components/Nav'
import { scrollToTarget, startSmoothScroll } from './lib/scroll'
import Landing from './pages/Landing'
import { useRoute, type Page } from './router'

// Every page except home is downloaded only when it is opened.
const Report = lazy(() => import('./pages/Report'))
const Dashboard = lazy(() => import('./pages/Dashboard'))
const MapPage = lazy(() => import('./pages/MapPage'))
const Admin = lazy(() => import('./pages/Admin'))
const About = lazy(() => import('./pages/About'))
const IssuePage = lazy(() => import('./pages/IssuePage'))
const NotFound = lazy(() => import('./pages/NotFound'))

const TITLES: Record<Page, string> = {
  home: 'CivicPulse AI | Exploring smarter, more connected cities',
  report: 'Report an issue | CivicPulse AI',
  dashboard: 'City dashboard | CivicPulse AI',
  map: 'Explore the city map | CivicPulse AI',
  admin: 'Admin portal | CivicPulse AI',
  about: 'About | CivicPulse AI',
  issue: 'Issue details | CivicPulse AI',
  missing: 'Page not found | CivicPulse AI',
}

class LoadBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div className="page-state" role="alert">
        <h1>This page did not load.</h1>
        <p>Check your connection, then try again.</p>
        <button type="button" className="button button-solid" onClick={() => location.reload()}>Try again</button>
      </div>
    )
  }
}

export default function App() {
  const { page, id, anchor } = useRoute()
  const main = useRef<HTMLElement>(null)
  const firstPage = useRef(true)

  useEffect(() => startSmoothScroll(), [])

  useEffect(() => {
    document.title = TITLES[page]
    // on first load the browser already placed the page, including any #section
    if (firstPage.current) {
      firstPage.current = false
      return
    }
    const section = anchor && document.getElementById(anchor)
    scrollToTarget(section || 0, true)
    main.current?.focus({ preventScroll: true })
    // anchor changes within a page are scrolled by the link handler
  }, [page, id]) // eslint-disable-line react-hooks/exhaustive-deps

  const view = {
    home: <Landing />,
    report: <Report />,
    dashboard: <Dashboard />,
    map: <MapPage id={id} />,
    admin: <Admin />,
    about: <About />,
    issue: <IssuePage id={id} />,
    missing: <NotFound />,
  }[page]

  return (
    <>
      <a
        className="skip"
        href="#content"
        onClick={(e) => {
          e.preventDefault() // changing the hash would change the page
          main.current?.focus()
        }}
      >
        Skip to content
      </a>
      <Nav page={page} />
      <main id="content" ref={main} tabIndex={-1}>
        <LoadBoundary key={page}>
          <Suspense fallback={<div className="page-state" role="status"><span className="loading-line" />Loading</div>}>
            {view}
          </Suspense>
        </LoadBoundary>
      </main>
    </>
  )
}
