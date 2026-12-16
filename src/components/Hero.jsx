function Hero({ focus }) {
  const profile = {
    name: "Victor Luis Nunes Silva",
    role: "Desenvolvedor Full-Stack | Python | React | Piloto Drone FPV",
    intro: [
      "Sou desenvolvedor Full-Stack, com foco em Backend Python e Front-end React. Tenho experiência no desenvolvimento de APIs REST, microsserviços e sistemas com processamento assíncrono, além da criação de interfaces modernas, responsivas e orientadas à experiência do usuário (UX).",
      "Possuo 1 ano e 7 meses de experiência profissional internacional, período em que desenvolvi fluência em inglês (IELTS C1). Atualmente, curso pós-graduação em Drones e Tecnologias Aplicadas ao Monitoramento Ambiental, unindo tecnologia e inovação a soluções ambientais.",
    ],
  };

  return (
    <div className="mx-auto grid max-w-5xl items-center gap-8 px-4 pb-8 pt-12 sm:px-6 md:grid-cols-[1.25fr_1fr] md:gap-12 md:pt-24">
      <div>
        <p className="rise mb-4 font-semibold text-[rgb(var(--moss))]">
          {profile.role}
        </p>
        <h1
          className="rise text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl md:text-7xl"
          style={{ animationDelay: ".1s" }}
        >
          {profile.name}
        </h1>
        {profile.intro.map((paragraph, index) => (
          <p
            key={index}
            className="rise mt-6 max-w-xl text-lg leading-relaxed"
            style={{ animationDelay: `${0.25 + index * 0.1}s` }}
          >
            {paragraph}
          </p>
        ))}
        <div
          className="rise mt-8 flex flex-wrap gap-3"
          style={{ animationDelay: ".4s" }}
        >
          <a
            href="#drones"
            className={`btn rounded-full bg-[rgb(var(--ink))] px-6 py-3 text-sm font-semibold text-[rgb(var(--bg))] hover:bg-[rgb(var(--accent))] ${focus}`}
          >
            Ver projetos
          </a>
          <a
            href={`https://wa.me/5511924586936`}
            target="_blank"
            rel="noopener noreferrer"
            className={`btn rounded-full border border-[rgb(var(--ink)/0.3)] px-6 py-3 text-sm font-semibold hover:border-[rgb(var(--accent))] hover:text-[rgb(var(--onaccent))] hover:bg-[rgb(var(--accent))] ${focus}`}
          >
            Bora conversar?
          </a>
        </div>
      </div>
      <div
        className="rise group relative mx-auto w-full max-w-sm md:justify-self-end"
        style={{ animationDelay: ".3s" }}
      >
        <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-3xl border-2 border-[rgb(var(--accent))] transition-transform duration-300 group-hover:translate-x-5 group-hover:translate-y-5" />
        <img
          src={`${import.meta.env.BASE_URL}img/profile_victor_nunes.jpg`}
          alt="Foto de Victor Nunes"
          className="relative aspect-square w-full rounded-3xl object-cover object-[50%_35%] shadow-xl"
        />
      </div>
    </div>
  );
}

export default Hero;
