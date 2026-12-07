export default function Hero() {
  return (
    <section id="home" className="bg-gradient-to-r from-blue-600 to-blue-800 text-white h-screen flex items-center justify-center">
      <div className="max-w-3xl text-center px-6">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
          Muster Kanzlei
        </h1>
        <p className="text-xl md:text-2xl mb-8 opacity-90">
          Kompetente rechtliche Beratung mit Persönlichkeit und Vertrauen
        </p>
        <a href="#kanzlei" className="btn">Mehr über uns entdecken</a>
      </div>
    </section>
  )
}