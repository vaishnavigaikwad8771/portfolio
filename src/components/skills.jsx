function Skills() {
  const skills = ["React", "JavaScript", "TailwindCSS", "MySQL", "Git", "Node.js"];

  return (
    <section className="p-10 bg-white" id="skills">
      <h2 className="text-3xl font-bold text-center">Skills</h2>
      <div className="flex flex-wrap justify-center gap-4 mt-6">
        {skills.map((skill, i) => (
          <span
            key={i}
            className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full shadow"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}

export default Skills;