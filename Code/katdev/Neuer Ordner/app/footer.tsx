export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Kontakt</h3>
            <p>Muster Kanzlei</p>
            <p>Beispielstraße 123</p>
            <p>40200 Düsseldorf</p>
            <p className="mt-2">E-Mail: info@muster-kanzlei.de</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Links</h3>
            <ul className="space-y-2">
              <li><a href="/impressum" className="hover:text-blue-300">Impressum</a></li>
              <li><a href="/datenschutz" className="hover:text-blue-300">Datenschutz</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Öffnungszeiten</h3>
            <p>Mo–Do: 8:00 – 18:00</p>
            <p>Fr: 8:00 – 16:00</p>
            <p>Terminvereinbarung nach telefonischer Absprache</p>
          </div>
        </div>
        <div className="border-t border-gray-600 mt-8 pt-6 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Muster Kanzlei. Alle Rechte vorbehalten.</p>
        </div>
      </div>
    </footer>
  )
}