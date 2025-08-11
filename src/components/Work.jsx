import React from "react";
import { motion } from "framer-motion";

const projects = [
  { title: "Portfolio Website", description: "Personal portfolio built with React + Tailwind.", link: "#" },
  { title: "E-Commerce App", description: "Fullstack MERN e-commerce platform.", link: "#" },
  { title: "Chat App", description: "Realtime chat app using Socket.io.", link: "#" },
];

const Work = () => {
  return (
    <section id="work" className="min-h-screen bg-gray-950 text-white px-8 py-16">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-4xl font-bold mb-12 text-orange-400"
      >
        Work
      </motion.h2>

      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
            viewport={{ once: true }}
            className="bg-gray-900 p-6 rounded-lg shadow-lg border border-orange-400/20 hover:scale-105 transition-transform"
          >
            <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
            <p className="text-sm text-gray-400 mb-4">{project.description}</p>
            <a
              href={project.link}
              className="text-orange-400 hover:underline text-sm"
            >
              View Project →
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Work;
