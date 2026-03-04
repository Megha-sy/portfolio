import { motion } from "framer-motion";

export default function Services() {
  const services = [
    {
      title: "MERN Stack Developer",
      desc: "Building end-to-end full-stack web applications using MongoDB, Express.js, React.js, and Node.js with seamless frontend–backend integration.",
    },
   {
  title: "Front-End Developer",
  desc: "Building responsive, interactive, and visually appealing user interfaces using HTML, CSS, JavaScript, React.js, and modern UI frameworks.",
},
    {
      title: "React Developer",
      desc: "Creating responsive, dynamic, and user-friendly interfaces using modern React concepts including hooks, state management, and reusable components.",
    },
    {
      title: "Backend Developer",
      desc: "Designing secure backend systems, REST APIs, and database solutions using Node.js, Express.js, and MongoDB/MySQL.",
    },
    {
  title: "AI-Assisted Developer",
  desc: "Leveraging AI tools and intelligent workflows to accelerate development, automate repetitive tasks, and enhance productivity using modern AI-powered platforms.",
},
{
  title: "Prompt Engineer",
  desc: "Designing structured and optimized prompts to generate accurate, efficient, and high-quality outputs from AI models for development, automation, and problem-solving.",
},
  ];

  return (
    <section id="services" className="min-h-screen py-20 px-6 bg-[#0f0f1b] text-white">
      
    <h2 className="text-4xl  font-extrabold leading-tight mb-8 text-center">
    <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 bg-clip-text text-transparent ">
        What I Do
        </span>
      </h2>

     <div className="grid md:grid-cols-2 gap-8 max-w-7xl mx-auto">
  {services.map((service, index) => (
    <motion.div
      key={service.title}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.2, duration: 0.6 }}
      viewport={{ once: true }}
      className="bg-white/5 backdrop-blur-lg p-6 rounded-xl border border-white/10 hover:border-purple-500 hover:-translate-y-2 transition duration-300 shadow-md hover:shadow-purple-600/20"
    >
      <h3 className="text-lg font-semibold mb-3 text-purple-400">
        {service.title}
      </h3>
      <p className="text-gray-400 text-sm leading-snug">
        {service.desc}
      </p>
    </motion.div>
  ))}
</div>
    </section>
  );
}