import Layout from "../components/Layout";
import AboutSection from "../components/AboutSection";
import ServicesSection from "../components/ServicesSection";
import VitaSection from "../components/VitaSection";

export const meta: SiteMeta = {
  title: "Muster Kanzlei – Über uns",
  description: "Erfahrene juristische Beratung für Unternehmen und Privatpersonen.",
};

export default function AboutPage() {
  return (
    <Layout
      siteTitle="Über uns"
      siteMeta={meta}
      contactInfo={{
        address: "Beispielstraße 1, 10115 Berlin",
        email: "info@musterkanzlei.de",
      }}
      currentSection="Kanzlei"
    >
      <div>
        <AboutSection />
        <ServicesSection />
        <VitaSection />
      </div>
    </Layout>
  );
}