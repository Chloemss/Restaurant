import { useState, useCallback, useEffect } from 'react'
import Loader       from './components/Loader'
import Navbar       from './components/Navbar'
import Hero         from './components/Hero'
import About        from './components/About'
import Place        from './components/Place'
import PageLinks    from './components/PageLinks'
import Menu            from './components/Menu'
import Cocktails       from './components/Cocktails'
import MenuVideo       from './components/MenuVideo'
import Ambiance     from './components/Ambiance'
import Teambuilding from './components/Teambuilding'
import Venue        from './components/Venue'
import Events       from './components/Events'
import Faq          from './components/Faq'
import Visit        from './components/Visit'
import Reservation  from './components/Reservation'
import Footer       from './components/Footer'
import './App.css'

export default function App() {
  const [loaded, setLoaded]         = useState(false)
  const [panelOpen, setPanelOpen]   = useState(false)

  useEffect(() => {
    document.body.classList.add('is-loading')
  }, [])

  const handleLoaderDone = useCallback(() => {
    document.body.classList.remove('is-loading')
    setLoaded(true)
  }, [])

  const openPanel = useCallback(() => {
    setPanelOpen(true)
    document.body.style.overflow = 'hidden'
  }, [])

  const closePanel = useCallback(() => {
    setPanelOpen(false)
    document.body.style.overflow = ''
  }, [])

  return (
    <>
      {!loaded && <Loader onDone={handleLoaderDone} />}

      <div className={`site${loaded ? ' site--visible' : ''}`}>
        <Navbar onReserve={openPanel} />
        <main>
          <Hero />
          <About />
          <MenuVideo />
          {/* <Venue /> */}
          <PageLinks />
          <Events />
          {/* <Menu /> */}
          {/* <Cocktails /> */}
          {/* <Ambiance /> */}
          {/* <Teambuilding /> */}
          <Reservation
            panelOpen={panelOpen}
            onOpenPanel={openPanel}
            onClosePanel={closePanel}
          />
          <Place />
          <Faq />
          <Visit />
        </main>
        <Footer />
      </div>
    </>
  )
}
