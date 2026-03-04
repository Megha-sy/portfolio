import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { Github, Linkedin, Mail, X } from "lucide-react";

export default function Contact() {
  const formRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const sendEmail = async (e) => {
    e.preventDefault();

    try {
      await emailjs.sendForm(
        "service_z4745lr",
        "template_o06t9kn",
        formRef.current,
        "DZNtO6XzcBYf6HNcR"
      );

      formRef.current.reset();
      setIsSuccess(true);

      setTimeout(() => {
        setIsSuccess(false);
        setIsOpen(false);
      }, 2500);

    } catch (error) {
      console.error("Email Error:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  const inputStyle =
    "w-full p-3 rounded-lg bg-[#141427] border border-white/10 focus:border-purple-500 outline-none transition";

  return (
    <section
      id="contact"
      className="py-8 px- bg-[#141427] text-white text-center"
    >
      <div className="max-w-3xl mx-auto">
        
        {/* Title */}
        <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 bg-clip-text text-transparent">
          Contact Me
        </h2>

        <p className="text-gray-400 mb-3">
          I’m actively seeking entry-level opportunities where I can contribute,
          learn, and grow as a developer.
        </p>

        <p className="text-gray-500 mb-3">
          📍 Kerala, India | Open to Remote & Relocation
        </p>

        <p className="text-gray-400 mb-6">
          📧{" "}
          <a
            href="mailto:mt.megha123@gmail.com"
            className="hover:text-purple-400 transition underline"
          >
            mt.megha123@gmail.com
          </a>
        </p>

        {/* Open Modal Button */}
        <button
          onClick={() => setIsOpen(true)}
          className="px-8 py-3 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 hover:scale-105 transition duration-300"
        >
          Send Message
        </button>

        {/* Social Links */}
        <div className="flex justify-center gap-8 mt-10 text-gray-400">
          <a
            href="https://github.com/Megha-sy"
            target="_blank"
            rel="noreferrer"
            className="hover:text-purple-400 transition"
          >
            <Github />
          </a>

          <a
            href="https://linkedin.com/in/megha-surendran-muthanayil"
            target="_blank"
            rel="noreferrer"
            className="hover:text-purple-400 transition"
          >
            <Linkedin />
          </a>

          <a
            href="mailto:mt.megha123@gmail.com"
            className="hover:text-purple-400 transition"
          >
            <Mail />
          </a>
        </div>
      </div>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50">
          <div className="bg-[#1a1a2e] w-full max-w-md p-8 rounded-2xl relative animate-fadeIn">

            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            {isSuccess ? (
              <div className="text-center py-10 animate-scaleIn">
                <div className="text-green-400 text-5xl mb-4">✓</div>
                <p className="text-lg font-medium">
                  Message Sent Successfully!
                </p>
              </div>
            ) : (
              <>
                <h3 className="text-2xl font-semibold mb-6 text-center">
                  Send a Message
                </h3>

                <form
                  ref={formRef}
                  onSubmit={sendEmail}
                  className="space-y-5"
                >
                  <input
                    type="text"
                    name="user_name"
                    placeholder="Your Name"
                    required
                    className={inputStyle}
                  />

                  <input
                    type="email"
                    name="user_email"
                    placeholder="Your Email"
                    required
                    className={inputStyle}
                  />

                  <textarea
                    name="message"
                    rows="4"
                    placeholder="Your Message"
                    required
                    className={inputStyle}
                  />

                  <button
                    type="submit"
                    className="w-full py-3 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 hover:scale-105 transition"
                  >
                    Send Message
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}