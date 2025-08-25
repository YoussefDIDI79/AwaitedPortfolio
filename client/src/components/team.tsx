import { Users, Star, Award } from "lucide-react";

export default function Team() {
  const teamMembers = [
    {
      name: "Youssef Didi",
      role: "System Administrator & Network Engineer",
      specialization: "AI Integration Specialist",
      description: "Expert in system administration, network infrastructure, and AI-powered solutions. Building robust, scalable systems for modern enterprises.",
      skills: ["System Administration", "Network Security", "AI Integration", "Full Stack Development"],
      experience: "1+",
      projects: "15+",
      technologies: "15+",
      status: "Available"
    },
    {
      name: "Taha Elatoui", 
      role: "Full Stack JavaScript Developer",
      specialization: "Backend Architecture Expert & AI Engineer",
      description: "Specialized in building scalable web applications, robust backend systems, and AI-powered solutions. Expert in performance optimization and system architecture.",
      skills: ["JavaScript/Node.js", "Backend Architecture", "AI & Machine Learning", "System Scaling"],
      experience: "1+",
      projects: "15+", 
      technologies: "15+",
      status: "Available"
    },
    {
      name: "Abdelmoiz Azlani",
      role: "Data Engineering Specialist",
      specialization: "Machine Learning Engineer & AI Integration Expert", 
      description: "Transforming raw data into actionable insights through advanced ML algorithms and AI solutions. Building intelligent systems that drive business value.",
      skills: ["Data Engineering", "Machine Learning", "AI & Deep Learning", "Full Stack Development"],
      experience: "1+",
      projects: "15+",
      technologies: "15+", 
      status: "Available"
    },
    {
      name: "Ilias Naoui",
      role: "Data Engineering Enthusiast",
      specialization: "ETL Specialist & Big Data Solutions Developer",
      description: "Passionate about data engineering, implementing efficient ETL processes, and leveraging Big Data technologies with cloud-native solutions for scalable data pipelines.",
      skills: ["ETL & Data Pipelines", "Big Data Technologies", "Cloud Solutions", "Full Stack Development"],
      experience: "1+", 
      projects: "15+",
      technologies: "15+",
      status: "Available"
    }
  ];

  return (
    <section id="team" className="py-24 bg-light-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-white border border-border-gray rounded-full px-4 py-2 text-sm text-brand-blue font-semibold mb-6">
            <Users className="w-4 h-4" />
            Meet Our Team
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6" data-testid="team-heading">
            Experts in AI, Machine Learning,<br />
            <span className="text-brand-blue">and Full-Stack Development</span>
          </h2>
          <p className="text-xl text-brand-gray max-w-3xl mx-auto">
            We are a team of AI & Full-Stack developers passionate about innovation. Specializing in AI, Machine Learning, and modern web technologies to create intelligent digital solutions.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={member.name}
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group"
              data-testid={`team-member-${index}`}
            >
              {/* Status Badge */}
              <div className="flex items-center justify-between mb-6">
                <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  {member.status}
                </div>
              </div>

              {/* Member Info */}
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{member.name}</h3>
                <div className="text-brand-blue font-semibold mb-1">{member.role}</div>
                <div className="text-brand-gray font-medium mb-4">{member.specialization}</div>
                <p className="text-brand-gray leading-relaxed">
                  {member.description}
                </p>
              </div>

              {/* Skills */}
              <div className="mb-6">
                <div className="flex flex-wrap gap-2">
                  {member.skills.map((skill) => (
                    <span
                      key={skill}
                      className="bg-light-gray text-brand-gray px-3 py-2 rounded-lg text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-100">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">{member.experience}</div>
                  <div className="text-xs text-brand-gray font-medium">YEARS EXPERIENCE</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">{member.projects}</div>
                  <div className="text-xs text-brand-gray font-medium">PROJECTS DELIVERED</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">{member.technologies}</div>
                  <div className="text-xs text-brand-gray font-medium">TECHNOLOGIES MASTERED</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}