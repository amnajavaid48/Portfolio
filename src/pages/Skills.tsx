import { Code2, Info, Layout, Palette } from "lucide-react";

const skillsData = [
  {
    title: "Frontend Development",
    icon: Code2,
    items: ["HTML", "CSS", "JavaScript", "React JS", "Tailwind CSS"],
  },
  {
    title: "UI & Responsive Design",
    icon: Layout,
    items: [
      "Mobile First Design",
      "Responsive Layouts",
      "Flexbox & Grid",
      "Modern UI Components",
      "Cross-Browser Compatibility",
    ],
  },
  {
    title: "Tools & Others",
    icon: Palette,
    items: [
      "Git & GitHub",
      "API Integration",
      "Debugging",
      "Clean Code Practices",
      "Problem Solving",
    ],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="bg-black text-white px-6 md:px-20 py-20">
      {/* Heading */}
      <div className="flex items-center gap-3 mb-6">
        <Info
          className="text-yellow-500 bg-yellow-500/10 p-2 rounded-full"
          size={40}
          strokeWidth={2}
        />
        <h2 className="text-3xl md:text-4xl font-bold text-yellow-500">
          My SKills
        </h2>
      </div>

      {/* Divider */}
      <div className="w-24 h-1 bg-yellow-500 mb-8 rounded-full"></div>

      {/* Skills Grid */}
      <div className="grid md:grid-cols-3 gap-8">
        {skillsData.map((skill, index) => {
          const Icon = skill.icon;

          return (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-md border border-yellow-500/20 
              p-8 rounded-2xl transition duration-500 
              hover:shadow-lg hover:shadow-yellow-500/10"
            >
              <Icon className="text-yellow-500 mb-4" size={40} />

              <h3 className="text-xl font-semibold text-yellow-500 mb-4">
                {skill.title}
              </h3>

              <ul className="space-y-2 text-gray-300">
                {skill.items.map((item, i) => (
                  <li key={i} className="hover:text-yellow-400 transition">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Skills;
