import { Meta } from "next/meta";

export default function Datenschutz() {
  return (
    <div className="min-h-screen p-8 bg-white">
      <Meta name="title" content="Datenschutz | Muster Kanzlei" />
      <h1 className="text-3xl font-bold mb-6">Datenschutz</h1>
      <p>
        Bei Muster Kanzlei werden Ihre personenbezogenen Daten nur im Rahmen des geschäftlichen Bedarfes erhoben, verarbeitet und geschützt. Weitere Informationen finden Sie in unserer <a href="#">Datenschutzerklärung</a>.
      </p>
      <p>
        Für Fragen zur Datenschutzpolitik wenden Sie sich bitte an:
        <br />Muster Kanzlei · Beethovenstraße 12 · 12345 Musterstadt
        <br /><a href="mailto:kontakt@musterkanzlei.de">kontakt@musterkanzlei.de</a>
      </p>
    </div>
  );
}