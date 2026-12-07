import HomeSection from "@/components/HomeSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import VitaSection from "@/components/VitaSection";

const HomePage = () => {
  return (
    <>
      <section id="home" className="py-20">
        <HomeSection />
      </section>
      <section id="about" className="py-20 bg-gray-200">
        <AboutSection />
      </section>
      <section id="services" className="py-20">
        <ServicesSection />
      </section>
      <section id="vita" className="py-20 bg-gray-200">
        <VitaSection />
      </section>
    </>
  );
};

export default HomePage;