import { BrowserRouter, Routes, Route } from "react-router-dom";
import DataAnalytics from "./pages/DataAnalytics";
import Navbar from "./components/Navbar";
import Development from "./pages/Development";
import AIML from "./pages/AIML";
import Footer from "./components/Footer";

import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";

function Placeholder({ title }) {
  return (
    <div className="min-h-screen pt-32 container-custom">
      <h1 className="text-4xl font-bold gradient-text">
        {title}
      </h1>

      <p className="text-gray-400 mt-4">
        This page is under development.
      </p>
    </div>
  );
}

function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* Homepage */}
        <Route path="/" element={<Home />} />

        {/* Data Analytics */}
        <Route
  path="/projects/data-analytics"
  element={<DataAnalytics />}
/>

        {/* AI & Machine Learning */}
        <Route
  path="/projects/ai-ml"
  element={<AIML />}
/>

        {/* Software Development */}
        <Route
  path="/projects/development"
  element={<Development />}
/>
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;