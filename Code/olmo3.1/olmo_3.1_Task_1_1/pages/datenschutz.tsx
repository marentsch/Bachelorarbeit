import Link from "next/link";

export default function Datenschutz() {
  return (
    <main className="p-8 bg-white rounded-lg shadow-lg max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-4">Datenschutz</h1>
      <p>
        Wir nehmen den Schutz Ihrer personenbezogenen Daten sehr ernst und verarbeiten diese nur im Rahmen der gesetzlichen Bestimmungen.
      </p>
      <p>
        Für weitere Informationen zu Datenschutz und Ihre Rechte wenden Sie sich bitte an:
      </p>
      <p className="text-gray-500">
        Muster Kanzlei · Am Markt 15 · 80331 München · Datenschutzbeauftragter: Dr. Anna Mustermann
      </p>
      <Link href="/" className="text-indigo-500 underline">
        Zurück zur Homepage
      </Link>
    </main>
  );
}