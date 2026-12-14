function Hero({ focus }) {
  const PROFILE = {
    name: "Victor Luis Nunes Silva",
    role: "Desenvolvedor Full-Stack | Python | React | Piloto Drone FPV",
    intro: [
      "Sou desenvolvedor full-stack com foco em backend Python e Front-end React. Trabalho com APIs REST, microsserviços e processamento assíncrono, UX responsivas e modernas.",
      "Com experiência de 1 ano e 7 meses na Exterior, onde desenvolvi inglês fluente (Certificado IELTS Avançado C1). Hoje estou cursando pós-graduação em Drones e Tecnologias Aplicadas ao Monitoramento Ambiental.",
    ],
  };

  return (
    <div className="mx-auto grid max-w-5xl items-center gap-12 px-6 pb-8 pt-16 md:grid-cols-[1.25fr_1fr] md:pt-24">
      <div>
        <p className="rise mb-4 font-semibold text-[rgb(var(--moss))]">
          {PROFILE.role}
        </p>
        <h1
          className="rise text-5xl font-extrabold leading-[1.02] tracking-tight md:text-7xl"
          style={{ animationDelay: ".1s" }}
        >
          {PROFILE.name}
        </h1>
        {PROFILE.intro.map((t, k) => (
          <p
            key={k}
            className="rise mt-6 max-w-xl text-lg leading-relaxed"
            style={{ animationDelay: `${0.25 + k * 0.1}s` }}
          >
            {t}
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
        {/* Coloque profile_bw.jpg na pasta public/ */}
        <img
          src="/img/profile_img.jpg"
          alt="Foto de Victor Nunes"
          className="relative aspect-square w-full rounded-3xl object-cover object-[50%_35%] shadow-xl"
        />
      </div>
    </div>
  );
}

export default Hero;
