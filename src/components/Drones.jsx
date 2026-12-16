export default function Drones({
  SectionComponent,
  isDarkTheme,
  CarouselComponent,
}) {
  const droneInitiatives = [
    {
      id: "looplab",
      name: "LoopLab FPV",
      flag: "AUDIOVISUAL • EVENTOS • IMOBILIÁRIO • PRODUÇÃO COMERCIAL",
      titleTone: "orange",
      desc: "Projeto voltado à exploração das possibilidades criativas dos drones, com foco em produção audiovisual, filmagens cinematográficas, cobertura de eventos e shows, além de aplicações no mercado imobiliário e produção de conteúdo comercial. A proposta é explorar novas perspectivas e possibilidades visuais por meio de tecnologias aéreas, especialmente com drones FPV.",
      carouselFeed: [
        {
          tag: "AUDIOVISUAL & ENTERTAINMENT",
          title: "Eventos, shows e audiovisual",
          text: "Produção de conteúdo aéreo para shows, festivais, eventos e marcas, explorando perspectivas cinematográficas e imagens dinâmicas. Uma proposta voltada à cobertura de eventos, vídeos promocionais e produções audiovisuais em parceria com artistas, produtoras e organizadores.",
          img: ["img/drone_fpv_drift_racing.jpg", "img/drone_fpv_concert.jpg"],
        },
        {
          tag: "REAL ESTATE",
          title: "Mercado imobiliário",
          text: "Conteúdo visual para o mercado imobiliário, com tours aéreos de apartamentos decorados, filmagens de empreendimentos e vídeos promocionais para imobiliárias e construtoras. Também contempla o acompanhamento visual de obras, oferecendo novas perspectivas para apresentar imóveis e registrar a evolução dos projetos.",
          img: ["img/drone_real_estate_tour.jpg"],
        },
      ],
    },
    {
      id: "envlab",
      name: "EnvLab Solutions",
      flag: "GEOTECNOLOGIAS • AGRONEGÓCIO • MONITORAMENTO AMBIENTAL",
      titleTone: "green",
      desc: "Esta iniciativa é dedicada à exploração de tecnologias aéreas aplicadas ao meio ambiente e ao agronegócio. Busca desenvolver conhecimentos e soluções envolvendo monitoramento ambiental, observação de áreas, levantamento de informações e aplicações que contribuam para uma compreensão mais ampla do território e de suas transformações.",
      carouselFeed: [
        {
          tag: "ENVIRONMENTAL MONITORING",
          title: "Meio ambiente e controle ambiental",
          text: "Aplicação de tecnologias aéreas no monitoramento e controle ambiental, contribuindo para o registro e acompanhamento de áreas, vegetação e mudanças na paisagem. Uma abordagem voltada à obtenção de informações visuais que podem apoiar análises, levantamentos e iniciativas de gestão ambiental.",
          img: ["img/drone_environment_forest_fire.jpg"],
        },
        {
          tag: "AGRICULTURE & TECHNOLOGY",
          title: "Aplicações no agronegócio",
          text: "Exploração de tecnologias com drones aplicadas ao agronegócio, com foco no acompanhamento de áreas rurais, registro de propriedades e monitoramento de vegetação e cultivos. Soluções tecnológicas em desenvolvimento para apoiar o levantamento de informações e o acompanhamento de atividades no campo.",
          img: ["img/drone_agriculture_forest_flight.jpg"],
        },
      ],
    },
  ];

  return (
    <div className="transition-colors duration-500 backdrop-blur-2xl">
      {droneInitiatives.map((initiative) => (
        <SectionComponent
          key={initiative.id}
          id={initiative.id}
          title={initiative.name}
          titleTone={initiative.titleTone}
        >
          <p className="mb-4 inline-block rounded-full bg-linear-to-r from-blue-500/20 via-pink-500/20 to-orange-500/20 px-4 py-2 text-xs font-semibold text-[rgb(var(--ink))]">
            {initiative.flag}
          </p>
          <p className="mb-10 text-lg leading-relaxed text-[rgb(var(--accent))]">
            {initiative.desc}
          </p>
          <CarouselComponent
            items={initiative.carouselFeed}
            dark={isDarkTheme}
            drone
          />
        </SectionComponent>
      ))}
    </div>
  );
}
