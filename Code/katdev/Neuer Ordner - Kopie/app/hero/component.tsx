export default function Hero() {
  return (
    <section id="home" className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Muster Kanzlei
        </h1>
        <p className="text-xl md:text-2xl mb-8 opacity-90">
          Rechtsberatung mit Persönlichkeit und Kompetenz
        </p>
        <Link href="#kanzlei" className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
          Erfahren Sie mehr
        </Link>
      </div>
    </section>
  )
}