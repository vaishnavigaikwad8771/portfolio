import { motion } from "framer-motion";

const projects = [
  {
    title: "Movie Search App",
    desc: "Search movies using an API with React.",
    link: "#",
  },
  {
    title: "Furniture Shop Management System",
    desc: "BCA project managing inventory & billing.",
    link: "#",
  },
  {
    title: "Portfolio Website",
    desc: "Responsive portfolio built with React & Tailwind.",
    link: "#",
  },
];

function Projects() {
  return (
    <section className="p-10 bg-gray-50" id="projects">
      <h2 className="text-3xl font-bold text-center">Projects</h2>
      <div className="grid md:grid-cols-3 gap-6 mt-6">
        {projects.map((p, i) => (
          <motion.div
            key={i}
            className="p-5 bg-white rounded-2xl shadow hover:shadow-xl transition"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="font-semibold text-xl">{p.title}</h3>
            <p className="text-gray-600 mt-2">{p.desc}</p>
            <a
              href={p.link}
              className="inline-block mt-4 text-blue-600 hover:underline"
            >
              View Project →
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Projects;