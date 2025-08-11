import FadeInSection from "./FadeInSection";

export default function Projects() {
  const projects = [ /* same as before */ ];

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <FadeInSection className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
          Projects
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <FadeInSection
              key={index}
              className="bg-white rounded-lg shadow hover:shadow-lg transition p-6 flex flex-col"
            >
              <h3 className="text-xl font-semibold text-indigo-600 mb-2">
                {project.title}
              </h3>
              <p className="text-gray-600 flex-grow">{project.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((t, i) => (
                  <span
                    key={i}
                    className="bg-indigo-100 text-indigo-600 text-sm px-3 py-1 rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-block bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition text-center"
              >
                View Project
              </a>
            </FadeInSection>
          ))}
        </div>
      </FadeInSection>
    </section>
  );
}
