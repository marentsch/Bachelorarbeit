export default function Impressum() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Impressum</h1>
        
        <div className="space-y-6 text-gray-700 leading-relaxed">
          <h2 className="text-xl font-semibold">Angaben gemäß § 5 TMG</h2>
          <p><strong>Muster Kanzlei</strong><br/>
          Beispielstraße 123<br/>
          40200 Düsseldorf</p>

          <h2 className="text-xl font-semibold">Kontakt</h2>
          <p>E-Mail: info@muster-kanzlei.de</p>

          <h2 className="text-xl font-semibold">Berufsbezeichnung</h2>
          <p>Rechtsanwalt (Deutschland)</p>

          <h2 className="text-xl font-semibold">Berufshaftpflichtversicherung</h2>
          <p>AXA Versicherung AG<br/>
          Axel-Springer-Straße 100<br/>
          10178 Berlin</p>

          <h2 className="text-xl font-semibold">Verantwortlich für den Inhalt</h2>
          <p>Dr. Max Mustermann</p>

          <h2 className="text-xl font-semibold">Haftungsausschluss</h2>
          <p>Die Inhalte dieser Website wurden sorgfältig erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte übernehmen wir jedoch keine Gewähr.</p>
        </div>
      </div>
    </div>
  )
}