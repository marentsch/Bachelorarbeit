import Link from "next/link";

export default function Impressum() {
  return (
    <main className="p-8 bg-white rounded-lg shadow-lg max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-4">Impressum</h1>
      <p>
        Haftungsausschluss: Die Angaben auf dieser Website sind allgemeiner Art und können Fehler enthalten. Für konkrete Fragen wenden Sie sich bitte an die Muster Kanzlei.
      </p>
      <p>
        Muster Kanzlei · Am Markt 15 · 80331 München · Deutschland
      </p>
      <Link href="/" className="text-indigo-500 underline">
        Zurück zur Homepage
      </Link>
    </main>
  );
}