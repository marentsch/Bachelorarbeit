export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <h3 className="text-lg font-semibold text-blue-300">Muster Kanzlei</h3>
            <p className="text-sm text-gray-400 mt-2">
              Musterstraße 123<br />
              12345 Musterstadt
            </p>
            <p className="text-sm text-gray-400 mt-2">
              E-Mail: info@muster-kanzlei.de
            </p>
          </div>
          <div className="flex space-x-8">
            <a href="/impressum" className="text-gray-400 hover:text-white transition">Impressum</a>
            <a href="/datenschutz" className="text-gray-400 hover:text-white transition">Datenschutz</a>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-gray-600 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Muster Kanzlei. Alle Rechte vorbehalten.</p>
        </div>
      </div>
    </footer>
  )
}