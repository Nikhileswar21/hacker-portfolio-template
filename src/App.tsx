import { useState, useEffect } from "react";
import { Navigation } from "./components/Navigation";
import { Home } from "./components/Home";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Contact } from "./components/Contact";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "home",
        "about",
        "skills",
        "projects",
        "contact",
      ];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="bg-black min-h-screen text-[#00ff00] font-mono">
      <Navigation activeSection={activeSection} />

      <main>
        <Home />
        <div className="h-px bg-[#00ff00] opacity-30 max-w-7xl mx-auto" />

        <About />
        <div className="h-px bg-[#00ff00] opacity-30 max-w-7xl mx-auto" />

        <Skills />
        <div className="h-px bg-[#00ff00] opacity-30 max-w-7xl mx-auto" />

        <Projects />
        <div className="h-px bg-[#00ff00] opacity-30 max-w-7xl mx-auto" />

        <Contact />
      </main>
    </div>
  );
}