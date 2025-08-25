import { Code, Database, Palette, BarChart3, Globe } from "lucide-react";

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
          <div className="bg-white rounded-3xl p-12 shadow-xl border border-gray-100 relative overflow-hidden">
            {/* Full-Stack Visual Elements */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute top-8 left-8 w-16 h-16 border-2 border-brand-blue rounded-lg transform rotate-12"></div>
              <div className="absolute top-16 right-12 w-12 h-12 border-2 border-brand-blue rounded-full"></div>
              <div className="absolute bottom-12 left-16 w-20 h-20 border-2 border-brand-blue rounded-lg transform -rotate-6"></div>
              <div className="absolute bottom-8 right-8 w-14 h-14 border-2 border-brand-blue rounded-full"></div>
            </div>
            
            <div className="relative z-10 text-center">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Complete Full-Stack Technology</h3>
              <p className="text-brand-gray mb-12 max-w-2xl mx-auto">
                End-to-end development capabilities from frontend user interfaces to backend systems and cloud deployment
              </p>
              
              {/* Full-Stack Layers Visualization */}
              <div className="mb-12">
                <div className="flex justify-center items-center space-x-8 mb-8">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mb-3">
                      <Globe className="w-8 h-8 text-brand-blue" />
                    </div>
                    <div className="text-sm font-semibold text-gray-900">Frontend</div>
                  </div>
                  <div className="w-8 h-0.5 bg-brand-blue"></div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center mb-3">
                      <Database className="w-8 h-8 text-green-600" />
                    </div>
                    <div className="text-sm font-semibold text-gray-900">Backend</div>
                  </div>
                  <div className="w-8 h-0.5 bg-brand-blue"></div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-purple-100 rounded-xl flex items-center justify-center mb-3">
                      <Database className="w-8 h-8 text-purple-600" />
                    </div>
                    <div className="text-sm font-semibold text-gray-900">Database</div>
                  </div>
                </div>
              </div>
              
              <div className="grid md:grid-cols-3 gap-8 text-left">
                <div className="bg-light-gray rounded-2xl p-6">
                  <div className="flex items-center mb-4">
                    <Globe className="w-6 h-6 text-brand-blue mr-3" />
                    <h4 className="text-lg font-semibold text-gray-900">Frontend Layer</h4>
                  </div>
                  <div className="space-y-3">
                    <div className="bg-white text-gray-700 px-4 py-2 rounded-lg border border-gray-200 font-medium">React.js</div>
                    <div className="bg-white text-gray-700 px-4 py-2 rounded-lg border border-gray-200 font-medium">Vue.js</div>
                    <div className="bg-white text-gray-700 px-4 py-2 rounded-lg border border-gray-200 font-medium">TypeScript</div>
                  </div>
                </div>
                
                <div className="bg-light-gray rounded-2xl p-6">
                  <div className="flex items-center mb-4">
                    <Code className="w-6 h-6 text-green-600 mr-3" />
                    <h4 className="text-lg font-semibold text-gray-900">Backend Layer</h4>
                  </div>
                  <div className="space-y-3">
                    <div className="bg-white text-gray-700 px-4 py-2 rounded-lg border border-gray-200 font-medium">Node.js</div>
                    <div className="bg-white text-gray-700 px-4 py-2 rounded-lg border border-gray-200 font-medium">Python</div>
                    <div className="bg-white text-gray-700 px-4 py-2 rounded-lg border border-gray-200 font-medium">Express.js</div>
                  </div>
                </div>
                
                <div className="bg-light-gray rounded-2xl p-6">
                  <div className="flex items-center mb-4">
                    <Database className="w-6 h-6 text-purple-600 mr-3" />
                    <h4 className="text-lg font-semibold text-gray-900">Data & Cloud</h4>
                  </div>
                  <div className="space-y-3">
                    <div className="bg-white text-gray-700 px-4 py-2 rounded-lg border border-gray-200 font-medium">PostgreSQL</div>
                    <div className="bg-white text-gray-700 px-4 py-2 rounded-lg border border-gray-200 font-medium">MongoDB</div>
                    <div className="bg-white text-gray-700 px-4 py-2 rounded-lg border border-gray-200 font-medium">Docker</div>
                    <div className="bg-white text-gray-700 px-4 py-2 rounded-lg border border-gray-200 font-medium">AWS</div>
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