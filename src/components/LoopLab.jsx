export default function LoopLab({ Section, isDark, Carousel }) {
  const DRONE_PROJECTS = [
    {
      tag: "Ambiental",
      title: "Projeto IBAMA Amazonas",
      text: "Área em queimada, cotrolamos os focos e extinguimos o fogo.",
      img: "/img/csm_drones_aa51d90640.jpeg",
    },
    {
      tag: "FPV",
      title: "Drift Brasil",
      text: "Filmagem próxima aos carros em alta velocidade.",
      img: "/img/ralfs-blumbergs--EXF9shcTO0-unsplash.jpg",
    },
  ];

  return (
    <div
      id="drones"
      className="transition-colors duration-500 backdrop-blur-2xl"
    >
      <Section id="pos" title="LoopLab FPV" isDark={isDark}>
        <p className="mb-2 inline-block rounded-full bg-linear-to-r from-blue-500/20 via-pink-500/20 to-orange-500/20 px-4 py-2 text-sm font-semibold text-[rgb(var(--ink))]">
          Pós-graduação: Drones e Tecnologias Aplicadas ao Monitoramento
          Ambiental
        </p>
        <p
          className={`mb-10 max-w-xl text-lg leading-relaxed text-[rgb(var(--accent))]`}
        >
          Filmagens aéreas com drones FPV e soluções de monitoramento ambiental
          para o agronegócio, conservação e gestão ambiental.
        </p>
        <Carousel items={DRONE_PROJECTS} dark={isDark} drone />
      </Section>
    </div>
  );
}
