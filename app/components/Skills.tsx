const skills = [
  { name: "HTML", level: "Familiar" },
  { name: "CSS", level: "Familiar" },
  { name: "JavaScript", level: "Familiar" },
  { name: "React", level: "Sedang dipelajari" },
  { name: "Next.js", level: "Sedang dipelajari" },
  { name: "Tailwind CSS", level: "Sedang dipelajari" },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 max-w-4xl mx-auto">
      <p className="text-sm text-gray-400 mb-2 tracking-widest uppercase">
        Kemampuan
      </p>
      <h2 className="text-3xl md:text-4xl font-bold mb-4">
        Skill yang sedang <span className="gradient-text">dibangun</span>
      </h2>
      <p className="text-gray-400 mb-10 max-w-2xl">
        Saya percaya belajar terbaik itu lewat praktik langsung — termasuk
        website ini sendiri, yang saya bangun sambil belajar Next.js dari nol.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="p-5 rounded-xl border border-white/10 bg-white/5 hover:border-violet-500/50 transition"
          >
            <p className="font-semibold mb-1">{skill.name}</p>
            <p className="text-sm text-gray-400">{skill.level}</p>
          </div>
        ))}
      </div>
    </section>
  );
}