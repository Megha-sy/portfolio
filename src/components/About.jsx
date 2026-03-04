export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen py-24 px-6 bg-[#0f172a] text-white"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-start">

        {/* LEFT SIDE */}
        <div>
          <h2 className="text-4xl md:text-5xl font-bold mb-10 bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 bg-clip-text text-transparent">
            About Me
          </h2>

          <p className="text-gray-400 leading-relaxed text-lg text-justify">
            MERN Stack Developer with a Bachelor of Computer Applications and six months 
            of experience delivering live client projects during intensive professional 
            training. Possess a strong foundation in software development, web development, 
            frontend and backend development, with a passion for building responsive and 
            scalable web applications. Results-driven React Developer specializing in 
            full-stack web application development using React.js, Node.js, Express.js, 
            and MongoDB. Successfully built and integrated RESTful APIs, ensuring seamless 
            frontend–backend connectivity and real-time user interactions. Dedicated to 
            delivering efficient, user-centric, and scalable digital solutions. Skilled in 
            prompt engineering and AI-driven development using Firebase Studio and GenSpark 
            AI to boost productivity and workflow efficiency.
          </p>
        </div>

        {/* RIGHT SIDE CARDS */}
        <div className="grid sm:grid-cols-2 gap-8">

          {/* Card 1 */}
          <div className="rounded-3xl border border-cyan-500/20 bg-[#111827] p-8 hover:border-cyan-400 transition duration-300 group">
            <h3 className="text-lg font-semibold mb-4 text-purple-400">
              MERN Stack Training
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Technodot Academy, Kinfra, Calicut. Completed intensive
              training in MongoDB, Express.js, React.js, and Node.js.
              Worked on live client projects at Febno Technologies.
            </p>
          </div>

          {/* Card 2 */}
          <div className="rounded-3xl border border-cyan-500/20 bg-[#111827] p-8 hover:border-cyan-400 transition duration-300 group">
            <h3 className="text-lg font-semibold mb-4 text-pink-400">
              Python & Django Internship
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Academic Intern – RISS Technologies, Calicut.
              Developed backend functionalities and implemented project modules.
            </p>
          </div>

          {/* Card 3 */}
          <div className="rounded-3xl border border-cyan-500/20 bg-[#111827] p-8 hover:border-cyan-400 transition duration-300 group">
            <h3 className="text-lg font-semibold mb-4 text-indigo-400">
              Flutter Development
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Built Flutter-based mobile application focusing on responsive UI
              and application logic.
            </p>
          </div>

          {/* Card 4 */}
          <div className="rounded-3xl border border-cyan-500/20 bg-[#111827] p-8 hover:border-cyan-400 transition duration-300 group">
            <h3 className="text-lg font-semibold mb-4 text-green-400">
              Education
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              BCA – St. Mary's College, Puthanangadi | 
              University of Calicut 
              <br /><br />
              Higher Secondary – (Bio-Science) <br />
              St. Mary’s School, Pariyapuram
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}