import { ArrowRight, ExternalLink } from "lucide-react";

export default function Portfolio() {
  const projects = [
    {
      title: "SourireCare Healthcare Platform",
      category: "HEALTHCARE",
      description: "Comprehensive healthcare platform connecting patients with care providers through telemedicine and appointment management.",
      year: "2024",
      metric: "300% ↑ User Engagement",
      technologies: ["React", "Node.js", "PostgreSQL"],
      image: "healthcare-bg"
    },
    {
      title: "BoxMedia Digital Agency",
      category: "DIGITAL AGENCY", 
      description: "Interactive digital agency portfolio featuring immersive storytelling and cutting-edge animations.",
      year: "2024",
      metric: "150% ↑ Conversion Rate",
      technologies: ["Vue.js", "GSAP", "Three.js"],
      image: "agency-bg"
    },
    {
      title: "FinanceCore Banking Dashboard",
      category: "FINTECH",
      description: "Advanced banking dashboard featuring real-time analytics, transaction management, and financial insights.",
      year: "2024", 
      metric: "40% ↓ Processing Time",
      technologies: ["React", "D3.js", "Express"],
      image: "finance-bg"
    },
    {
      title: "EcoLogistics Supply Chain",
      category: "LOGISTICS",
      description: "Sustainable supply chain management platform optimizing delivery routes and reducing carbon footprint.",
      year: "2023",
      metric: "25% ↓ Carbon Emissions", 
      technologies: ["Next.js", "Python", "MongoDB"],
      image: "logistics-bg"
    },
    {
      title: "HealthTech Medical IoT",
      category: "HEALTHTECH",
      description: "Advanced IoT medical device monitoring system providing real-time health data and alerts.",
      year: "2023",
      metric: "60% ↑ Patient Monitoring",
      technologies: ["React Native", "IoT", "AWS"],
      image: "medical-bg"
    },
    {
      title: "RetailMax E-commerce Platform", 
      category: "E-COMMERCE",
      description: "Next-generation e-commerce platform with personalized shopping experiences and AI-powered recommendations.",
      year: "2024",
      metric: "200% ↑ Sales Growth",
      technologies: ["Vue.js", "Shopify", "Stripe"],
      image: "ecommerce-bg"
    }
  ];

  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-light-gray border border-border-gray rounded-full px-4 py-2 text-sm text-brand-blue font-semibold mb-6">
            <ExternalLink className="w-4 h-4" />
            Our Work
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6" data-testid="portfolio-heading">
            Digital Experiences That <span className="text-brand-blue">Drive Results</span>
          </h2>
          <p className="text-xl text-brand-gray max-w-3xl mx-auto">
            Explore our complete portfolio of innovative solutions across healthcare, fintech, e-commerce, and more.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group"
              data-testid={`project-card-${index}`}
            >
              {/* Project Image/Background */}
              <div className={`h-48 bg-gradient-to-br ${
                project.image === 'healthcare-bg' ? 'from-blue-500 to-cyan-400' :
                project.image === 'agency-bg' ? 'from-purple-500 to-pink-400' :
                project.image === 'finance-bg' ? 'from-green-500 to-emerald-400' :
                project.image === 'logistics-bg' ? 'from-orange-500 to-red-400' :
                project.image === 'medical-bg' ? 'from-teal-500 to-blue-400' :
                'from-indigo-500 to-purple-400'
              } relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black bg-opacity-20"></div>
                <div className="absolute top-4 left-4 bg-white bg-opacity-90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-gray-800">
                  {project.category}
                </div>
                <div className="absolute top-4 right-4 bg-white bg-opacity-90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-gray-800">
                  {project.year}
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{project.title}</h3>
                <p className="text-brand-gray leading-relaxed mb-4">
                  {project.description}
                </p>
                
                {/* Metric */}
                <div className="bg-light-gray rounded-lg p-3 mb-4">
                  <div className="text-brand-blue font-bold text-sm">{project.metric}</div>
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* View Project Button */}
                <button className="w-full bg-brand-blue text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200 group-hover:shadow-lg inline-flex items-center justify-center gap-2">
                  View Project
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View All Projects Button */}
        <div className="text-center mt-12">
          <button className="border-2 border-brand-blue text-brand-blue px-8 py-4 rounded-xl text-lg font-semibold hover:bg-brand-blue hover:text-white transition-all duration-200 hover:shadow-xl hover:-translate-y-1">
            View All Projects
          </button>
        </div>
      </div>
    </section>
  );
}