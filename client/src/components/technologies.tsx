import { Code, Database, Palette, BarChart3 } from "lucide-react";

export default function Technologies() {
  const techCategories = [
    {
      icon: Code,
      title: "Frontend",
      technologies: ["REACT", "VUE.JS", "TYPESCRIPT", "NEXT.JS", "TAILWIND CSS"]
    },
    {
      icon: Database, 
      title: "Backend",
      technologies: ["NODE.JS", "PYTHON", "POSTGRESQL", "MONGODB", "AWS"]
    },
    {
      icon: Palette,
      title: "Design",
      technologies: ["FIGMA", "ADOBE CREATIVE SUITE", "FRAMER", "SKETCH", "PRINCIPLE"]
    },
    {
      icon: BarChart3,
      title: "Analytics",
      technologies: ["GOOGLE ANALYTICS", "MIXPANEL", "HOTJAR", "A/B TESTING", "SEO"]
    }
  ];

  return (
    <section id="technologies" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-light-gray border border-border-gray rounded-full px-4 py-2 text-sm text-brand-blue font-semibold mb-6">
            <Code className="w-4 h-4" />
            Technologies We Use
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6" data-testid="technologies-heading">
            Modern Tools and Frameworks<br />
            <span className="text-brand-blue">for Exceptional Results</span>
          </h2>
          <p className="text-xl text-brand-gray max-w-3xl mx-auto">
            We leverage the latest technologies and industry-leading tools to build scalable, high-performance solutions.
          </p>
        </div>

        {/* Technologies Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {techCategories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <div
                key={category.title}
                className="bg-light-gray rounded-2xl p-8 hover:bg-white hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group border border-transparent hover:border-gray-100"
                data-testid={`tech-category-${index}`}
              >
                <div className="w-16 h-16 bg-brand-blue rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">{category.title}</h3>
                <div className="space-y-3">
                  {category.technologies.map((tech) => (
                    <div
                      key={tech}
                      className="text-brand-gray font-medium text-sm tracking-wide"
                    >
                      {tech}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Complete Tech Stack */}
        <div className="mt-20">
          <div className="bg-gradient-to-br from-brand-blue to-blue-700 rounded-3xl p-12 text-center relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-10 left-10 w-20 h-20 border border-white rounded-full"></div>
              <div className="absolute top-32 right-16 w-16 h-16 border border-white rounded-full"></div>
              <div className="absolute bottom-16 left-20 w-12 h-12 border border-white rounded-full"></div>
              <div className="absolute bottom-20 right-10 w-24 h-24 border border-white rounded-full"></div>
            </div>
            
            <div className="relative z-10">
              <h3 className="text-3xl font-bold text-white mb-4">Complete Technology Stack</h3>
              <p className="text-blue-100 mb-12 max-w-2xl mx-auto">
                Powerful technologies we use to build exceptional digital solutions
              </p>
              
              <div className="grid md:grid-cols-3 gap-8">
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-white mb-4">Frontend</h4>
                  <div className="space-y-3">
                    <span className="block bg-white/20 backdrop-blur-sm text-white px-4 py-3 rounded-xl border border-white/30 hover:bg-white/30 transition-colors duration-200">React.js</span>
                    <span className="block bg-white/20 backdrop-blur-sm text-white px-4 py-3 rounded-xl border border-white/30 hover:bg-white/30 transition-colors duration-200">Vue.js</span>
                    <span className="block bg-white/20 backdrop-blur-sm text-white px-4 py-3 rounded-xl border border-white/30 hover:bg-white/30 transition-colors duration-200">TypeScript</span>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-white mb-4">Backend</h4>
                  <div className="space-y-3">
                    <span className="block bg-white/20 backdrop-blur-sm text-white px-4 py-3 rounded-xl border border-white/30 hover:bg-white/30 transition-colors duration-200">Node.js</span>
                    <span className="block bg-white/20 backdrop-blur-sm text-white px-4 py-3 rounded-xl border border-white/30 hover:bg-white/30 transition-colors duration-200">Python</span>
                    <span className="block bg-white/20 backdrop-blur-sm text-white px-4 py-3 rounded-xl border border-white/30 hover:bg-white/30 transition-colors duration-200">Express.js</span>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-white mb-4">Database & Cloud</h4>
                  <div className="space-y-3">
                    <span className="block bg-white/20 backdrop-blur-sm text-white px-4 py-3 rounded-xl border border-white/30 hover:bg-white/30 transition-colors duration-200">PostgreSQL</span>
                    <span className="block bg-white/20 backdrop-blur-sm text-white px-4 py-3 rounded-xl border border-white/30 hover:bg-white/30 transition-colors duration-200">MongoDB</span>
                    <span className="block bg-white/20 backdrop-blur-sm text-white px-4 py-3 rounded-xl border border-white/30 hover:bg-white/30 transition-colors duration-200">Docker</span>
                    <span className="block bg-white/20 backdrop-blur-sm text-white px-4 py-3 rounded-xl border border-white/30 hover:bg-white/30 transition-colors duration-200">AWS</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}