import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  const navItems = [
    { name: "Home", id: "home" },
    { name: "Expertise", id: "expertise" },
    { name: "Work", id: "work" },
    { name: "Experience", id: "experience" },
    // { name: "About", id: "about" },
    // { name: "Projects", id: "projects" },
    { name: "Contact", id: "contact" },
  ];

  return (
    <section
      id="home"
      className="relative h-screen bg-cover bg-center"
      style={{ backgroundImage: "url('/bg.png')" }}
    >
      {/* Navbar */}
      <nav className="absolute top-0 left-0 w-full flex justify-between items-center p-6 text-white z-10">
        <h1 className="text-5xl font-bold text-orange-400 tracking-wider">
          Samuel Agboola
        </h1>
        <ul className="flex gap-6 text-sm uppercase font-light">
          {navItems.map((item, i) => (
            <motion.li
              key={i}
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: i * 0.15 }}
              className="hover:text-orange-400 cursor-pointer"
            >
              <a href={`#${item.id}`} className="scroll-smooth">
                {item.name}
              </a>
            </motion.li>
          ))}
        </ul>
      </nav>

      {/* Centered Intro Text */}
      <div className="flex flex-col items-center justify-center h-full text-center text-white px-4">
        <motion.h1
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-7xl font-extrabold"
        >
          SAMUEL AGBOOLA
        </motion.h1>
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-lg md:text-xl text-orange-400 mt-4"
        >
          Fullstack Developer (Frontend Focus: React, TypeScript)
        </motion.p>
      </div>

      {/* Floating Profile Card */}
      <motion.div
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="absolute top-20 right-8 bg-black/80 p-6 rounded-2xl flex flex-col items-center shadow-xl border border-orange-400 w-56"
      >
        <img
          src="/my-photo.jpg"
          alt="Profile"
          className="w-32 h-32 rounded-full border-4 border-orange-400 object-cover shadow-lg"
        />
        <h3 className="text-white mt-3 text-lg font-bold">Samuel Agboola</h3>
        <p className="text-gray-300 text-sm">Frontend Engineer</p>
      </motion.div>
    </section>
  );
};

export default Hero;
