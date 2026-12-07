export default function Home() {
  return (
    <>
      {/* Home Section */}
      <section id="home" className="h-screen flex items-center justify-center bg-slate-800 text-white text-center px-4">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">Muster Kanzlei</h1>
          <p className="text-xl md:text-2xl font-light text-slate-300">
            Ihr Partner für erstklassige Rechtsberatung und individuelle Lösungen.
          </p>
          <a href="#kanzlei" className="mt-10 inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-md transition-all">
            Mehr erfahren
          </a>
        </div>
      </section>

      {/* Kanzlei Section */}
      <section id="kanzlei" className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center border-b-4 border-blue-600 w-fit mx-auto pb-2">Über die Kanzlei</h2>
          <p className="text-lg leading-relaxed text-slate-700 text-center">
            Die Muster Kanzlei steht für höchste Professionalität, Diskretion und eine klare Kommunikation. 
            Seit über 15 Jahren begleiten wir unsere Mandanten bei komplexen rechtlichen Fragestellungen. 
            Unser Ziel ist es, nicht nur rechtlich korrekte, sondern strategisch kluge Lösungen zu finden, 
            die exakt auf die Bedürfnisse unserer Kunden zugeschnitten sind.
          </p>
        </div>
      </section>

      {/* Beratungsschwerpunkte Section */}
      <section id="schwerpunkte" className="py-20 px-4 bg-slate-100">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Beratungsschwerpunkte</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              "Zivilrecht & Vertragsrecht",
              "Arbeitsrecht für Arbeitgeber & Arbeitnehmer",
              "Gesellschaftsrecht & Unternehmensberatung",
              "Verwaltungsrecht",
              "Immobilienrecht",
              "Internationales Privatrecht"
            ].map((punkt, index) => (
              <div key={index} className="flex items-center p-4 bg-white rounded-lg shadow-sm border-l-4 border-blue-600">
                <span className="text-blue-600 mr-3 font-bold">✓</span>
                <span className="text-lg text-slate-700">{punkt}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vita Section */}
      <section id="vita" className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Vita</h2>
          <div className="flex flex-col md:flex-row gap-10 items-start">
            <div className="w-full md:w-1/3 bg-slate-200 aspect-square rounded-lg flex items-center justify-center text-slate-400 italic">
              [Foto des Anwalts]
            </div>
            <div className="w-full md:w-2/3">
              <h3 className="text-2xl font-semibold mb-4">Dr. Max Muster</h3>
              <ul className="space-y-4 text-slate-700">
                <li className="flex gap-4">
                  <span className="font-bold whitespace-nowrap">2010 - Heute:</span>
                  <span>Gründung und Leitung der Muster Kanzlei.</span>
                </li>
                <li className="flex gap-4">
                  <span className="font-bold whitespace-nowrap">2005 - 2010:</span>
                  <span>Associate bei einer internationalen Großkanzlei in Berlin.</span>
                </li>
                <li className="flex gap-4">
                  <span className="font-bold whitespace-nowrap">2000 - 2005:</span>
                  <span>Studium der Rechtswissenschaften an der Universität Musterstadt, Abschluss mit Prädikat.</span>
                </li>
                <li className="flex gap-4">
                  <span className="font-bold whitespace-nowrap">1995 - 2000:</span>
                  <span>Abitur und erste Praktika im Justizwesen.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}