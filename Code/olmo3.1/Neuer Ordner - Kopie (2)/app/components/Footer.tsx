import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-100 py-4 mt-auto text-center text-gray-600">
      <address>
        Muster Kanzlei<br />
        Beethovenstraße 12<br />
        12345 Musterstadt<br />
        <a href="mailto:kontakt@musterkanzlei.de" className="text-blue-500">kontakt@musterkanzlei.de</a>
      </address>
      <nav className="mt-3">
        <Link href="/impressum" className="text-blue-500 underline">Impressum</Link> |
        <Link href="/datenschutz" className="text-blue-500 underline">Datenschutz</Link>
      </nav>
      <span className="text-xs text-gray-400">&copy; 2024 Muster Kanzlei</span>
    </footer>
  );
}