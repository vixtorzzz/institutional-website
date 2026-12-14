export default function Education({ Section }) {
  const STUDY = [
    [
      "Drones e Tecnologias Aplicadas ao Monitoramento Ambiental",
      "Pós-graduação, em andamento - Brasil",
    ],
    [
      "Intermcâmbio de Inglês como segunda língua",
      "SEDA College, 2015–2026 - Irlanda",
    ],
    [
      "Análise e Desenvolvimento de Sistemas",
      "Faculdade Impacta de Tecnologia, 2018–2019 - Brasil",
    ],
    ["Data Science e Machine Learning com Python", "SENAI, 2020–atual"],
    ["Motion Design Essentials", "Layer Lemonade, 2024–2025 - Brasil"],
  ];

  return (
    <Section id="formacao" title="Formação">
      <ul className="divide-y divide-[rgb(var(--ink)/0.15)]">
        {STUDY.map(([t, s]) => (
          <li
            key={t}
            className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-4 transition-all duration-300 hover:pl-3 hover:text-[rgb(var(--accent))] hover:backdrop-blur-2xl px-5"
          >
            <span className="font-semibold">{t}</span>
            <span className="opacity-65">{s}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
