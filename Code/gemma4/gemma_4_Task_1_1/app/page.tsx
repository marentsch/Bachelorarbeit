export default function Home() {
  return (
    <div>
      {/* Home Section */}
      <section id="home" className="h-screen flex items-center justify-center bg-gradient-to-r from-blue-900 to-blue-700 text-white px-4">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Muster Kanzlei</h1>
          <p className="text-xl md:text-2xl font-light">Exzellente Beratung. Individuelle Lösungen. Höchste Diskretion.</p>
        </div>
      </section>

      {/* Kanzlei Section */}
      <section id="kanzlei" className="py-20 bg-white px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8 text-blue-900">Über unsere Kanzlei</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            Die Muster Kanzlei steht seit über einem Jahrzehnt für erstklassige rechtliche Unterstützung. 
            Wir verbinden traditionelle Werte der Rechtswissenschaft mit modernen Lösungsansätzen, 
            um unsere Mandanten in einer komplexen globalen Wirtschaftswelt sicher zu leiten. 
            Unser Fokus liegt auf einer transparenten Kommunikation und einer effizienten Fallbearbeitung.
          </p>
        </div>
      </section>

      {/* Beratungsschwerpunkte Section */}
      <section id="schwerpunkte" className="py-20 bg-gray-50 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center text-blue-900">Beratungsschwerpunkte</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              "Zivilrecht & Vertragsgestaltung",
              "Gesellschafts- und Handelsrecht",
              "Arbeitsrecht für Arbeitgeber & Arbeitnehmer",
              "Steuerrechtliche Optimierung",
              "Immobilien- und Baurecht",
              "Digitalrecht & Datenschutz"
            ].map((punkt, index) => (
              <div key={index} className="flex items-center p-4 bg-white shadow-sm rounded-lg border-l-4 border-blue-900">
                <span className="text-gray-700 font-medium">{punkt}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vita Section */}
      <section id="vita" className="py-20 bg-white px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center text-blue-900">Vita</h2>
          <div className="flex flex-col md:flex-row gap-10 items-start">
            <div className="w-full md:w-1/3 bg-gray-200 h-64 rounded-lg flex items-center justify-center text-gray-500 italic">
              [Foto des Anwalts]
            </div>
            <div className="w-full md:w-2/3">
              <h3 className="text-2xl font-semibold mb-4">RA Max Mustermann</h3>
              <div className="space-y-4 text-gray-700">
                <p><strong>2015 - Heute:</strong> Gründung und Leitung der Muster Kanzlei</p>
                <p><strong>2010 - 2015:</strong> Associate Partner bei einer internationalen Großkanzlei</p>
                <p><strong>2005 - 2010:</strong> Studium der Rechtswissenschaften an der Universität Musterstadt (Prädikatsexamen)</p>
                <p><strong>Zusatzqualifikation:</strong> Fachanwalt für Handels- und Gesellschaftsrecht</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}