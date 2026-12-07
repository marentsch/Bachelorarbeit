export default function HomePage() {
  return (
    <>
      {/* Home Section */}
      <section id="home" className="h-[90vh] flex items-center justify-center bg-slate-200 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/20 z-10"></div>
        <div className="relative z-20 text-center px-4">
          <h1 className="text-5xl md:text-7xl font-bold text-primary mb-6">
            Muster Kanzlei
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 max-w-2xl mx-auto leading-relaxed">
            Präzise Beratung. Individuelle Lösungen. 
            <br className="hidden md:block" /> Ihr Partner für rechtliche Exzellenz.
          </p>
          <a href="#kanzlei" className="mt-10 inline-block bg-primary text-white px-8 py-3 rounded-sm font-semibold hover:bg-secondary transition-colors duration-300">
            Mehr erfahren
          </a>
        </div>
      </section>

      {/* Kanzlei Section */}
      <section id="kanzlei" className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-primary mb-8">Über die Kanzlei</h2>
          <p className="text-lg text-gray-600 leading-relaxed text-justify md:text-center">
            Die Muster Kanzlei steht seit über einem Jahrzehnt für höchste fachliche Kompetenz und 
            eine menschliche Herangehensweise an komplexe juristische Fragestellungen. 
            Wir verstehen uns nicht nur als Rechtsvertreter, sondern als strategische Partner 
            unserer Mandanten. Unser Ziel ist es, rechtliche Sicherheit zu schaffen und 
            nachhaltige Lösungen zu erarbeiten, die exakt auf Ihre Bedürfnisse zugeschnitten sind.
          </p>
        </div>
      </section>

      {/* Beratungsschwerpunkte Section */}
      <section id="schwerpunkte" className="py-20 px-4 bg-gray-100">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-primary mb-12 text-center">Beratungsschwerpunkte</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Zivilrecht", points: ["Vertragsrecht", "Schadenersatz", "Familienrecht"] },
              { title: "Wirtschaftsrecht", points: ["Gesellschaftsrecht", "Steuerrecht", "Arbeitsrecht"] },
              { title: "Verwaltungsrecht", points: ["Baurecht", "Öffentliches Recht", "Ausländerrecht"] },
            ].map((category, idx) => (
              <div key={idx} className="bg-white p-8 shadow-sm border-t-4 border-secondary hover:shadow-md transition">
                <h3 className="text-xl font-bold text-primary mb-4">{category.title}</h3>
                <ul className="space-y-2">
                  {category.points.map((point, pIdx) => (
                    <li key={pIdx} className="flex items-center text-gray-600">
                      <span className="mr-2 text-secondary">✔</span> {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vita Section */}
      <section id="vita" className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-primary mb-12 text-center">Vita</h2>
          <div className="flex flex-col md:flex-row gap-12 items-start">
            <div className="w-full md:w-1/3 bg-gray-300 h-64 md:h-80 rounded-lg flex items-center justify-center text-gray-500 italic">
              [Foto des Anwalts]
            </div>
            <div className="w-full md:w-2/3">
              <h3 className="text-2xl font-semibold mb-4 text-primary">Dr. Max Mustermann</h3>
              <div className="space-y-4 text-gray-600">
                <div className="border-l-4 border-secondary pl-4">
                  <p className="font-bold text-gray-800">2015 – Heute</p>
                  <p>Inhaber der Muster Kanzlei</p>
                </div>
                <div className="border-l-4 border-secondary pl-4">
                  <p className="font-bold text-gray-800">2010 – 2015</p>
                  <p>Associate Partner bei einer internationalen Großkanzlei</p>
                </div>
                <div className="border-l-4 border-secondary pl-4">
                  <p className="font-bold text-gray-800">2005 – 2010</p>
                  <p>Studium der Rechtswissenschaften und Promotion (Dr. iur.)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}