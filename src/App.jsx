
import { useState } from "react";
import DividerLine from "./components/common-comps/DividerLine/DividerLine";
import Preloader from "./components/common-comps/PreLoader/PreLoader";
import ScrollTop from "./components/common-comps/ScrollTop/ScrollTop";
import Navbar from "./components/layout/Navbar/Navbar";
import About from "./sections/About/About";
import Hero from "./sections/Hero/Hero";
import Footer from "./components/layout/Footer/Footer";
import Contact from "./sections/Contact/Contact";
import Experience from "./sections/Experience/Experience";
import Projects from "./sections/Projects/Projects";
import Skills from "./sections/Skills/Skills";
import FishingPerson from "./components/ui/FishingPerson/FishingPerson";
import AIChat from "./components/ui/AIChat/AIChat";

function App() {

  const [loadingComplete, setLoadingComplete] = useState(false);

  return (
    <>
      {!loadingComplete && (
        <Preloader onComplete={() => setLoadingComplete(true)} />
      )}

      <div className="app-container">
        <Navbar />

        <main className="main-container">
          <section id="home" style={{ minHeight: "100vh" }}>
            <Hero />
            <AIChat />
          </section>

          <DividerLine />

          <section id="about" style={{ minHeight: "100vh" }}>
            <About />
          </section>

          <DividerLine />

          <section id="projects" style={{ minHeight: "100vh" }}>
            <Projects />
          </section>

          <DividerLine />

          <section id="skills" style={{ minHeight: "100vh" }}>
            <Skills />
          </section>

          <DividerLine />

          <section id="experience" style={{ minHeight: "100vh" }}>
            <Experience />
          </section>

          <DividerLine />

          <section id="contact" style={{ minHeight: "100vh" }}>
            <Contact />
          </section>

          <FishingPerson />

          <Footer />

          <ScrollTop />
        </main>

      </div>
    </>
  );
}

export default App;