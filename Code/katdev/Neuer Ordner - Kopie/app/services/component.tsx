export default function Services() {
  const services = [
    'Zivilrecht und Vertragsrecht',
    'Familienrecht und Scheidungsrecht',
    'Erbrecht und Testamentgestaltung',
    'Arbeitsrecht für Arbeitnehmer und Arbeitgeber',
    'Verbraucherrecht und Mietrecht'
  ]

  return (
    <section id="beratung" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
          Unsere Beratungsschwerpunkte
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition"
            >
              <h3 className="text-lg font-semibold text-blue-600">{service}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}