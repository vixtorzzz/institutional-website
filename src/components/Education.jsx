export default function Education({ Section }) {
  const STUDY = [
    [
      "Drones e Tecnologias Aplicadas ao Monitoramento Ambiental",
      "Pós-graduação, em andamento - Brasil",
    ],
    [
      "Inglês como segunda língua (Advanced C1)",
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
    <Section id="formacao" title="Formação">
      <ul className="divide-y divide-[rgb(var(--ink)/0.15)]">
        {STUDY.map(([t, s]) => (
          <li
            key={t}
            className="flex flex-wrap justify-between gap-x-6 gap-y-1 px-5 py-4 transition-all duration-300 md:hover:pl-3 hover:text-[rgb(var(--accent))] hover:backdrop-blur-2xl"
          >
            <span className="font-semibold">{t}</span>
            <span className="opacity-65">{s}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
