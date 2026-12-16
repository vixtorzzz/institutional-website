import { useEffect, useState } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import Stack from "./components/Stack";
import Experiences from "./components/Experiences";
import Drones from "./components/Drones";
import DronesHero from "./components/DronesHero";
import Education from "./components/Education";
import CursorField from "./components/CursorField";
import Carousel from "./components/Carousel";
import Dev from "./components/Dev";
import Contacts from "./components/Contacts";
import Section from "./components/Section";

// -------------------- Variáveis e Funções Gerais --------------------

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const FOCUS_STYLES =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[rgb(var(--accent))]";

// ------------------------------- APP --------------------------------

export default function App() {
  const [isDarkTheme, setIsDarkTheme] = useState(() => {
    try {
      const savedTheme = localStorage.getItem("theme");
      if (savedTheme) return savedTheme === "dark";
    } catch {
      // Fall back to the system theme when localStorage is unavailable.
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    try {
      localStorage.setItem("theme", isDarkTheme ? "dark" : "light");
    } catch {
      // Ignore persistence failures when localStorage is unavailable.
    }
  }, [isDarkTheme]);

  // ------------------------ Renderizando APP ------------------------

  return (
    <div
      id="top"
      className={`app relative min-h-screen text-[rgb(var(--ink))] antialiased ${isDarkTheme ? "theme-dark" : "theme-light"}`}
    >
      <CursorField dark={isDarkTheme} reduceMotion={prefersReducedMotion} />
      <Nav focus={FOCUS_STYLES} isDark={isDarkTheme} setIsDark={setIsDarkTheme} />

      <main className="relative z-10 pb-28 md:pb-0">
        <Hero focus={FOCUS_STYLES} />
        <Experiences SectionComponent={Section} />
        <Dev SectionComponent={Section} CarouselComponent={Carousel} />
        <DronesHero focus={FOCUS_STYLES} />
        <Drones SectionComponent={Section} isDarkTheme={isDarkTheme} CarouselComponent={Carousel} />
        <Education SectionComponent={Section} />
        <Stack SectionComponent={Section} />
        <Contacts SectionComponent={Section} focus={FOCUS_STYLES} />

        {/* Retorna ao Topo */}
        <div className="flex justify-center py-8">
          <a
            href="#top"
            className="animate-bounce cursor-pointer"
            aria-label="Voltar ao topo"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m4.5 18.75 7.5-7.5 7.5 7.5"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m4.5 12.75 7.5-7.5 7.5 7.5"
              />
            </svg>
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
}
