import { Zap, CheckCircle, MessageSquare, TrendingUp, Users, DollarSign, Star } from "lucide-react";

export default function About() {
  const reasons = [
    {
      icon: Zap,
      title: "Fast Delivery",
      description: "We deliver projects on time without compromising quality, using agile methodologies and efficient workflows."
    },
    {
      icon: CheckCircle,
      title: "Quality Assured",
      description: "Rigorous testing, code reviews, and quality assurance processes ensure your project meets the highest standards."
    },
    {
      icon: MessageSquare,
      title: "24/7 Support",
      description: "Continuous support and maintenance to keep your applications running smoothly and up-to-date."
    },
    {
      icon: TrendingUp,
      title: "Scalable Solutions",
      description: "Future-proof architectures that grow with your business and adapt to changing requirements."
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Experienced developers, designers, and project managers dedicated to bringing your vision to life."
    },
    {
      icon: DollarSign,
      title: "Fair Pricing",
      description: "Transparent, competitive pricing with no hidden costs. Get maximum value for your investment."
    }
  ];

  return (
    <section id="about" className="py-24 bg-light-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-white border border-border-gray rounded-full px-4 py-2 text-sm text-brand-blue font-semibold mb-6">
            <Star className="w-4 h-4" />
            Why Choose Us
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6" data-testid="about-heading">
            What Makes Us <span className="text-brand-blue">Different</span>
          </h2>
          <p className="text-xl text-brand-gray max-w-3xl mx-auto">
            Experience, expertise, and commitment to excellence in every project we undertake.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => {
            const IconComponent = reason.icon;
            return (
              <div
                key={reason.title}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group fade-in"
                data-testid={`reason-card-${index}`}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-brand-blue to-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{reason.title}</h3>
                <p className="text-brand-gray leading-relaxed">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
