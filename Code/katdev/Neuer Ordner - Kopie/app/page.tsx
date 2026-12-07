export default function Home() {
  return (
    <>
      <section className="pt-16"> {/* Offset for fixed header */}
        <div id="home" />
      </section>
      <Hero />
      <About />
      <Services />
      <Vita />
    </>
  )
}