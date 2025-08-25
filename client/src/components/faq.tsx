import { useState } from "react";
import { Plus, Minus, HelpCircle } from "lucide-react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "How long does a typical project take?",
      answer: "Most projects take between 4-12 weeks depending on complexity and scope. Here's a typical breakdown:\n\n• Discovery & Strategy: 1-2 weeks\n• Design Phase: 2-4 weeks\n• Development: 3-6 weeks\n• Testing & Launch: 1 week\n\nWe provide detailed timelines during our initial consultation."
    },
    {
      question: "What's included in your design process?",
      answer: "Our comprehensive design process includes:\n\n• User research and competitor analysis\n• Wireframing and information architecture\n• High-fidelity mockups and prototypes\n• Design system creation\n• Responsive design for all devices\n• Usability testing and iterations\n\nWe ensure every design decision is backed by data and user needs."
    },
    {
      question: "Do you offer ongoing support after launch?",
      answer: "Yes, we provide comprehensive post-launch support including:\n\n• Technical support and bug fixes\n• Content updates and maintenance\n• Performance monitoring and optimization\n• Security updates and backups\n• Analytics reporting and insights\n• Feature enhancements and scaling\n\nWe offer flexible maintenance packages to suit your needs."
    },
    {
      question: "What's your pricing structure?",
      answer: "Our pricing is project-based and depends on several factors:\n\n• Project complexity and scope\n• Timeline requirements\n• Required features and integrations\n• Ongoing support needs\n\nWe provide transparent, fixed-price quotes after our discovery phase. No hidden fees, and we work within your budget to deliver maximum value."
    },
    {
      question: "What full-stack technologies do you specialize in?",
      answer: "We specialize in a comprehensive range of full-stack technologies:\n\n• Frontend: React, Vue.js, Next.js, TypeScript\n• Backend: Node.js, Express.js, Python, Flask\n• Databases: PostgreSQL, MongoDB, MySQL\n• Cloud: AWS, Docker, Kubernetes\n• DevOps: CI/CD, Automated Testing, Deployment\n• Mobile: React Native, Flutter\n\nOur team has hands-on experience building scalable, high-performance web applications from frontend to backend."
    },
    {
      question: "Do you work with startups or only established companies?",
      answer: "We work with businesses of all sizes, from early-stage startups to established enterprises. Our flexible approach allows us to:\n\n• Adapt our process to your budget and timeline\n• Provide strategic guidance for product development\n• Scale solutions as your business grows\n• Offer equity partnerships for promising startups\n\nWe're passionate about helping innovative ideas come to life."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-light-gray">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-white border border-border-gray rounded-full px-4 py-2 text-sm text-brand-blue font-semibold mb-6">
            <HelpCircle className="w-4 h-4" />
            FAQ
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6" data-testid="faq-heading">
            Frequently Asked <span className="text-brand-blue">Questions</span>
          </h2>
          <p className="text-xl text-brand-gray max-w-2xl mx-auto">
            Everything you need to know about working with SparkBubble
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300"
              data-testid={`faq-item-${index}`}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
                data-testid={`faq-question-${index}`}
              >
                <h3 className="text-lg font-semibold text-gray-900 pr-4">
                  {faq.question}
                </h3>
                <div className="flex-shrink-0">
                  {openIndex === index ? (
                    <Minus className="w-6 h-6 text-brand-blue" />
                  ) : (
                    <Plus className="w-6 h-6 text-brand-gray" />
                  )}
                </div>
              </button>
              
              {openIndex === index && (
                <div className="px-8 pb-6">
                  <div className="text-brand-gray leading-relaxed whitespace-pre-line" data-testid={`faq-answer-${index}`}>
                    {faq.answer}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Still have questions?
            </h3>
            <p className="text-brand-gray mb-6">
              Can't find the answer you're looking for? We'd love to chat about your project.
            </p>
            <button
              onClick={() => {
                const contactSection = document.getElementById("contact");
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="bg-brand-blue text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200"
              data-testid="faq-contact-button"
            >
              Get in Touch
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}