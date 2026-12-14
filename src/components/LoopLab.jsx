export default function LoopLab({ Section, isDark, Carousel }) {
  const DRONE_PROJECTS = [
    {
      tag: "Monitoramento ambiental",
      title: "Projeto IBAMA Amazonas",
      text: "Monitoramento aéreo de áreas afetadas por queimadas, identificação de focos de calor e apoio à avaliação de áreas de risco e preservação ambiental.",
      img: `${import.meta.env.BASE_URL}img/drone_forest_fire.jpg`,
    },
    {
      tag: "Produção audiovisual FPV",
      title: "Drift Brasil",
      text: "Captação de imagens aéreas imersivas em eventos de automobilismo, acompanhando manobras e veículos em movimento para produzir perspectivas dinâmicas e cinematográficas.",
      img: `${import.meta.env.BASE_URL}img/drift_fpv_shot.jpg`,
    },
  ];

  return (
    <div
      id="drones"
      className="transition-colors duration-500 backdrop-blur-2xl"
    >
      <Section id="pos" title="LoopLab FPV" isDark={isDark}>
        <p className="mb-4 inline-block rounded-full bg-linear-to-r from-blue-500/20 via-pink-500/20 to-orange-500/20 px-4 py-2 text-sm font-semibold text-[rgb(var(--ink))]">
          FPV • AERIAL TECHNOLOGY
        </p>
        <p
          className={`mb-10 text-lg leading-relaxed text-[rgb(var(--accent))]`}
        >
          A LoopLab FPV é um projeto dedicado à exploração de tecnologias aéreas
          com drones FPV, unindo criatividade, precisão e inovação para
          aplicações audiovisuais e monitoramento ambiental.
          <br />
          <br />
          Com mais de 300 horas de prática em simuladores FPV e formação em
          andamento na pós-graduação em Drones e Tecnologias Aplicadas ao
          Monitoramento Ambiental, busco desenvolver habilidades e soluções que
          conectem tecnologia, imagem e conservação ambiental.
        </p>
        <Carousel items={DRONE_PROJECTS} dark={isDark} drone />
      </Section>
    </div>
  );
}
