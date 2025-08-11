import React from "react";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section id="contact" className="min-h-screen bg-gray-950 text-white px-8 py-16">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-4xl font-bold mb-12 text-orange-400"
      >
        Contact
      </motion.h2>

      <form className="max-w-lg mx-auto space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-3 rounded bg-gray-900 border border-orange-400/20 focus:outline-none"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-3 rounded bg-gray-900 border border-orange-400/20 focus:outline-none"
        />
        <textarea
          placeholder="Your Message"
          rows="4"
          className="w-full p-3 rounded bg-gray-900 border border-orange-400/20 focus:outline-none"
        ></textarea>
        <button className="bg-orange-400 text-black px-6 py-3 rounded font-semibold hover:bg-orange-500 transition-colors">
          Send Message
        </button>
      </form>
    </section>
  );
};

export default Contact;
