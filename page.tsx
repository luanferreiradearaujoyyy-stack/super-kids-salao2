import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloatButton } from "@/components/WhatsAppFloatButton";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Gallery } from "@/sections/Gallery";
import { Team } from "@/sections/Team";
import { Services } from "@/sections/Services";
import { WhyChooseUs } from "@/sections/WhyChooseUs";
import { LoyaltyCard } from "@/sections/LoyaltyCard";
import { Testimonials } from "@/sections/Testimonials";
import { FAQSection } from "@/sections/FAQSection";
import { Location } from "@/sections/Location";
import { FinalCTA } from "@/sections/FinalCTA";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Gallery />
        <Team />
        <Services />
        <WhyChooseUs />
        <LoyaltyCard />
        <Testimonials />
        <FAQSection />
        <Location />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsAppFloatButton />
    </>
  );
}
