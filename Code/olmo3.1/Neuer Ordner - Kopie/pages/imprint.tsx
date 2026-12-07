import Layout from "../components/Layout";

export default function ImpressumPage() {
  return (
    <Layout
      siteTitle="Impressum | Muster Kanzlei"
      siteMeta={{
        title: "Impressum Muster Kanzlei",
        description: "Impressum der Muster Kanzlei, Rechtsanwaltsgesellschaft Berlin",
      }}
      contactInfo={{
        address: "Beispielstraße 1, 10115 Berlin",
        email: "impressum@musterkanzlei.de",
      }}
      currentSection="Impressum"
    >
      <section className="mb-10 py-8 px-6">
        <h1>Impressum</h1>
        <p>
          Haftungsausschluss: Die Angaben auf dieser Website sind ausschließlich informativen Charakter und stellen keine rechtliche Beratung dar.
        </p>
        <p>
          Muster Kanzlei<br/>
          Rechtsanwaltsgesellschaft<br/>
          Beispielstraße 1, 10115 Berlin<br/>
          USt-Id: DE123456789<br/>
          E-Mail: impressum@musterkanzlei.de<br/>
          Telefon: +49 30 123456<br/>
          <br/>
          Geschäftsführer: Dr. Anna Mustermann, Rechtsanwalt
        </p>
        <p>&copy; 2024 Muster Kanzlei</p>
      </section>
    </Layout>
  );
}