import '@fontsource-variable/cormorant-garamond/wght.css'
import '@fontsource-variable/cormorant-garamond/wght-italic.css'
import '@fontsource-variable/inter/wght.css'
import './index.css'
import { Nav } from './components/Nav'
import { Footer } from './components/Footer'
import { StickyCTA } from './components/StickyCTA'
import { useReveal } from './lib/useReveal'
import { Hero } from './pages/home/Hero'
import { Celebration } from './pages/home/Celebration'
import { FestivalsTeaser } from './pages/home/FestivalsTeaser'
import { Details } from './pages/home/Details'
import { Register } from './pages/home/Register'
import { Vhpa } from './pages/home/Vhpa'
import { Contact } from './pages/home/Contact'
import { FestivalsPage } from './pages/festivals/Festivals'

export type PageName = 'home' | 'festivals'

export function App({ page }: { page: PageName }) {
  useReveal()
  return (
    <>
      <Nav page={page} />
      <main id="main">
        {page === 'home' ? (
          <>
            <Hero />
            <Celebration />
            <FestivalsTeaser />
            <Details />
            <Register />
            <Vhpa />
            <Contact />
          </>
        ) : (
          <FestivalsPage />
        )}
      </main>
      <Footer />
      <StickyCTA />
    </>
  )
}
