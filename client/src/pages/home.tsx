import { useEffect } from "react";
import Navigation from "@/components/navigation";
import Hero from "@/components/hero";
import Services from "@/components/services";
import Portfolio from "@/components/portfolio";
import Technologies from "@/components/technologies";
import Process from "@/components/process";
import Team from "@/components/team";
import About from "@/components/about";
import FAQ from "@/components/faq";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import { initScrollEffects } from "@/lib/scroll-effects";

export default function Home() {
  useEffect(() => {
    initScrollEffects();
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main>
        <Hero />
        <Services />
        <Portfolio />
        <Technologies />
        <Process />
        <Team />
        <About />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
