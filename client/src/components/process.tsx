import { CheckCircle } from "lucide-react";

export default function Process() {
  const steps = [
    {
      number: 1,
      title: "Discovery",
      description: "We understand your goals, analyze requirements, and define the project scope together.",
      tags: ["Research", "Planning"]
    },
    {
      number: 2,
      title: "Design",
      description: "Create wireframes, mockups, and prototypes to visualize the user experience and interface.",
      tags: ["Wireframes", "Prototyping"]
    },
    {
      number: 3,
      title: "Development",
      description: "Build robust, scalable solutions using modern technologies and best practices.",
      tags: ["Coding", "Testing"]
    },
    {
      number: 4,
      title: "Launch",
      description: "Deploy your solution and provide ongoing support to ensure optimal performance.",
      tags: ["Deployment", "Support"]
    }
  ];

  return (
    <section id="process" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-light-gray border border-border-gray rounded-full px-4 py-2 text-sm text-brand-blue font-semibold mb-6">
            <CheckCircle className="w-4 h-4" />
            Our Process
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6" data-testid="process-heading">
            How We <span className="text-brand-blue">Work</span>
          </h2>
          <p className="text-xl text-brand-gray max-w-3xl mx-auto">
            A proven methodology that ensures quality, transparency, and on-time delivery for every project.
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={step.number} className="relative group">
              <div className="bg-light-gray rounded-2xl p-8 text-center hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-gray-100 fade-in" data-testid={`process-step-${index}`}>
                <div className="w-16 h-16 bg-brand-blue rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-white font-bold text-xl">{step.number}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{step.title}</h3>
                <p className="text-brand-gray leading-relaxed mb-6">
                  {step.description}
                </p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {step.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-white text-brand-gray px-3 py-1 rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              {/* Connection Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-border-gray transform -translate-y-1/2"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
