import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";

export default function Home() {
  const roles = [
    "MERN Stack Developer",
    "Full Stack Engineer",
    "Frontend Developer",
    "React Developer",
    "AI-Assisted Developer",
    "Prompt Engineer",
  ];

  const [currentRole, setCurrentRole] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 2500); // smoother timing
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center px-6 pt-24 text-white bg-[#0f0f1b]"
    >
      {/* HERO CONTENT */}
      <div className="max-w-7xl mx-auto my-0 grid md:grid-cols-2 gap-2 items-center w-full">

        {/* LEFT SIDE */}
        <div className="space-y-8 pl-0 md:pl-12 pt-0 md:pt-0">

          <p className="text-gray-400 text-lg tracking-wide">
            Hello, I'm
          </p>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Megha Surendran
          </h1>

          <div className="text-2xl md:text-3xl font-semibold leading-relaxed min-h-[40px]">
            And I'm a{" "}
            <motion.span
              key={currentRole}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-purple-400"
            >
              {roles[currentRole]}
            </motion.span>
          </div>

          <p className="text-gray-400 max-w-lg leading-relaxed">
            Passionate about building scalable web applications,
            modern UI/UX experiences, and AI-powered digital solutions.
          </p>

          <div className="flex flex-wrap gap-6">
            <a
              href="/Megha_Surendran_CV.pdf"
              download
              className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl hover:scale-105 transition duration-300"
            >
              Download CV
            </a>

            <a
              href="#contact"
              className="px-8 py-3 border border-purple-500 rounded-xl hover:bg-purple-600 transition duration-300"
            >
              Contact Me
            </a>
          </div>

        </div>

  {/* RIGHT SIDE IMAGE */}
<div className="flex justify-center items-center relative">

  {/* Glow Background */}
  <div className="absolute w-96 h-96 bg-emerald-500/20 blur-3xl rounded-full"></div>

  <motion.div
    // animate={{ y: [0, -12, 0] }}
    // transition={{ duration: 4, repeat: Infinity }}
    className="relative"
  >
    {/* Hexagon Shape */}
    <div className="w-120 h-140 pt-8 ">
      
      <img
        src="/profile.png"
        alt="Profile"
        className="w-full h-140 object-cover clip-reactangle "
      />

    </div>
  </motion.div>
</div>
      </div>

      {/* FULL WIDTH STATS SECTION */}
      <div className="mt-5 border-t border-white/10 pt-0 w-full">
        <div className="grid grid-cols-2 md:grid-cols-4 text-center">

          {[
            { number: "10+", label: "Projects Built" },
            { number: "6", label: "Months Professional Training" },
            { number: "3+", label: "Live Client Projects" },
            { number: "20+", label: "GitHub Repositories" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="py-10 border-r border-white/10 last:border-r-0"
            >
              <h3 className="text-4xl font-bold text-purple-400">
                {stat.number}
              </h3>
              <p className="text-gray-400 text-sm mt-2 tracking-wide">
                {stat.label}
              </p>
            </motion.div>
          ))}

        </div>
      </div>

    </section>
  );
}