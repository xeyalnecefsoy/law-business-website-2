import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { TrustIndicators } from "@/components/sections/trust-indicators";
import { About } from "@/components/sections/about";
import { PracticeAreas } from "@/components/sections/practice-areas";
import { Testimonials } from "@/components/sections/testimonials";
import { WhyUs } from "@/components/sections/why-us";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-background font-sans text-foreground selection:bg-secondary selection:text-primary">
      <Navbar />
      <Hero />
      <TrustIndicators />
      <About />
      <PracticeAreas />
      <Testimonials />
      <WhyUs />
      <Contact />
      <Footer />
    </main>
  );
}
