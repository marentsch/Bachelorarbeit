export default function Services() {
  const services = [
    'Zivilrecht und Vertragsrecht',
    'Familienrecht und Scheidungsrecht',
    'Strafrecht und Verfahrensberatung',
    'Arbeitsrecht und Kündigungsschutz',
    'Verwaltungsrecht und Behördenangelegenheiten',
    ' Immobilienrecht und Mietrecht'
  ]

  return (
    <section id="beratung" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">
          Unsere Beratungsschwerpunkte
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h3 className="text-lg font-semibold text-blue-600">{service}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}