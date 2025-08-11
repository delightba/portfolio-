export default function Home() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gray-50 pt-20"
    >
      <div className="text-center px-6">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
          Hi, I’m Samuel
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-8">
          Full-Stack Developer (Frontend Focus) | JavaScript • React • TypeScript
        </p>
        <a
          href="#projects"
          className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition"
        >
          View My Work
        </a>
      </div>
    </section>
  );
}
