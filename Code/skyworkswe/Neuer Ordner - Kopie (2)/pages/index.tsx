// pages/index.tsx
import Head from 'next/head';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <>
      <Head>
        <title>Muster Kanzlei</title>
        <meta name="description" content="Webseite der Muster Kanzlei" />
      </Head>

      <Navbar />

      <main>
        <section id="home" className="py-12">
          <div className="container mx-auto text-center">
            <h1 className="text-4xl font-bold">Willkommen bei Muster Kanzlei</h1>
          </div>
        </section>

        <section id="kanzlei" className="py-12 bg-gray-100">
          <div className="container mx-auto">
            <h2 className="text-3xl font-bold mb-4">Über uns</h2>
            <p>
              Muster Kanzlei ist eine renommierte Anwaltskanzlei, die sich auf die berufliche Unterstützung und Beratung im Bereich Steuern und Recht spezialisiert hat. Unser Team besteht aus erfahrenen Anwälten und Steuerberatern, die Ihnen bei Ihren rechtlichen und steuerlichen Fragen behilflich sind.
            </p>
          </div>
        </section>

        <section id="beratungsschwerpunkte" className="py-12">
          <div className="container mx-auto">
            <h2 className="text-3xl font-bold mb-4">Beratungsschwerpunkte</h2>
            <ul className="list-disc pl-8">
              <li>Beratung im Steuerrecht</li>
              <li>Arbeitsrechtliche Beratung</li>
              <li>Vertragsrechtliche Überprüfungen</li>
              <li>Unternehmensgründung und -beratung</li>
            </ul>
          </div>
        </section>

        <section id="vita" className="py-12 bg-gray-100">
          <div className="container mx-auto">
            <h2 className="text-3xl font-bold mb-4">Lebenslauf</h2>
            <p>
              Herr Mustermann studierte Rechtswissenschaften an der Universität Beispielstadt und absolvierte seine Prüfung als Referendar im Jahr 2000. Er gründete 2005 die Muster Kanzlei und führt sie seitdem erfolgreich. Neben seiner Arbeit als Anwalt ist er auch autor und regelmäßiger Gastredner auf Konferenzen zum Thema Steuerrecht.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default Home;