import { Meta } from "next/meta";

export default function Impressum() {
  return (
    <div className="min-h-screen p-8 bg-white">
      <Meta name="title" content="Impressum | Muster Kanzlei" />
      <h1 className="text-3xl font-bold mb-6">Impressum</h1>
      <p>
        Haftungsausschluss: Die Angaben auf dieser Website sind allgemeiner Art. Für konkrete Fragen wenden Sie sich bitte an die Muster Kanzlei.
      </p>
      <p>
        Muster Kanzlei · Beethovenstraße 12 · 12345 Musterstadt ·
        USt-Id: DE123456789 ·
        Kontaktaufnahme: <a href="mailto:kontakt@musterkanzlei.de">kontakt@musterkanzlei.de</a>
      </p>
      <p className="text-sm text-gray-500">Letzte Aktualisierung: {new Date().toLocaleDateString()}</p>
    </div>
  );
}