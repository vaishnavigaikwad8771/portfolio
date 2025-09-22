import { lazy, Suspense } from "react";
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import './App.css';

const About = lazy(() => import("./components/about"));
const Projects = lazy(() => import("./components/project"));
const Skills = lazy(() => import("./components/skills"));
const Resume = lazy(() => import("./components/resume"));
const Contact = lazy(() => import("./components/contact"));

function App() {
  return (
    <div className="bg-gray-100 text-gray-900">
      <Navbar />
      <Suspense fallback={<p className="text-center p-10">Loading...</p>}>
        <About />
        <Projects />
        <Skills />
        <Resume />
        <Contact />
      </Suspense>
      <Footer />
    </div>
  );
}

export default App;