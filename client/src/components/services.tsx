import { Globe, Smartphone, Database, Lightbulb, Cloud, Settings } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: Globe,
      title: "Web Development",
      description: "Custom websites and web applications built with modern frameworks like React, Vue, and Node.js for optimal performance.",
      technologies: ["React", "Node.js", "TypeScript"]
    },
    {
      icon: Smartphone,
      title: "Mobile Apps",
      description: "Native and cross-platform mobile applications for iOS and Android using React Native and Flutter.",
      technologies: ["React Native", "Flutter", "Swift"]
    },
    {
      icon: Database,
      title: "Backend & APIs",
      description: "Scalable backend systems, RESTful APIs, and database solutions to power your applications.",
      technologies: ["Python", "PostgreSQL", "AWS"]
    },
    {
      icon: Lightbulb,
      title: "AI Integration",
      description: "Smart features powered by machine learning, chatbots, and AI-driven analytics for enhanced user experiences.",
      technologies: ["TensorFlow", "OpenAI", "MLOps"]
    },
    {
      icon: Cloud,
      title: "Cloud Solutions",
      description: "Deployment, scaling, and maintenance of applications on cloud platforms like AWS, Azure, and Google Cloud.",
      technologies: ["AWS", "Docker", "Kubernetes"]
    },
    {
      icon: Settings,
      title: "DevOps & Maintenance",
      description: "Continuous integration, automated testing, monitoring, and ongoing maintenance to ensure optimal performance.",
      technologies: ["CI/CD", "Monitoring", "Testing"]
    }
  ];

  return (
    <section id="services" className="py-24 bg-light-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-white border border-border-gray rounded-full px-4 py-2 text-sm text-brand-blue font-semibold mb-6">
            <Lightbulb className="w-4 h-4" />
            Our Services
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6" data-testid="services-heading">
            What We <span className="text-brand-blue">Build</span>
          </h2>
          <p className="text-xl text-brand-gray max-w-3xl mx-auto">
            From concept to deployment, we deliver comprehensive digital solutions tailored to your business needs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={service.title}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group fade-in"
                data-testid={`service-card-${index}`}
              >
                <div className="w-16 h-16 bg-brand-blue rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-brand-gray leading-relaxed mb-6">
                  {service.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {service.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="bg-light-gray text-brand-gray px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
