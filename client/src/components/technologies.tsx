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

        {/* Additional Tech Stack Visual */}
        <div className="mt-20 bg-light-gray rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">Complete Technology Stack</h3>
          <div className="flex flex-wrap justify-center gap-4 text-sm font-medium text-brand-gray">
            <span className="bg-white px-4 py-2 rounded-lg">React.js</span>
            <span className="bg-white px-4 py-2 rounded-lg">Vue.js</span>
            <span className="bg-white px-4 py-2 rounded-lg">TypeScript</span>
            <span className="bg-white px-4 py-2 rounded-lg">Node.js</span>
            <span className="bg-white px-4 py-2 rounded-lg">Python</span>
            <span className="bg-white px-4 py-2 rounded-lg">PostgreSQL</span>
            <span className="bg-white px-4 py-2 rounded-lg">MongoDB</span>
            <span className="bg-white px-4 py-2 rounded-lg">Docker</span>
            <span className="bg-white px-4 py-2 rounded-lg">AWS</span>
            <span className="bg-white px-4 py-2 rounded-lg">TensorFlow</span>
            <span className="bg-white px-4 py-2 rounded-lg">AI/ML</span>
          </div>
        </div>
      </div>
    </section>
  );
}