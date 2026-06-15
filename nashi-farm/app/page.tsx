import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import NashiSection from "./components/NashiSection";
import CommitmentSection from "./components/CommitmentSection";
import GallerySection from "./components/GallerySection";
import InfoSection from "./components/InfoSection";
import LineSection from "./components/LineSection";
import AccessSection from "./components/AccessSection";
import Footer from "./components/Footer";
import FloatingLine from "./components/FloatingLine";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <NashiSection />
        <CommitmentSection />
        <GallerySection />
        <InfoSection />
        <LineSection />
        <AccessSection />
      </main>
      <Footer />
      <FloatingLine />
    </>
  );
}
