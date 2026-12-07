import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Kontakt</h3>
            <p>Musterstraße 123</p>
            <p>12345 Musterstadt</p>
            <p className="mt-2">E-Mail: info@muster-kanzlei.de</p>
          </div>
          <div className="flex flex-col md:items-end space-y-2">
            <Link href="/impressum" className="hover:text-gray-400 transition-colors">Impressum</Link>
            <Link href="/datenschutz" className="hover:text-gray-400 transition-colors">Datenschutz</Link>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Muster Kanzlei. Alle Rechte vorbehalten.
        </div>
      </div>
    </footer>
  );
};

export default Footer;