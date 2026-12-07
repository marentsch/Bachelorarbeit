export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <h3 className="text-lg font-semibold">Muster Kanzlei</h3>
            <p className="text-sm text-gray-300">Berliner Straße 123<br />10115 Berlin</p>
            <p className="text-sm text-gray-300 mt-1">info@muster-kanzlei.de</p>
          </div>
          <div className="flex space-x-6">
            <Link href="/imprint" className="text-sm hover:text-blue-300 transition">Impressum</Link>
            <Link href="/privacy" className="text-sm hover:text-blue-300 transition">Datenschutz</Link>
          </div>
        </div>
        <div className="mt-6 text-center text-xs text-gray-400">
          © {new Date().getFullYear()} Muster Kanzlei. Alle Rechte vorbehalten.
        </div>
      </div>
    </footer>
  )
}