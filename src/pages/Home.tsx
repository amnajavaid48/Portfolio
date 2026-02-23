
import ParticlesBg from "@/utils/ParticlesBg";
import { Download } from "lucide-react";

const Home = () => {
  return (
    <section
      id="home"
      className="relative w-full h-screen flex justify-center items-center bg-black overflow-hidden"
    >
      {/* 1. Background Layer: Particles */}
      <div className="absolute inset-0 z-0">
        <ParticlesBg />
      </div>
      <div className="relative z-10 flex flex-col items-center gap-6 px-4 text-center">
        {/* Intro Text */}
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white">
          Hello, I'm <span className="text-yellow-500">Amna Javaid.</span>
        </h1>

        {/* Sub-heading */}
        <p className="text-xl md:text-3xl font-light text-gray-400 tracking-[0.2em] uppercase">
          FrontEnd Developer
        </p>

        {/* Buttons Container */}
        <div className="flex flex-wrap justify-center gap-5 mt-4">
          <a
            href="#contact"
            className="border-yellow-500 text-yellow-500 bg-transparent hover:bg-yellow-500
             hover:text-black transition-all px-3 py-3 rounded-md text-lg cursor-pointer border-2 font-bold uppercase tracking-widest"
          >
            Hire Me
          </a>

          <a
            href="CV-2.pdf"
            className="flex items-center gap-5 bg-yellow-500 text-black hover:bg-yellow-600 transition-all 
             cursor-pointer rounded-md px-3 text-lg font-bold  uppercase tracking-widest"
          >
            <Download size={20} />
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
};

export default Home;
