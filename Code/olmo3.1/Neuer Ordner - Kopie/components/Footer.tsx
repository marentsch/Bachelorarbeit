import type { ContactInfo } from "../types";

export default function Footer({ contactInfo }: { contactInfo: ContactInfo }) {
  return (
    <footer className="bg-gray-900 text-white py-8 mt-10 flex justify-between items-center">
      <div>
        {contactInfo.address}
      </div>
      <div className="space-x-4">
        <a
          href="mailto:{contactInfo.email}"
          className="text-blue-600 hover:text-blue-700"
        >
          {contactInfo.email}
        </a>
        <nav>
          <Link href="/impressum" className="text-sm text-gray-500 underline">Impressum</Link>
          |
          <Link href="/datenschutz" className="text-sm text-gray-500 underline">Datenschutz</Link>
        </nav>
      </div>
    </footer>
  );
}