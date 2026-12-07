export default function Imprint() {
  return (
    <div className="min-h-screen bg-white">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Impressum</h1>
        
        <div className="prose max-w-none text-gray-600 leading-relaxed space-y-6">
          <h2>Angaben gemäß § 5 TMG</h2>
          <p><strong>Muster Kanzlei</strong><br />
          Berliner Straße 123<br />
          10115 Berlin</p>

          <h2>Vertreten durch</h2>
          <p>Rechtsanwältin Anna Mustermann</p>

          <h2>Kontakt</h2>
          <p>E-Mail: info@muster-kanzlei.de</p>

          <h2>Registereintrag</h2>
          <p>Aufsichtsbehörde: Rechtsanwaltskammer Berlin<br />
          Registernummer: RA 123456</p>

          <h2>Haftungsausschluss</h2>
          <p>Die Inhalte dieser Website wurden sorgfältig geprüft. Eine Gewähr für die Richtigkeit, Vollständigkeit und Aktualität der bereitgestellten Informationen kann jedoch nicht übernommen werden.</p>
        </div>
      </main>
    </div>
  )
}