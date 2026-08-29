import Hero from "@/components/hero/Hero";
import ReelShowcase from "@/components/portfolio/ReelShowcase";
import CreateConnectConvert from "@/components/sections/CreateConnectConvert";
import ServicesExperience from "@/components/sections/ServicesExperience";
import AboutPhilosophy from "@/components/sections/AboutPhilosophy";
import ManifestoSection from "@/components/sections/ManifestoSection";
import ClientLogos from "@/components/sections/ClientLogos";
import ContactSection from "@/components/sections/ContactSection";
import HomeScrollTrack from "@/components/home/HomeScrollTrack";

export default function HomePage() {
  return (
    <HomeScrollTrack>
      <Hero />
      <ReelShowcase featuredOnly />
      <CreateConnectConvert />
      <ServicesExperience compact />
      <AboutPhilosophy />
      <ManifestoSection />
      <ClientLogos />
      <ContactSection compact />
    </HomeScrollTrack>
  );
}
