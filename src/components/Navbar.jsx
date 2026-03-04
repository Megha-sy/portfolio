import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="fixed w-full z-50 backdrop-blur-lg bg-white/5 border-b border-white/10">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-6">
        <h1 className="w-12 h-12 flex items-center justify-center rounded-full border border-purple-500 text-white font-bold">
  MS
</h1>        <div className="hidden md:flex gap-8 text-sm text-gray-300">
          <a href="#home">Home</a>
<a href="#about">About</a>
<a href="#services">Services</a>
<a href="#projects">Projects</a>
<a href="#skills">Skills</a>
<a href="#contact">Contact</a>
        </div>
      </div>
    </nav>
  );
}