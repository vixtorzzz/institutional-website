export default function Contacts({ SectionComponent, focus }) {
  const contactProfile = {
    email: "victorlnunessilva@gmail.com",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/victorlnsilva/" },
      { label: "GitHub", href: "https://github.com/vixtorzzz" },
      { label: "Instagram", href: "https://www.instagram.com/vixtor.png/" },
      { label: "WhatsApp", href: "https://wa.me/5511924586936" },
    ],
  };

  return (
    <SectionComponent id="contato" title="Vamos conversar">
      <div className="flex flex-wrap gap-3">
        <a
          href={`mailto:${contactProfile.email}`}
          onClick={(event) => {
            const link = event.currentTarget;
            navigator.clipboard?.writeText(contactProfile.email).catch(() => {});
            link.textContent = "Email copiado!";
            window.setTimeout(() => {
              link.textContent = contactProfile.email;
            }, 1800);
          }}
          className={`btn rounded-full bg-[rgb(var(--accent))] px-6 py-3 font-semibold text-[rgb(var(--onaccent))] hover:bg-[rgb(var(--ink))] ${focus}`}
        >
          {contactProfile.email}
        </a>
        {contactProfile.links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`btn rounded-full border border-[rgb(var(--ink)/0.3)] px-6 py-3 font-semibold hover:border-[rgb(var(--accent))] hover:text-[rgb(var(--accent))] hover:backdrop-blur-2xl ${focus}`}
          >
            {link.label}
          </a>
        ))}
      </div>
    </SectionComponent>
  );
}
