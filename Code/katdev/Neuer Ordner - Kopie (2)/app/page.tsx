import Header from './header'
import Hero from './hero'
import About from './about'
import Services from './services'
import Vita from './vita'
import Footer from './footer'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Vita />
      </main>
      <Footer />
    </>
  )
}