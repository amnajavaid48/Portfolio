import { ExternalLink, Github, Info } from "lucide-react";

const projects = [
  {
    title: "Resume Filtering System",
    description:
      "A React-based web application that filters CVs based on job criteria and suggests matching opportunities.",
    tech: ["React", "Tailwind", "JavaScript"],
    image: "/projects/resume.png",
    live: "#",
    github: "#",
  },
  {
    title: "Hotel Booking System",
    description:
      "A web-based hotel booking management system with authentication and booking functionality.",
    tech: ["React", "PHP", "MySQL"],
    image: "/projects/hotel.png",
    live: "#",
    github: "#",
  },
  {
    title: "Personal Portfolio",
    description:
      "A modern responsive developer portfolio built using React and Tailwind CSS.",
    tech: ["React", "Tailwind"],
    image: "/projects/portfolio.png",
    live: "#",
    github: "#",
  },
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="bg-black text-white px-6 md:px-20 py-20">
      {/* Heading */}
      <div className="flex items-center gap-3 mb-6">
        <Info
          className="text-yellow-500 bg-yellow-500/10 p-2 rounded-full"
          size={40}
        />
        <h2 className="text-3xl md:text-4xl font-bold text-yellow-500">
          My Projects
        </h2>
      </div>

      {/* Divider */}
      <div className="w-24 h-1 bg-yellow-500 mb-12 rounded-full"></div>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div
            key={index}
            className="group bg-white/5 border border-yellow-500/20 
            rounded-xl overflow-hidden hover:border-yellow-500 
            transition duration-300 hover:scale-[1.02]"
          >
            {/* Project Image */}
            <div className="h-48 bg-gray-800 overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
              />
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="text-xl font-semibold text-yellow-500 mb-3">
                {project.title}
              </h3>

              <p className="text-gray-400 text-sm mb-4">
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-5">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="text-xs px-3 py-1 bg-yellow-500/10 
                    text-yellow-400 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Buttons */}
              <div className="flex gap-3">
                <a
                  href={project.live}
                  className="flex items-center gap-2 px-4 py-2 text-sm 
                  bg-yellow-500 text-black rounded-lg 
                  hover:bg-yellow-400 transition"
                >
                  <ExternalLink size={16} />
                  Live Demo
                </a>

                <a
                  href={project.github}
                  className="flex items-center gap-2 px-4 py-2 text-sm 
                  border border-yellow-500 text-yellow-500 rounded-lg 
                  hover:bg-yellow-500 hover:text-black transition"
                >
                  <Github size={16} />
                  Code
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
