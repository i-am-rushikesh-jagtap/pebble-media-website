import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import SelectedWork from "@/components/sections/SelectedWork";
import Brands from "@/components/sections/Brands";
import Journal from "@/components/sections/Journal";
import Contact from "@/components/sections/Contact";
import HashScroll from "@/components/layout/HashScroll";
import { assets } from "@/lib/assets";

export default function Home() {
  return (
    <>
      {/* Critical LCP mascot — discoverable before hydration. */}
      <link
        rel="preload"
        as="image"
        href={assets.mascot.hero.src}
        fetchPriority="high"
      />
      <HashScroll />
      <Hero />
      <About />
      <Services />
      <SelectedWork />
      <Brands />
      <Journal />
      <Contact />
    </>
  );
}
