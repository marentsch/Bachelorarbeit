export default function ServicesSection() {
  const services = [
    'Zivilrechtliche Beratung und Vertretung',
    'Familienrecht: Scheidung, Unterhalt, Sorgerecht',
    'Vertragsrecht und Vertragsprüfung',
    'Erbrecht: Testament, Erbvertrag, Nachlassregelung',
    'Miet- und Wohnungseigentumsrecht',
    'Verbraucherrecht und Schadensersatzansprüche'
  ]

  return (
    <section id="beratung" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
          Beratungsschwerpunkte
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h3 className="text-xl font-semibold text-blue-600 mb-2">
                {service}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}