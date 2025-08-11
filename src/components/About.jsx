import FadeInSection from "./FadeInSection";

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <FadeInSection className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
          About Me
        </h2>
        <p className="text-lg text-gray-600 leading-relaxed">
          I’m a passionate Full-Stack Developer with a strong focus on frontend
          development. My primary tools are JavaScript, React, and TypeScript, but I
          also work with backend technologies to deliver complete solutions.
          I love crafting responsive, user-friendly interfaces and building projects
          that solve real-world problems.
        </p>
      </FadeInSection>
    </section>
  );
}
