import Hero from "@/components/home/Hero";
import Objectives from "@/components/sections/Objectives";
import CommunityHistory from "@/components/sections/CommunityHistory";
import MuseumHistory from "@/components/sections/MuseumHistory";
import Lifestyle from "@/components/sections/Lifestyle";
import Timeline from "@/components/sections/Timeline";
import Gallery from "@/components/sections/Gallery";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main style={{ background: "var(--bg)", color: "var(--fg)" }}>
      <Hero />
      
      {/* 3D Models Gallery is now the primary focus right after the Hero */}
      <Gallery />
      
      <Objectives />
      <CommunityHistory />
      <MuseumHistory />
      <Lifestyle />
      <Timeline />
      
      <Footer />
    </main>
  );
}