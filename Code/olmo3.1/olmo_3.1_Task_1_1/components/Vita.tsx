export default function Vita() {
  return (
    <section className="mb-10 bg-white rounded-lg shadow-md p-6 max-w-3xl mx-auto">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Unsere Führerin</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-4">
          <img src="/person.jpg" alt="Bild der Rechtsanwältin" className="w-40 h-40 rounded shadow" />
          <h3 className="text-lg font-semibold mb-2">Dr. Anna Mustermann</h3>
          <p className="text-gray-500 mb-2">
            Rechtsanwältin, Steuerberaterin und Gründerin der Muster Kanzlei.
          </p>
          <ul>
            <li><strong>Ausbildung:</strong> Juristische Fakultät der LMU München</li>
            <li><strong>Bar-Ausbildung:</strong> bei einer renommierten Kanzlei in München</li>
            <li><strong>Spezialisierung:</strong> Unternehmensrecht und Steuerrecht</li>
          </ul>
          <p>
            Seit 2018 erfolgreich Tätigkeit als eigenständige Rechtsanwältin. Aufbau einer marktführenden Kanzlei mit Fokus auf unternehmerische Kunden.
          </p>
        </div>
        <div className="p-4">
          <h4 className="text-lg font-semibold">Weitere Informationen</h4>
          <ul>
            <li>Email: <a href="mailto:anna.mustermann@musterkanzlei.de">anna.mustermann@musterkanzlei.de</a></li>
            <li>LinkedIn: <a href="https://linkedin.com/in/anna-mustermann" target="_blank" rel="noopener">Anna Mustermann</a></li>
          </ul>
        </div>
      </div>
    </section>
  );
}