import { useEffect, useRef, useState } from "react";
import llFpvLogo from "../assets/LL_FPV.png";

const SECTIONS = [
  ["#experiencia", "Experiência"],
  ["#intercambio", "Intercâmbio"],
  ["#drones", "Drones / LoopLab"],
  ["#ti", "Desenvolvimento"],
  ["#formacao", "Formação"],
  ["#stack", "Stack"],
  ["#contato", "Contato"],
];

const WHATSAPP = "https://wa.me/5511924586936";

export default function Nav({ focus, isDark, setIsDark }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);
  const mobileNavRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const closeOnOutsidePointer = (event) => {
      if (!mobileNavRef.current?.contains(event.target)) setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnOutsidePointer);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
    };
  }, [menuOpen]);

  const themeButton = (
    <button
      onClick={() => setIsDark((dark) => !dark)}
      aria-label={isDark ? "Ativar modo claro" : "Ativar modo escuro"}
      aria-pressed={isDark}
      className={`btn group grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full border border-[rgb(var(--ink)/0.3)] hover:border-[rgb(var(--accent))] hover:text-[rgb(var(--accent))] ${focus}`}
    >
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5 transition-transform duration-500 group-hover:rotate-40"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {isDark ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </>
        ) : (
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        )}
      </svg>
    </button>
  );

  return (
    <>
      {/* Navegação desktop: barra no topo com links principais. */}
      <div className="sticky top-0 z-20 hidden md:block">
        <header className="border-b border-[rgb(var(--ink)/0.1)] bg-[rgb(var(--bg)/10)] backdrop-blur">
          <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4 text-sm font-semibold">
            <a href="#top" className={`ulink rounded ${focus}`}>
              Victor Nunes
            </a>
            <div className="flex items-center gap-5">
              {SECTIONS.filter(([href]) =>
                ["#experiencia", "#drones", "#ti", "#contato"].includes(href),
              ).map(([href, label]) => (
                <a key={href} href={href} className={`ulink rounded ${focus}`}>
                  {label}
                </a>
              ))}
              {themeButton}
            </div>
          </nav>
        </header>
      </div>

      {/* Marca mobile estática antes da introdução. */}
      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 md:hidden">
        <div className="flex items-center justify-between border-b border-[rgb(var(--ink)/0.12)] py-5">
          <a
            href="#top"
            aria-label="Victor Nunes"
            className={`text-xl font-bold leading-tight tracking-tight ${focus}`}
          >
            Victor
            <br />
            Nunes
          </a>
          <div className="flex items-center gap-4">
            <span
              aria-hidden="true"
              className="h-10 w-px bg-[rgb(var(--ink)/0.2)]"
            />
            <a
              href="#drones"
              aria-label="Ir para LoopLab FPV"
              className={`block h-14 w-14 overflow-hidden rounded-full ${focus} backdrop-blur`}
            >
              <img
                src={llFpvLogo}
                alt=""
                className="h-full w-full object-cover opacity-70"
              />
            </a>
          </div>
        </div>
      </div>

      {/* Navegação mobile: cápsula inferior com menu expansível. */}
      <div
        ref={mobileNavRef}
        className="fixed inset-x-0 z-2147483647 mx-auto w-[calc(100%-2rem)] max-w-sm md:hidden"
        style={{ bottom: "calc(env(safe-area-inset-bottom, 0px) + 1rem)" }}
      >
        <div
          id="mobile-navigation"
          aria-hidden={!menuOpen}
          inert={!menuOpen}
          className={`mb-3 overflow-hidden rounded-3xl bg-[rgb(var(--bg)/0.6)] shadow-[0_20px_60px_rgb(0_0_0/0.22)] backdrop-blur-2xl transition-[max-height,opacity,transform,margin,padding,border-width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
            menuOpen
              ? "max-h-[32rem] translate-y-0 scale-100 border border-[rgb(var(--ink)/0.12)] p-4 opacity-100"
              : "pointer-events-none mb-0 max-h-0 translate-y-3 scale-[0.96] border-0 p-0 opacity-0"
          }`}
        >
          <nav aria-label="Navegação principal">
            <div className="grid grid-cols-2 gap-2">
              {SECTIONS.map(([href, label]) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-xl px-3 py-2.5 text-sm font-semibold hover:bg-[rgb(var(--accent)/0.1)] hover:text-[rgb(var(--accent))] ${focus}`}
                >
                  {label}
                </a>
              ))}
            </div>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-3 flex min-h-12 items-center justify-center rounded-full bg-[rgb(var(--accent))] px-4 py-3 text-sm font-bold text-[rgb(var(--onaccent))] ${focus}`}
            >
              Bora conversar
            </a>
            <div className="mt-3 flex items-center justify-between border-t border-[rgb(var(--ink)/0.1)] pt-3">
              <span className="text-sm opacity-70">Tema</span>
              {themeButton}
            </div>
          </nav>
        </div>

        <nav
          aria-label="Navegação mobile"
          className="flex h-17 items-center justify-between rounded-full border border-[rgb(var(--ink)/0.12)] bg-[rgb(var(--bg)/0.6)] px-4 shadow-[0_12px_40px_rgb(0_0_0/0.2)] backdrop-blur-2xl"
        >
          <a
            href="#top"
            onClick={() => setMenuOpen(false)}
            className={`max-w-[40%] text-xs font-bold leading-tight tracking-tight ${focus}`}
          >
            Victor
            <br />
            Nunes
          </a>
          <a
            href="#drones"
            onClick={() => setMenuOpen(false)}
            aria-label="Ir para LoopLab FPV"
            className={`grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-full ${focus}`}
          >
            {!logoFailed ? (
              <img
                src={llFpvLogo}
                alt=""
                className="h-full w-full object-cover opacity-70"
                onError={() => setLogoFailed(true)}
              />
            ) : (
              <span className="text-[10px] font-extrabold leading-none text-[rgb(var(--bg))]">
                LL
                <br />
                FPV
              </span>
            )}
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className={`btn grid h-10 w-10 shrink-0 place-items-center rounded-full hover:bg-[rgb(var(--ink)/0.08)] ${focus}`}
          >
            <span className="flex flex-col gap-1.25" aria-hidden="true">
              <span className="h-0.5 w-5 rounded-full bg-current" />
              <span className="h-0.5 w-5 rounded-full bg-current" />
              <span className="h-0.5 w-5 rounded-full bg-current" />
            </span>
          </button>
        </nav>
      </div>
    </>
  );
}
