import { motion } from "framer-motion";

function About() {
  return (
    <section className="p-10 bg-white text-center" id="about">
      <motion
        className="w-40 h-40 rounded-full mx-auto shadow-lg"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
      />
      <motion.h1
        className="text-3xl font-bold mt-5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        Hi, I’m vaishnavi 👋
      </motion.h1>
      <p className="text-gray-600 mt-3 max-w-xl mx-auto">
        I’m a BBA Computer Application student passionate about building
        interactive web apps with React, JavaScript, and modern technologies.
      </p>
    </section>
  );
}

export default About;