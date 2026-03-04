import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";

export default function App() {
  return (
    <div className="bg-[#0f0f1b] text-white scroll-smooth">
      
      <Navbar />

      <Home />
      <About />
      <Services />
      <Projects />
      <Skills />
      <Contact />

    </div>
  );
}