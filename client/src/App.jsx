import { useState, useCallback } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import ScrollProgress from "./components/ScrollProgress";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import SmoothScroll from "./components/SmoothScroll";
import Loader from "./components/Loader";
import Business from "./components/Business";

function App() {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoaderComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  return (
    <>
      {isLoading && (
        <Loader onComplete={handleLoaderComplete} />
      )}

      {/* Keep your existing website components below */}
      <SmoothScroll />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Business />
      <Education />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
