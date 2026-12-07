import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 px-4">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8">
        <div>
          <h4 className="text-white font-bold mb-4">Kontakt</h4>
          <p>Musterstraße 123</p>
          <p>12345 Musterstadt</p>
          <p className="mt-2 text-white font-medium">E-Mail: info@muster-kanzlei.de</p>
        </div>
        <div className="flex md:justify-end items-center gap-6">
          <Link href="/impressum" className="hover:text-white transition-colors">Impressum</Link>
          <Link href="/datenschutz" className="hover:text-white transition-colors">Datenschutz</Link>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-slate-800 text-center text-sm">
        © {new Date().getFullYear()} Muster Kanzlei. Alle Rechte vorbehalten.
      </div>
    </footer>
  );
}