import { HomeSection, AboutSection, ServicesSection, VitaSection } from "./components";

export default function HomePage() {
  return (
    <main className="flex flex-col items-center gap-8">
      <Nav /> {/* Optional, falls du das Layout nicht im Layout einblendest */}
      <HomeSection />
      <div className="mb-8 flex flex-col gap-4">
        <AboutSection />
        <ServicesSection />
        <VitaSection />
      </div>
      {/* Fußzeile wird im Layout über Footer eingebunden */}
    </main>
  );
}