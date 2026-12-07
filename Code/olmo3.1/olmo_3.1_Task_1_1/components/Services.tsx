export default function Services() {
  return (
    <section className="mb-10 bg-white rounded-lg shadow-md p-6 max-w-3xl mx-auto">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Beratungsschwerpunkte</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        <div className="p-4 bg-gray-100 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-700">Unternehmensgründung</h3>
          <p>Beratung bei Gründung, Gesellschaftsformwahl und genehmigungsrelevanten Schritten.</p>
        </div>
        <div className="p-4 bg-gray-100 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-700">Vertragsrecht</h3>
          <p>Entwicklung und Überprüfung von Verträgen, Liefer- und Dienstleistungsverträge.</p>
        </div>
        <div className="p-4 bg-gray-100 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-700">Gewinnsteuerung</h3>
          <p>Optimierung steuerlicher Strukturen und Beratung bei Besteuerung.</p>
        </div>
        <div className="p-4 bg-gray-100 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-700">Geschäftserweiterung</h3>
          <p>Rechtliche Begleitung bei Fusionen, Übernahmen und Markteintritt.</p>
        </div>
        <div className="p-4 bg-gray-100 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-700">Betriebsrecht</h3>
          <p>Personalrecht, Arbeitsverträge und betriebswirtschaftliche Fragen.</p>
        </div>
        {/* Optional: Lösch den letzten Platz, wenn nicht genutzt */}
      </div>
    </section>
  );
}