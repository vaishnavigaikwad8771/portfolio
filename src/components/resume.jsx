function Resume() {
  return (
    <section className="p-10 bg-gray-50 text-center" id="resume">
      <h2 className="text-3xl font-bold">Resume</h2>
      <p className="mt-4 text-gray-600">
        Download my resume to know more about my skills and experience.
      </p>
      <a
        href="/resume.pdf"
        download
        className="inline-block mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700"
      >
        Download Resume
      </a>
    </section>
  );
}

export default Resume;