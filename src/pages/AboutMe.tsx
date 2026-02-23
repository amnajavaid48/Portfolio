import { Info } from "lucide-react";

const AboutMe = () => {
  return (
    <section
      id="about"
      className="bg-black text-white px-6 md:px-20 py-20 relative"
    >
      {/* Background Glow Effect */}
      <div className="absolute inset-0 bg-linear-to-b from-yellow-500/5 to-transparent pointer-events-none"></div>

      <div className="relative z-10">
        {/* Heading */}
        <div className="flex items-center gap-3 mb-6">
          <Info
            className="text-yellow-500 bg-yellow-500/10 p-2 rounded-full"
            size={40}
            strokeWidth={2}
          />
          <h2 className="text-3xl md:text-4xl font-bold text-yellow-500">
            About Me
          </h2>
        </div>

        {/* Divider */}
        <div className="w-24 h-1 bg-yellow-500 mb-8 rounded-full"></div>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* Left Side Text */}
          <div className="space-y-5 text-gray-300 leading-relaxed">
            <p>
              I'm{" "}
              <span className="text-yellow-500 font-semibold">Amna Javaid</span>
              , a passionate Frontend Developer who loves building modern,
              responsive, and user-friendly web applications.
            </p>

            <p>
              I have hands-on experience with
              <span className="text-yellow-500">
                {" "}
                HTML, CSS, JavaScript, Tailwind CSS, and React JS
              </span>
              . I focus on writing clean code and creating smooth user
              experiences.
            </p>

            <p>
              I enjoy turning ideas into interactive digital products and
              continuously improving my skills to stay updated with modern
              technologies.
            </p>
          </div>

          {/* Right Side Card */}
          <div className="bg-white/5 backdrop-blur-md border border-yellow-500/20 p-8 rounded-2xl shadow-lg hover:shadow-yellow-500/10 transition duration-500">
            <h3 className="text-yellow-500 text-xl font-semibold mb-4">
              Quick Info
            </h3>

            <ul className="space-y-3 text-gray-300">
              <li>🎓 BSCS Student</li>
              <li>💻 Frontend Developer</li>
              <li>🚀 React Enthusiast</li>
              <li>✨ Clean Code & UI Focused</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
