const projects = [
  {
    title: "Nama Project 1",
    description: "Deskripsi singkat tentang project ini, apa fungsinya, dan tantangan yang diselesaikan.",
    tech: ["HTML", "CSS", "JavaScript"],
    link: "#",
  },
  {
    title: "Nama Project 2",
    description: "Deskripsi singkat tentang project ini, apa fungsinya, dan tantangan yang diselesaikan.",
    tech: ["HTML", "CSS", "JavaScript"],
    link: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 max-w-4xl mx-auto">
      <p className="text-sm text-gray-400 mb-2 tracking-widest uppercase">
        Karya
      </p>
      <h2 className="text-3xl md:text-4xl font-bold mb-10">
        Project yang pernah <span className="gradient-text">dibangun</span>
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <a key={project.title} href={project.link} className="block p-6 rounded-xl border border-white/10 bg-white/5 hover:border-violet-500/50 transition">
            <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
            <p className="text-gray-400 text-sm mb-4">{project.description}</p>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="text-xs px-3 py-1 rounded-full bg-white/10 text-gray-300">
                  {t}
                </span>
              ))}
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}