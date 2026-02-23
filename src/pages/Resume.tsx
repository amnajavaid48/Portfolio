import { Download, GraduationCap, Briefcase, Info } from "lucide-react";

const educationData = [
  {
    degree: "BS Computer Science",
    institute: "NFC Institute",
    duration: "2021 - 2025",
    extra: "CGPA: 3.67",
  },
  {
    degree: "FSC (Pre-Engineering)",
    institute: "Admire College",
  },
];

const experienceData = [
  {
    role: "Frontend Developer Intern",
    company: "Sparkosol",
    description:
      "Worked on responsive web applications, improved UI components, and enhanced debugging & problem-solving skills.",
  },
];

const cardStyle = "bg-white/5 border border-yellow-500/20 p-6 rounded-xl";

const Resume = () => {
  return (
    <section id="resume" className="bg-black text-white px-6 md:px-20 py-20">
      {/* Heading */}
      <div className="flex items-center gap-3 mb-6">
        <Info
          className="text-yellow-500 bg-yellow-500/10 p-2 rounded-full"
          size={40}
          strokeWidth={2}
        />
        <h2 className="text-3xl md:text-4xl font-bold text-yellow-500">
          Resume
        </h2>
      </div>

      {/* Divider */}
      <div className="w-24 h-1 bg-yellow-500 mb-8 rounded-full"></div>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Education */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <GraduationCap className="text-yellow-500" size={28} />
            <h3 className="text-2xl font-semibold text-yellow-500">
              Education
            </h3>
          </div>

          <div className="space-y-6">
            {educationData.map((edu, index) => (
              <div key={index} className={cardStyle}>
                <h4 className="font-semibold text-lg">{edu.degree}</h4>
                <p className="text-gray-400">
                  {edu.institute}
                  {edu.duration && ` | ${edu.duration}`}
                </p>
                {edu.extra && <p className="text-gray-400">{edu.extra}</p>}
              </div>
            ))}
          </div>
        </div>

        {/* Experience */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <Briefcase className="text-yellow-500" size={28} />
            <h3 className="text-2xl font-semibold text-yellow-500">
              Experience
            </h3>
          </div>

          <div className="space-y-6">
            {experienceData.map((exp, index) => (
              <div key={index} className={cardStyle}>
                <h4 className="font-semibold text-lg">{exp.role}</h4>
                <p className="text-gray-400">{exp.company}</p>
                <p className="text-gray-400 mt-2">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Download Button */}
      <div className="mt-16 text-center">
        <a
          href="/CV-2.pdf"
          download
          className="inline-flex items-center gap-2 bg-yellow-500 text-black px-8 py-3 rounded-full font-semibold hover:bg-yellow-400 transition"
        >
          <Download size={20} />
          Download Resume
        </a>
      </div>
    </section>
  );
};

export default Resume;
