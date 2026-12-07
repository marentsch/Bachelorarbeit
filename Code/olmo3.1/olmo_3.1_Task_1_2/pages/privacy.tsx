import Layout from "../components/Layout";

export default function DatenschutzPage() {
  return (
    <Layout
      siteTitle="Datenschutz | Muster Kanzlei"
      siteMeta={{
        title: "Datenschutz Muster Kanzlei",
        description: "Ihre Datenschutzrechte bei Muster Kanzlei.",
      }}
      contactInfo={{
        address: "Beispielstraße 1, 10115 Berlin",
        email: "datenschutz@musterkanzlei.de",
      }}
      currentSection="Datenschutz"
    >
      <section className="mb-10 py-8 px-6">
        <h1>Datenschutz</h1>
        <p>
          Bei Muster Kanzlei werden Ihre personenbezogenen Daten nur im Rahmen der gesetzlichen Vorgaben erhoben und verarbeitet.
          Wir speichern Ihre Daten ausschließlich für den Zweck der Rechtsberatung und nicht für andere Zwecke.
          Sie haben jederzeit das Recht auf Auskunft, Berichtigung und Löschung Ihrer Daten (dsb. § 28 DSGVO).
        </p>
        <p>
          Für weitere Fragen wenden Sie sich bitte an:
          <br />
          Datenschutzbeauftragter: Dr. Anna Mustermann<br />
          E-Mail: datenschutz@musterkanzlei.de
        </p>
        <p>
          Letzte Aktualisierung: Mai 2024
        </p>
      </section>
    </Layout>
  );
}