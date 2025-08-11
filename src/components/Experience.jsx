import React from "react";
import { motion } from "framer-motion";

const jobs = [
  { company: "TechCorp", role: "Frontend Developer", period: "2022 - Present", desc: "Built scalable React components and improved UI/UX." },
  { company: "CodeBase", role: "Fullstack Developer", period: "2020 - 2022", desc: "Worked on REST APIs, authentication, and frontend integration." },
];

const Experience = () => {
  return (
    <section id="experience" className="min-h-screen bg-black text-white px-8 py-16">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-4xl font-bold mb-12 text-orange-400"
      >
        Experience
      </motion.h2>

      <div className="space-y-6">
        {jobs.map((job, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.15 }}
            viewport={{ once: true }}
            className="p-6 bg-gray-900 rounded-lg border border-orange-400/20"
          >
            <h3 className="text-lg font-semibold">{job.role} @ {job.company}</h3>
            <p className="text-sm text-gray-400">{job.period}</p>
            <p className="text-gray-300 mt-2">{job.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
