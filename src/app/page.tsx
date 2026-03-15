import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProductShowcase from "@/components/ProductShowcase";
import StorySection from "@/components/StorySection";
import AwardsSection from "@/components/AwardsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ProductShowcase />
        <StorySection />
        <AwardsSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
