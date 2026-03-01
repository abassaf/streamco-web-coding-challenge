import {
  createRouter,
  createRootRoute,
  createRoute,
  Link,
  Outlet,
} from '@tanstack/react-router'
import { HomePage } from './pages/HomePage'
import { SeriesPage } from './pages/SeriesPage'
import { MoviesPage } from './pages/MoviesPage'
import './components/Header.css'
import './components/Footer.css'

// -- Header (just logo + action buttons for now) --
function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="header-logo">
          DEMO Streaming
        </Link>
        <div className="header-actions">
          <span className="header-login">Log in</span>
          <button className="header-trial">START YOUR FREE TRIAL</button>
        </div>
      </div>
    </header>
  )
}

// -- Footer --
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-links">
          <a href="#">Home</a> | <a href="#">Terms &amp; Conditions</a> |{' '}
          <a href="#">Privacy Policy</a> | <a href="#">Collection Statement</a> |{' '}
          <a href="#">Help</a> | <a href="#">Manage Account</a>
        </div>
        <p className="footer-copyright">
          Copyright &copy; {new Date().getFullYear()} DEMO Streaming. All Rights Reserved.
        </p>
      </div>
    </footer>
  )
}

// -- Layout --
function Layout() {
  return (
    <div className="app-layout">
      <Header />
      <main id="main-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

const rootRoute = createRootRoute({ component: Layout })

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
})

const seriesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/series',
  component: SeriesPage,
})

const moviesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/movies',
  component: MoviesPage,
})

const routeTree = rootRoute.addChildren([homeRoute, seriesRoute, moviesRoute])

export const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
