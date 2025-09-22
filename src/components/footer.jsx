function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-6 text-center mt-10">
      <p>&copy; {new Date().getFullYear()} MyPortfolio. All rights reserved.</p>
      <p className="mt-2">
        Built with ❤️ using <span className="text-blue-400">React & Tailwind</span>
      </p>
    </footer>
  );
}

export default Footer;