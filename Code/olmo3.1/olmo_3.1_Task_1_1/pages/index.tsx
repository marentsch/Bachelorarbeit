import type { PageProps } from "next/page";
import Navigation from "../components/Navigation";
import HeroSection from "../components/HeroSection";
import AboutKanzlei from "../components/AboutKanzlei";
import Services from "../components/Services";
import Vita from "../components/Vita";
import Footer from "../components/Footer";

export default function HomePage({ children }: PageProps) {
  return (
    <main className="min-h-screen flex flex-col items-1 gap-8 p-8">
      <Navigation />
      <HeroSection />
      <AboutKanzlei />
      <Services />
      <Vita />
      <Footer />
    </main>
  );
}