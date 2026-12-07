import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-6 mt-12">
      <div className="container mx-auto px-4 flex flex-col items-center justify-between gap-4">
        <div>
          <h4 className="text-lg font-semibold text-gray-900 mb-2">Muster Kanzlei</h4>
          <p className="text-gray-400">
            Am Markt 15, 80331 München, Deutschland
          </p>
        </div>
        <div>
          <Link href="/impressum" className="text-indigo-500 underline">
            Impressum
          </Link>
          &nbsp;&nbsp;
          <Link href="/datenschutz" className="text-indigo-500 underline">
            Datenschutz
          </Link>
        </div>
        <div>
          <a
            href="mailto:kontakt@musterkanzlei.de"
            className="inline-block px-3 py-1 bg-indigo-100 rounded-full text-white"
          >
            Kontakt
          </a>
        </div>
      </div>
    </footer>
  );
}