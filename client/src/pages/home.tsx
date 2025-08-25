import { useEffect } from "react";
import Navigation from "@/components/navigation";
import Hero from "@/components/hero";
import Services from "@/components/services";
import Process from "@/components/process";
import About from "@/components/about";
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
        <Process />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
