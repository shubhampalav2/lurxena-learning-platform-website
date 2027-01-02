import { BrowserRouter as Router, useLocation } from 'react-router-dom'
import { useLayoutEffect } from 'react'
import './App.css'
import RouteConfiguration from './Routing/RouteConfiguration'
import Header from './Components/Header'
import Footer from './Components/Footer'
import ErrorBoundary from './Components/ErrorBoundary/ErrorBoundary'
import { ToastContainer } from 'react-toastify'

function AppFrame() {
  const { pathname, search } = useLocation()

  useLayoutEffect(() => {
    // Reset before the browser paints the newly rendered route.
    window.scrollTo(0, 0)
  }, [pathname, search])

  return (
    <div className="app-shell">
      <Header />
      <RouteConfiguration />
      <Footer />
    </div>
  )
}

function App() {
  return <Router><ErrorBoundary><AppFrame /><ToastContainer /></ErrorBoundary></Router>
}

export default App
