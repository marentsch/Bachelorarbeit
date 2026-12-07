import Navigation from './navigation'
import Footer from './footer'
import Home from './home'
import About from './about'
import Services from './services'
import Vita from './vita'

export default function HomePage() {
  return (
    <>
      <Navigation />
      <main>
        <Home />
        <About />
        <Services />
        <Vita />
      </main>
      <Footer />
    </>
  )
}