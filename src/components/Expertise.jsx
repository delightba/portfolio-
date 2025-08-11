import React from "react";
import { motion } from "framer-motion";

const skills = [
  { name: "JavaScript (ES6+)", level: "Advanced" },
  { name: "React.js", level: "Advanced" },
  { name: "TypeScript", level: "Advanced" },
  { name: "Express.js", level: "Advanced" },
  { name: "Node.js", level: "Intermediate" },
  { name: "Tailwind CSS", level: "Advanced" },
  { name: "Bootsrap", level: "Intermediate" },
  { name: "Material UI", level: "Advanced" },
  { name: "MongoDB", level: "Advanced" },
  { name: "API Integration", level: "Advanced" },
  { name: "Git & GitHub", level: "Advanced" },

];

const Expertise = () => {
  return (
    <section id="expertise" className="min-h-screen bg-black text-white px-8 py-16">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-4xl font-bold mb-12 text-orange-400"
      >
        Expertise
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-6">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            className="p-4 bg-gray-900 rounded-lg shadow-lg border border-orange-400/20"
          >
            <h3 className="text-lg font-semibold">{skill.name}</h3>
            <p className="text-sm text-gray-400">{skill.level}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Expertise;
