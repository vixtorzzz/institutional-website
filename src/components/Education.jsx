export default function Education({ SectionComponent }) {
  const educationItems = [
    [
      "Drones e Tecnologias Aplicadas ao Monitoramento Ambiental",
      "Pós-graduação, em andamento - Brasil",
    ],
    [
      "Inglês avançado como segunda língua (C1)",
      "SEDA College, 2025–2026 - Irlanda",
    ],
    [
      "Análise e Desenvolvimento de Sistemas",
      "Faculdade Impacta de Tecnologia, 2018–2019 - Brasil",
    ],
    ["Data Science com Python", "SENAI, 2021-2021 - Brasil"],
    ["Motion Design Essentials", "Layer Lemonade, 2024–2025 - Brasil"],
  ];

  return (
    <SectionComponent id="formacao" title="Formação">
      <ul className="divide-y divide-[rgb(var(--ink)/0.15)]">
        {educationItems.map(([courseName, institutionAndPeriod]) => (
          <li
            key={courseName}
            className="flex flex-wrap justify-between gap-x-6 gap-y-1 px-5 py-4 transition-all duration-300 md:hover:pl-3 hover:text-[rgb(var(--accent))] hover:backdrop-blur-2xl"
          >
            <span className="font-semibold">{courseName}</span>
            <span className="opacity-65">{institutionAndPeriod}</span>
          </li>
        ))}
      </ul>
    </SectionComponent>
  );
}
