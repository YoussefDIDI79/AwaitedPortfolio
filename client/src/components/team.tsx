import { Users, Star, Award } from "lucide-react";

export default function Team() {
  const teamMembers = [
    {
      name: "Youssef Didi",
      role: "System Administrator & Network Engineer",
      specialization: "Backend Infrastructure Specialist",
      description: "Expert in system administration, network infrastructure, and scalable backend solutions. Building robust, secure systems for modern web applications.",
      skills: ["System Administration", "Network Security", "Backend Infrastructure", "Full Stack Development"],
      experience: "1+",
      projects: "15+",
      technologies: "15+",
      status: "Available",
      photo: "/images/ydidi.jpg"
    },
    {
      name: "Taha Elatoui", 
      role: "Full Stack JavaScript Developer",
      specialization: "Backend Architecture Expert & System Architect",
      description: "Specialized in building scalable web applications, robust backend systems, and modern frontend interfaces. Expert in performance optimization and system architecture.",
      skills: ["JavaScript/Node.js", "Backend Architecture", "Frontend Development", "System Scaling"],
      experience: "1+",
      projects: "15+", 
      technologies: "15+",
      status: "Available",
      photo: "/images/taha.jpg"
    },
    {
      name: "Abdelmoiz Azlani",
      role: "Full Stack Developer",
      specialization: "Data Management & Backend Development Expert", 
      description: "Specialized in building data-driven applications, robust backend systems, and efficient data processing solutions. Expert in database optimization and system integration.",
      skills: ["Full Stack Development", "Data Management", "Backend Systems", "Database Optimization"],
      experience: "1+",
      projects: "15+",
      technologies: "15+", 
      status: "Available",
      photo: "/images/abd.jpg"
    },
    {
      name: "Ilias Naoui",
      role: "Backend Developer",
      specialization: "Data Processing & Cloud Solutions Developer",
      description: "Passionate about backend development, implementing efficient data processing systems, and leveraging cloud technologies for scalable web application architectures.",
      skills: ["Backend Development", "Data Processing", "Cloud Solutions", "Full Stack Development"],
      experience: "1+", 
      projects: "15+",
      technologies: "15+",
      status: "Available",
      photo: "/images/iiil.jpg"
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
            Expert <span className="text-brand-blue">Full-Stack</span><br />
            Development Team
          </h2>
          <p className="text-xl text-brand-gray max-w-3xl mx-auto">
            We are a team of experienced Full-Stack developers passionate about creating exceptional digital solutions using modern web technologies and best practices.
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
              {/* Profile Photo and Status */}
              <div className="flex items-start gap-4 mb-6">
                <div className="flex-shrink-0">
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="w-20 h-20 rounded-2xl object-cover border-2 border-gray-100"
                  />
                </div>
                <div className="flex-grow">
                  <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold mb-3">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    {member.status}
                  </div>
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