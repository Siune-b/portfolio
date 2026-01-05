import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Portfolio() {
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [positions, setPositions] = useState([
    { x: 0, y: 0 }, // purple
    { x: 0, y: 0 }, // pink
    { x: 0, y: 0 }, // blue
  ]);

  const projects = [
    {
      title: "CSV Automation",
      description:
        "Python automation tool for processing, cleaning, and transforming CSV files efficiently.",
      github: "https://github.com/Siune-b/csv-automation",
    },
    {
      title: "Web Scraper",
      description:
        "Automated web scraping system for extracting structured data from websites.",
      github: "https://github.com/Siune-b/web-scraper",
    },
    {
      title: "Form Filler",
      description:
        "Automation script that fills and submits online forms programmatically.",
      github: "https://github.com/Siune-b/form-filler",
    },
    {
      title: "Email Automation",
      description:
        "Python-based email automation for sending, scheduling, and managing messages.",
      github: "https://github.com/Siune-b/email-automation",
    },
  ];

  useEffect(() => {
    const handleMouseMove = (e) => {
      setCursor({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);

    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Smooth trailing effect
  useEffect(() => {
    const animation = setInterval(() => {
      setPositions((prev) => {
        const newPos = [...prev];
        newPos[0] = {
          x: newPos[0].x + (cursor.x - newPos[0].x) * 0.15,
          y: newPos[0].y + (cursor.y - newPos[0].y) * 0.15,
        };
        newPos[1] = {
          x: newPos[1].x + (newPos[0].x - newPos[1].x) * 0.15,
          y: newPos[1].y + (newPos[0].y - newPos[1].y) * 0.15,
        };
        newPos[2] = {
          x: newPos[2].x + (newPos[1].x - newPos[2].x) * 0.15,
          y: newPos[2].y + (newPos[1].y - newPos[2].y) * 0.15,
        };
        return newPos;
      });
    }, 16); // ~60fps
    return () => clearInterval(animation);
  }, [cursor]);

  return (
    <div className="min-h-screen bg-[#f5f5f7] text-[#1d1d1f] font-sans relative overflow-hidden">
      {/* Trailing blobs */}
      <div
        className="pointer-events-none fixed w-40 h-40 rounded-full bg-purple-400 opacity-30 blur-3xl"
        style={{
          transform: `translate(${positions[0].x - 80}px, ${positions[0].y - 80}px)`,
          transition: "transform 0.05s linear",
        }}
      />
      <div
        className="pointer-events-none fixed w-36 h-36 rounded-full bg-pink-400 opacity-25 blur-3xl"
        style={{
          transform: `translate(${positions[1].x - 72}px, ${positions[1].y - 72}px)`,
          transition: "transform 0.05s linear",
        }}
      />
      <div
        className="pointer-events-none fixed w-32 h-32 rounded-full bg-blue-400 opacity-20 blur-3xl"
        style={{
          transform: `translate(${positions[2].x - 64}px, ${positions[2].y - 64}px)`,
          transition: "transform 0.05s linear",
        }}
      />

      {/* HERO */}
      <section className="max-w-6xl mx-auto px-6 pt-28 pb-32 grid md:grid-cols-2 gap-16 items-center relative z-10">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl font-semibold leading-tight"
          >
            Siune
            <br />
            <span className="text-[#6e6e73] text-5xl">
              Data Science & Automation
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-8 text-[#6e6e73] text-lg max-w-xl"
          >
            Focused on Python automation, data processing, and practical tooling.
            I build clean, reliable systems that save time.
          </motion.p>

          <motion.ul
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-10 space-y-3 text-base"
          >
            <li>• Python · Automation</li>
            <li>• Web scraping & data pipelines</li>
            <li>• CSV, forms & email systems</li>
          </motion.ul>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex justify-center"
        >
          <motion.img
            src="/avatar.png"
            alt="Siune avatar"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="w-72 h-72 object-contain drop-shadow-2xl"
          />
        </motion.div>
      </section>

      {/* PROJECTS */}
      <section className="max-w-6xl mx-auto px-6 py-32 relative z-10">
        <h2 className="text-4xl font-semibold mb-16">Projects</h2>
        <div className="grid md:grid-cols-2 gap-12">
          {projects.map((project, index) => (
            <motion.a
              key={index}
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="block p-10 rounded-3xl bg-white border border-[#e5e5ea]
                         hover:shadow-xl hover:scale-[1.02]
                         transition-all duration-300"
            >
              <h3 className="text-2xl font-medium mb-4">{project.title}</h3>
              <p className="text-[#6e6e73] text-lg leading-relaxed">{project.description}</p>
              <span className="inline-block mt-8 text-base font-medium">View on GitHub →</span>
            </motion.a>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="max-w-6xl mx-auto px-6 py-32 relative z-10">
        <h2 className="text-4xl font-semibold mb-8">Contact</h2>
        <p className="text-[#6e6e73] text-lg max-w-xl mb-10">
          Open to automation work, technical collaborations, and freelance projects.
        </p>
        <a
          href="mailto:your@email.com"
          className="inline-block px-10 py-5 rounded-full bg-[#1d1d1f] text-white text-lg font-medium"
        >
          Email me
        </a>
      </section>

      {/* FOOTER */}
      <footer className="text-center text-[#6e6e73] text-sm py-12 border-t border-[#e5e5ea] relative z-10">
        © {new Date().getFullYear()} Siune
      </footer>
    </div>
  );
}
