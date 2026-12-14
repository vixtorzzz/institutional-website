export default function Nav({ focus, isDark, setIsDark }) {
  return (
    <div className="sticky top-0 z-20">
      <header className="border-b border-[rgb(var(--ink)/0.1)] bg-[rgb(var(--bg)/10] backdrop-blur">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4 text-sm font-semibold">
          <a href="#top" className={`ulink rounded ${focus}`}>
            Victor Nunes
          </a>
          <div className="flex items-center gap-5">
            {[
              ["#experiencia", "Experiência"],
              ["#drones", "LoopLab"],
              ["#ti", "Desenvolvimeneto"],
              ["#contato", "Contato"],
            ].map(([h, l]) => (
              <a key={h} href={h} className={`ulink rounded ${focus}`}>
                {l}
              </a>
            ))}
            <button
              onClick={() => setIsDark((d) => !d)}
              aria-label={isDark ? "Ativar modo claro" : "Ativar modo escuro"}
              aria-pressed={isDark}
              className={`btn group grid h-9 w-9 place-items-center cursor-pointer rounded-full border border-[rgb(var(--ink)/0.3)] hover:border-[rgb(var(--accent))] hover:text-[rgb(var(--accent))] ${focus}`}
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
          </div>
        </nav>
      </header>
    </div>
  );
}
