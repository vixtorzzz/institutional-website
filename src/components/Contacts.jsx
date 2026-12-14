export default function Contacts({ Section, focus }) {
  const PROFILE = {
    email: "victorlnunessilva@gmail.com",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/victorlnsilva/" },
      { label: "GitHub", href: "https://github.com/vixtorzzz" },
      { label: "Instagram", href: "https://www.instagram.com/vixtor.png/" },
      { label: "WhatsApp", href: "https://wa.me/5511924586936" },
    ],
  };

  return (
    <Section id="contato" title="Vamos conversar">
      <div className="flex flex-wrap gap-3">
        <a
          href={`mailto:${PROFILE.email}`}
          onClick={(event) => {
            const link = event.currentTarget;
            navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
            link.textContent = "Email copiado!";
            window.setTimeout(() => {
              link.textContent = PROFILE.email;
            }, 1800);
          }}
          className={`btn rounded-full bg-[rgb(var(--accent))] px-6 py-3 font-semibold text-[rgb(var(--onaccent))] hover:bg-[rgb(var(--ink))] ${focus}`}
        >
          {PROFILE.email}
        </a>
        {PROFILE.links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`btn rounded-full border border-[rgb(var(--ink)/0.3)] px-6 py-3 font-semibold hover:border-[rgb(var(--accent))] hover:text-[rgb(var(--accent))] hover:backdrop-blur-2xl ${focus}`}
          >
            {l.label}
          </a>
        ))}
      </div>
    </Section>
  );
}
