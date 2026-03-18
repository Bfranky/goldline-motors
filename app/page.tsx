import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustSection from "@/components/TrustSection";
import AboutSection from "@/components/AboutSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import InventorySection from "@/components/InventorySection";
import HowToBuy from "@/components/HowToBuy";
import ServicesSection from "@/components/ServicesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <TrustSection />
      <AboutSection />
      <WhyChooseUs />
      <InventorySection />
      <HowToBuy />
      <ServicesSection />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
      <CTABanner />
      <Footer />
      <FloatingButtons />
    </main>
  );
}
