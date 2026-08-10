import { HashRouter, Routes, Route } from "react-router-dom";
import "./App.css";

import Navbar from "./components/Navbar";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Testimonials from "./components/Testimonials";
import Certifications from "./components/Certifications";
import Achievements from "./components/Achievements";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import PhilosophyPage from "./pages/PhilosophyPage";

function Home() {
  return (
    <div className="app">
      <Navbar />
      <About />
      {/* <Hero /> */}
      <Skills />
      <Projects />
      <Testimonials />
      <Experience />
      <Certifications />
      <Achievements />
      <Education />
      <Contact />
      <Footer />
    </div>
  );
}

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/philosophy" element={<PhilosophyPage />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
