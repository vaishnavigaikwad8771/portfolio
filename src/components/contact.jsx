function Contact() {
  return (
    <section className="p-10 bg-white text-center" id="contact">
      <h2 className="text-3xl font-bold">Contact Me</h2>
      <p className="text-gray-600 mt-2">
        Feel free to reach out for collaborations or just a friendly hello 👋
      </p>
      <form className="max-w-md mx-auto mt-6 space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-3 border rounded-lg"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-3 border rounded-lg"
        />
        <textarea
          placeholder="Your Message"
          className="w-full p-3 border rounded-lg"
          rows="4"
        ></textarea>
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg shadow hover:bg-blue-700"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}

export default Contact;