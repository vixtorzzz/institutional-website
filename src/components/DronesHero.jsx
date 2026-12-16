function DronesHero({ focus }) {
  const dronePresentation = {
    name: "Uma paixão. Duas possibilidades.",
    role: "Exploração de tecnologias aéreas, criatividade e inovação.",
    intro: [
      "A paixão por drones e pela exploração de novas tecnologias é o ponto de partida de uma jornada que busca conectar inovação, criatividade e aplicações práticas. A partir do interesse pelo universo FPV e da formação em andamento na pós-graduação em Drones e Tecnologias Aplicadas ao Monitoramento Ambiental, surgem duas iniciativas com propósitos complementares: LoopLab FPV e EnvLab Solutions.",
      "Embora atuem em segmentos diferentes, LoopLab FPV e EnvLab Solutions compartilham o mesmo propósito: explorar o potencial das tecnologias aéreas para criar novas possibilidades, transformar perspectivas e aproximar tecnologia de aplicações reais.",
    ],
  };

  return (
    <div
      className="mx-auto flex max-w-5xl items-center justify-center gap-8 px-4 pb-8 pt-12 sm:px-6 md:pt-24"
      id="drones"
    >
      <div>
        <p className="rise mb-4 font-semibold text-[rgb(var(--moss))]">
          {dronePresentation.role}
        </p>
        <h1
          className="rise text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl md:text-7xl"
          style={{ animationDelay: ".1s" }}
        >
          {dronePresentation.name}
        </h1>
        {dronePresentation.intro.map((paragraph, index) => (
          <p
            key={index}
            className="rise mt-6 w-auto text-lg leading-relaxed"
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
            href="#looplab"
            className={`btn rounded-full backdrop-blur-xs border border-[rgb(var(--ink)/0.3)] px-6 py-3 text-sm font-semibold hover:border-[rgb(var(--accent))] hover:bg-[rgb(var(--accent))] text-orange-500 hover:text-[rgb(var(--onaccent))] ${focus}`}
          >
            LoopLab FPV
          </a>
          <a
            href="#envlab"
            className={`btn rounded-full backdrop-blur-xs border border-[rgb(var(--ink)/0.3)] px-6 py-3 text-sm font-semibold hover:border-[rgb(var(--accent))] hover:bg-[rgb(var(--accent))] text-green-500 hover:text-[rgb(var(--onaccent))] ${focus}`}
          >
            EnvLab Solutions
          </a>
        </div>
      </div>
    </div>
  );
}

export default DronesHero;
