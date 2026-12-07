export default function HomeSection() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 py-20">
      <div className="text-center max-w-4xl">
        <h1 className="text-5xl md:text-6xl font-bold text-blue-900 mb-6">
          Muster Kanzlei
        </h1>
        <p className="text-xl md:text-2xl text-blue-700 mb-8 leading-relaxed">
          Rechtsberatung mit Persönlichkeit und Kompetenz
        </p>
        <p className="text-lg text-blue-600">
          Vertrauen Sie auf langjährige Erfahrung und individuelle Lösungen.
        </p>
      </div>
    </section>
  )
}