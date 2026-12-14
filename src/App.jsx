import { useEffect, useRef, useState } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import Stack from "./components/Stack";
import Experiences from "./components/Experiences";
import LoopLab from "./components/LoopLab";
import Education from "./components/Education";
import CursorField from "./components/CursorField";
import Carousel from "./components/Carousel";
import Dev from "./components/Dev";
import Contacts from "./components/Contacts";

// -------------------- Variáveis e Funções Gerais --------------------

const reduceMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[rgb(var(--accent))]";

function Reveal({ children, className = "" }) {
  const ref = useRef(null);
  const [on, setOn] = useState(reduceMotion());
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && (setOn(true), io.disconnect()),
      { threshold: 0.12 },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${on ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"} ${className}`}
    >
      {children}
    </div>
  );
}

function Section({ id, title, children }) {
  return (
    <section id={id} className="mx-auto max-w-5xl px-4 py-14 sm:px-6 md:py-24">
      <Reveal>
        <h2 className="mb-8 text-3xl font-bold tracking-tight sm:mb-10 md:text-4xl">
          {title}
        </h2>
        {children}
      </Reveal>
    </section>
  );
}

// ------------------------------- APP --------------------------------

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    try {
      const t = localStorage.getItem("theme");
      if (t) return t === "dark";
    } catch {
      // Fall back to the system theme when localStorage is unavailable.
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      // Ignore persistence failures when localStorage is unavailable.
    }
  }, [isDark]);

  // ------------------------ Renderizando APP ------------------------

  return (
    <div
      id="top"
      className={`app relative min-h-screen text-[rgb(var(--ink))] antialiased ${isDark ? "theme-dark" : "theme-light"}`}
    >
      <CursorField dark={isDark} reduceMotion={reduceMotion} />
      <Nav focus={FOCUS} isDark={isDark} setIsDark={setIsDark} />

      <main className="relative z-10 pb-28 md:pb-0">
        <Hero focus={FOCUS} />
        <Experiences Section={Section} />
        <LoopLab Section={Section} isDark={isDark} Carousel={Carousel} />
        <Dev Section={Section} Carousel={Carousel} />
        <Education Section={Section} />
        <Stack Section={Section} />
        <Contacts Section={Section} focus={FOCUS} />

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
                stroke-linecap="round"
                stroke-linejoin="round"
                d="m4.5 18.75 7.5-7.5 7.5 7.5"
              />
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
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
