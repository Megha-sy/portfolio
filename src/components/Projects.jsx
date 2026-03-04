import { useState } from "react";
import { Github, ExternalLink } from "lucide-react";

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Full Stack", "Frontend","AI-Assisted"];

  const projects = [
  // ================= FULL STACK =================
  {
    title: "GREENHIVE ",
    category: "Full Stack",
    subtitle:"Smart Plant Marketplace",
    description:
      "A full-stack MERN marketplace with AI-based plant disease detection, role-based dashboards, payments, and real-time tracking.",
    tech: ["React", "Node", "Express", "MongoDB", "JWT", "Razorpay", "Socket.IO", "AI"],
    github: "https://github.com/Megha-sy/GreenHive_Frontendapp",
    demo: "https://green-hive-frontendapp.vercel.app/",
  },
  {
    title: "Expense Tracker App",
    category: "Full Stack",
        subtitle:"Secure Expense Management",

    description:
      "Secure full-stack expense management system with JWT authentication, budget tracking, and dynamic dashboards.",
    tech: ["React", "Node", "Express", "MongoDB", "JWT"],
    github: "https://github.com/Megha-sy",
    demo: "https://expense-tracker-frontend-indol-eta.vercel.app/",
  },

  // ================= FRONTEND =================
  {
    title: "BookNest ",
    category: "Frontend",
    subtitle:"E-Commerce Frontend",
    description:
      "Responsive React-based bookstore with filtering, search, cart, and favorites using LocalStorage.",
    tech: ["React", "HTML", "CSS", "JavaScript", "LocalStorage"],
    github: "https://github.com/Megha-sy/Book-Nest",
    demo: "https://booknest-beige.vercel.app/",
  },
  {
    title: "Weather App",
    category: "Frontend",
    subtitle:"Real-Time Weather Dashboard",
    description:
      "Real-time weather application using API integration with dynamic UI updates and async handling.",
    tech: ["HTML", "CSS", "JavaScript", "OpenWeather API"],
    github: "https://github.com/Megha-sy/Weather-App",
    demo: "https://weatherapp-azure-one.vercel.app/",
  },
  {
    title: "REST Countries App",
    category: "Frontend",
    subtitle:"Country Information App",
    description:
      "Responsive app fetching and displaying country details using REST API integration and structured DOM manipulation.",
    tech: ["HTML", "CSS", "JavaScript", "REST API"],
    github: "#",
    demo: "#",
  },
  {
    title: "Netflix",
    category: "Frontend",
    subtitle:"Streaming Platform Clone",
    description:
      "Responsive UI replicating Netflix layout with structured component-based design.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/Megha-sy/Rest-Country-App",
    demo: "https://rest-country-app-nu.vercel.app/",
  },
  {
    title: "Swiggy",
    category: "Frontend",
    subtitle:"Food Delivery Platform Clone",
    description:
      "Pixel-perfect Swiggy homepage replica using semantic HTML, Flexbox, and CSS Grid.",
    tech: ["HTML", "CSS"],
    github: "https://github.com/Megha-sy/swiggy-clone",
    demo: "https://swiggy-clone-five.vercel.app/",
  },

  // ================= AI ASSISTED =================
  {
    title: "R-Cash Wallet UI",
    category: "AI-Assisted",
    subtitle:"Responsive Fintech Wallet Dashboard",
    description:
      "Responsive fintech wallet dashboard built using AI-assisted UI/UX workflows.",
    tech: ["GenSpark AI", "HTML", "CSS", "JavaScript"],
    github: "#",
    demo: "#",
  },
  {
    title: "Ramad Bridge – Company Website",
    category: "AI-Assisted",
      subtitle:"Corporate Website Interface",
    description:
      "Corporate website interface built with structured layouts and AI-assisted development.",
    tech: ["GenSpark AI", "HTML", "CSS", "JavaScript"],
    github: "#",
    demo: "#",
  },
  {
    title: "NextGen",
    category: "AI-Assisted",
    subtitle:"Online Learning Platform",
    description:
      "Online learning platform with parent & student modules including exams, quizzes, and tracking.",
    tech: ["Firebase Studio"],
    github: "https://github.com/Megha-sy/Nextgen",
    demo: "#",
  },
  {
    title: "Project Central",
    category: "AI-Assisted",
    subtitle:"Employee Management",
    description:
      "Role-based employee project management system with task tracking and audit logs.",
    tech: ["Firebase Studio"],
    github: "https://github.com/Megha-sy/Project-Central",
    demo: "https://projectcentral.vercel.app/",
  },
  {
    title: "Birooha Foundation ",
    category: "AI-Assisted",
    subtitle:"Donation Management System",
    description:
      "Donation platform supporting one-time & recurring contributions with tracking and receipt generation.",
    tech: ["Firebase Studio"],
    github: "https://github.com/Megha-sy/Birooha-Foundation",
    demo: "https://birooha.vercel.app/",
  },
];

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      className="min-h-screen py-24 px-6 bg-[#0f172a] text-white"
    >
      <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 bg-clip-text text-transparent">
        Projects
      </h2>

      {/* Category Buttons */}
      <div className="flex justify-center gap-4 mb-12 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-full border transition ${
              activeCategory === cat
                ? "bg-purple-600 border-transparent"
                : "border-gray-600 text-gray-300 hover:border-purple-500"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {filteredProjects.map((project) => (
          <div
            key={project.title}
            className="rounded-3xl overflow-hidden border border-cyan-500/30 bg-[#111827] hover:border-cyan-400 transition duration-300 group"
          >
            {/* Top Preview Section */}
            <div className="h-52 bg-gradient-to-b from-cyan-700 to-blue-900 flex items-center justify-center text-xl font-semibold mb-2">
                {project.title}
            </div>

            {/* Content */}
            <div className="p-6">
              {/* Tech Badges */}
              <div className="flex gap-3 flex-wrap mb-4">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-xs rounded-full border border-cyan-400 text-cyan-400"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* subTitle */}
<h3 className="text-xl font-semibold mb-2 tracking-wide bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 bg-clip-text text-transparent">
               {project.subtitle}
              </h3>

              {/* Description */}
              <p className="text-gray-400 text-sm mb-6">
                {project.description}
              </p>

              {/* Links */}
              <div className="flex justify-between items-center text-sm">
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="text-cyan-400 hover:underline flex items-center gap-1"
                >
                  Live Demo →
                </a>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-gray-400 hover:text-white flex items-center gap-2"
                >
                  <Github size={16} />
                  GitHub
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}