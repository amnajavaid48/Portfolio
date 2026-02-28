import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Everbloom Admin Panel",
    description:
      "A secure and scalable admin dashboard built with Supabase authentication and real-time database integration. Implements role-based access control, dynamic data management, analytics overview and protected routes with session handling.",
    tech: ["React", "Tailwind CSS", "Supabase"],
    video: "/public/everbloom.mp4",
  },
  {
    title: "Car Configurator Website",
    description:
      "An interactive car customization website developed during my early learning phase in web development. This project was built using HTML, CSS, and JavaScript, allowing users to explore and customize car options such as colors, features, and accessories with dynamic price updates. It demonstrates my understanding of core frontend concepts, DOM manipulation, and responsive design.",
    tech: ["HTML", "CSS", "JavaScript"],
    video: "/Car.mp4",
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
    <section id="portfolio" className="bg-[#0a0a0a] text-white py-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-16 flex flex-col items-center text-center">
          <div className="flex items-center gap-2 mb-4">
            <span className="h-px w-8 bg-yellow-500"></span>
            <span className="text-yellow-500 uppercase tracking-widest text-sm font-bold">
              Showcase
            </span>
            <span className="h-px w-8 bg-yellow-500"></span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black italic">
            FEATURED PROJECTS
          </h2>
        </div>

        {/* Projects */}
        <div className="flex flex-col gap-24">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`flex flex-col ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              } gap-10 items-center`}
            >
              {/* Media Side */}
              <div className="w-full md:w-1/2 group relative">
                <div className="absolute -inset-1 bg-yellow-500 rounded-lg blur opacity-20 group-hover:opacity-40 transition"></div>

                <div className="relative overflow-hidden rounded-lg bg-gray-900 aspect-video shadow-xl">
                  {project.video ? (
                    <video
                      src={project.video}
                      controls
                      className="w-full h-full  rounded-lg"
                    />
                  ) : (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover grayscale hover:grayscale-0 hover:scale-105 transition-all duration-500"
                    />
                  )}
                </div>
              </div>

              {/* Content Side */}
              <div className="w-full md:w-1/2 space-y-5">
                <span className="text-yellow-500 font-mono text-xl">
                  0{index + 1}.
                </span>

                <h3 className="text-3xl font-bold tracking-tight">
                  {project.title}
                </h3>

                <p className="text-gray-400 leading-relaxed text-lg">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-3">
                  {project.tech.map((t, i) => (
                    <span
                      key={i}
                      className="border border-white/10 px-3 py-1 text-xs text-gray-300 uppercase"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex gap-6 pt-4">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-yellow-500 hover:text-white transition"
                    >
                      <ExternalLink size={20} />
                      <span className="font-bold uppercase text-sm tracking-wider">
                        Live View
                      </span>
                    </a>
                  )}

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-gray-400 hover:text-white transition"
                    >
                      <Github size={20} />
                      <span className="font-bold uppercase text-sm tracking-wider">
                        Source
                      </span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
