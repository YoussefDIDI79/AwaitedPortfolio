import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  const [counters, setCounters] = useState({ projects: 0, satisfaction: 0, experience: 0 });

  useEffect(() => {
    const animateCounters = () => {
      const targets = { projects: 150, satisfaction: 98, experience: 5 };
      const duration = 2000;
      const steps = 100;
      const stepTime = duration / steps;

      let currentStep = 0;
      const interval = setInterval(() => {
        currentStep++;
        const progress = currentStep / steps;

        setCounters({
          projects: Math.floor(targets.projects * progress),
          satisfaction: Math.floor(targets.satisfaction * progress),
          experience: Math.floor(targets.experience * progress),
        });

        if (currentStep >= steps) {
          clearInterval(interval);
          setCounters(targets);
        }
      }, stepTime);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounters();
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.7 }
    );

    const statsSection = document.getElementById("hero-stats");
    if (statsSection) {
      observer.observe(statsSection);
    }

    return () => {
      if (statsSection) {
        observer.unobserve(statsSection);
      }
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-white relative overflow-hidden pt-16">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-brand-blue opacity-5 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-gray-400 opacity-5 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="animate-slide-up">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-light-gray border border-border-gray rounded-full px-4 py-2 text-sm text-brand-gray font-medium mb-8" data-testid="availability-badge">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            Available for new projects
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight" data-testid="hero-heading">
            Full-Stack <span className="text-brand-blue">Digital</span><br />
            Solutions
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-brand-gray mb-12 max-w-3xl mx-auto leading-relaxed" data-testid="hero-subtitle">
            We are a team of experienced Full-Stack developers specializing in modern web applications, scalable backend systems, and exceptional digital experiences.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <button
              onClick={() => scrollToSection("contact")}
              className="bg-brand-blue text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-blue-700 transition-all duration-200 hover:shadow-xl hover:-translate-y-1 inline-flex items-center justify-center gap-2"
              data-testid="primary-cta-button"
            >
              Start Your Project
              <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="border-2 border-brand-blue text-brand-blue px-8 py-4 rounded-xl text-lg font-semibold hover:bg-brand-blue hover:text-white transition-all duration-200 hover:shadow-xl hover:-translate-y-1"
              data-testid="secondary-cta-button"
            >
              View Our Work
            </button>
          </div>

          {/* Stats */}
          <div id="hero-stats" className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center" data-testid="stat-projects">
              <div className="text-3xl font-bold text-gray-900">{counters.projects}+</div>
              <div className="text-brand-gray font-medium">Projects Delivered</div>
            </div>
            <div className="text-center" data-testid="stat-satisfaction">
              <div className="text-3xl font-bold text-gray-900">{counters.satisfaction}%</div>
              <div className="text-brand-gray font-medium">Client Satisfaction</div>
            </div>
            <div className="text-center" data-testid="stat-experience">
              <div className="text-3xl font-bold text-gray-900">{counters.experience}+</div>
              <div className="text-brand-gray font-medium">Years Experience</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
