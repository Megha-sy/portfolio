import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaNodeJs,
  FaJava,
  FaGitAlt,
  FaGithub,
  FaBrain,
} from "react-icons/fa";

import {
  SiJavascript,
  SiTypescript,
  SiTailwindcss,
  SiBootstrap,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiFirebase,
  SiVercel,
  SiRender,
} from "react-icons/si";

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  // Fake loading effect
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const skills = [
    // Frontend
    { name: "HTML5", icon: FaHtml5, category: "Frontend" },
    { name: "CSS3", icon: FaCss3Alt, category: "Frontend" },
    { name: "JavaScript (ES6+)", icon: SiJavascript, category: "Frontend" },
    { name: "React.js", icon: FaReact, category: "Frontend" },
    { name: "Tailwind CSS", icon: SiTailwindcss, category: "Frontend" },
    { name: "Bootstrap", icon: SiBootstrap, category: "Frontend" },

    // Backend
    { name: "Node.js", icon: FaNodeJs, category: "Backend" },
    { name: "Express.js", icon: SiExpress, category: "Backend" },
    { name: "RESTful APIs", icon: SiJavascript, category: "Backend" },

    // Programming
    { name: "Java", icon: FaJava, category: "Programming" },
    { name: "C", icon: FaJava, category: "Programming" },

    // Database
    { name: "MongoDB", icon: SiMongodb, category: "Database" },
    { name: "MySQL", icon: SiMysql, category: "Database" },

    // Tools
    { name: "Git", icon: FaGitAlt, category: "Tools" },
    { name: "GitHub", icon: FaGithub, category: "Tools" },
    { name: "Vercel", icon: SiVercel, category: "Tools" },
    { name: "Render", icon: SiRender, category: "Tools" },
    { name: "Firebase", icon: SiFirebase, category: "Tools" },
    { name: "Genspark AI", icon: FaBrain, category: "Tools" },

    // Locked (Currently Learning)
    { name: "TypeScript", icon: SiTypescript, category: "Frontend", locked: true },
    { name: "Next.js", icon: SiJavascript, category: "Frontend", locked: true },
  ];

  const iconColors = {
    "HTML5": "text-orange-500",
    "CSS3": "text-blue-500",
    "JavaScript (ES6+)": "text-yellow-400",
    "React.js": "text-cyan-400",
    "Tailwind CSS": "text-sky-400",
    "Bootstrap": "text-purple-600",
    "TypeScript": "text-blue-600",
    "Node.js": "text-green-500",
    "Express.js": "text-gray-300",
    "RESTful APIs": "text-green-400",
    "Java": "text-red-500",
    "C": "text-blue-400",
    "MongoDB": "text-green-600",
    "MySQL": "text-blue-500",
    "PostgreSQL": "text-indigo-500",
    "Git": "text-orange-600",
    "GitHub": "text-white",
    "Vercel": "text-white",
    "Render": "text-purple-500",
    "Firebase": "text-yellow-500",
    "Next.js": "text-white",
    "Docker": "text-blue-400",
  };

  const categories = [
    "All",
    "Frontend",
    "Backend",
    "Programming",
    "Database",
    "Tools",
  ];

  const filteredSkills =
    activeCategory === "All"
      ? skills
      : skills.filter((skill) => skill.category === activeCategory);

  return (
    <section id="skills" className="py-24 px-6 bg-[#0f0f1b] text-white">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-4xl  font-extrabold mb-10 text-center bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 bg-clip-text text-transparent">
          Technical Skills
        </h2>

        {/* FILTER BUTTONS */}
        <div className="flex flex-wrap justify-center gap-4 mb-14">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full border transition ${
                activeCategory === cat
                  ? "bg-purple-600 border-purple-600"
                  : "border-white/20 hover:border-purple-500"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* SKILLS GRID */}
        <div className="grid sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">

          {/* LOADING SKELETON */}
          {loading &&
            Array.from({ length: 10 }).map((_, i) => (
              <div
                key={i}
                className="bg-[#1a1a2e] p-8 rounded-2xl border border-white/10 animate-pulse"
              >
                <div className="h-10 w-10 bg-white/20 rounded-full mx-auto mb-4"></div>
                <div className="h-4 bg-white/20 rounded w-20 mx-auto"></div>
              </div>
            ))}

          {/* REAL SKILLS */}
          {!loading &&
            filteredSkills.map((skill, index) => {
              const Icon = skill.icon;
              const isLocked = skill.locked;

              return (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  whileHover={!isLocked ? { scale: 1.05 } : {}}
                  className={`relative bg-[#1a1a2e] p-8 rounded-2xl border transition duration-300 text-center
                    ${
                      isLocked
                        ? "border-white/10 opacity-60 cursor-not-allowed"
                        : "border-white/10 hover:border-purple-500"
                    }`}
                >
                  {/* LOCK BADGE */}
                  {isLocked && (
                    <div className="absolute top-3 right-3 text-xs bg-purple-600 px-2 py-1 rounded-full">
                      🔒 Learning
                    </div>
                  )}

                  <Icon
                    className={`text-4xl mx-auto mb-4 ${
                      isLocked
                        ? "text-gray-500"
                        : iconColors[skill.name] || "text-purple-400"
                    }`}
                  />

                  <p
                    className={`text-sm font-medium ${
                      isLocked ? "text-gray-400" : ""
                    }`}
                  >
                    {skill.name}
                  </p>
                </motion.div>
              );
            })}
        </div>

      </div>
    </section>
  );
}