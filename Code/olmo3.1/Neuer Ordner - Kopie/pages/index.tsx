import Layout from "../components/Layout";
import HomeSection from "../components/HomeSection";

export const meta: SiteMeta = {
  title: "Muster Kanzlei – Professionelle juristische Beratung",
  description: "Individuelle juristische Beratung für Unternehmen und Privatpersonen. Erfahrung, Kompetenz, Vertrauen."
};

export default function HomePage({ children }) {
  return (
    <Layout
      siteTitle="Muster Kanzlei"
      siteMeta={meta}
      contactInfo={{
        address: "Beispielstraße 1, 10115 Berlin",
        email: "info@musterkanzlei.de",
      }}
      currentSection="Home"
    >
      <HomeSection siteTitle={meta.title} siteMeta={meta} />
    </Layout>
  );
}

export async function getServerSideProps() {
  // Optional: SEO Meta
  return {
    props: {
      ...{
        ...getInitialProps(),
      },
    },
  };
}