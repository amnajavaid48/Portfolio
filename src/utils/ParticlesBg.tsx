import { useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadFull } from "tsparticles";

const ParticlesBg = () => {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadFull(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  const options = {
    background: {
      color: {
        value: "#000000", // Dark background jo image mein hai
      },
    },
    fpsLimit: 120,
    interactivity: {
      events: {
        onClick: { enable: true, mode: "push" },
        onHover: {
          enable: true,
          // mode: "grab", // Mouse le jane par lines connect hongi
        },
      },
      modes: {
        grab: {
          distance: 200,
          links: { opacity: 0.5 },
        },
      },
    },
    particles: {
      color: { value: "#ffffff" }, // White dots
      links: {
        color: "#ffffff", // White lines
        distance: 200, // Lines kitni door tak connect hon
        enable: true, // YE ZAROORI HAI: Isse lines nazar aayengi
        opacity: 0.2, // Lines ko halka rakhne ke liye
        width: 1,
      },
      move: {
        enable: true,
        speed: 1, // Slow and smooth movement
        direction: "none",
        outModes: { default: "out" },
      },
      number: {
        density: { enable: true, area: 800 },
        value: 200, // Dots ki tadad
      },
      opacity: {
        value: 0.4, // Dots ko halka rakhne ke liye
      },
      shape: { type: "circle" },
      size: { value: { min: 1, max: 2 } },
    },
    detectRetina: true,
    fullScreen: { enable: false, zIndex: -1 },
  };
  return init ? <Particles id="tsparticles" options={options} /> : null;
};

export default ParticlesBg;
