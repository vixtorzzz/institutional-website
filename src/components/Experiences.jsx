export default function Experiences({ Section }) {
  const JOBS = [
    {
      company: "Autonômo",
      role: "Desenvolvedor Full-Stack React & Python",
      period: "nov. 2026 – Atualmente",
      points: [
        "Desenvolvimento de interfaces e aplicações web utilizando React.js e Tailwind CSS.",
        "Desenvolvimento de APIs REST e backends utilizando Python e FastAPI.",
        "Implementação de novas funcionalidades e integração entre frontend e backend.",
      ],
    },
    {
      company: "QFlash",
      role: "Desenvolvedor Backend Python",
      period: "nov. 2021 – jul. 2023",
      points: [
        "Desenvolvimento de APIs REST e microsserviços escaláveis com Python e FastAPI.",
        "Implementação de aproximadamente 30 funcionalidades.",
        "Integração de processamento assíncrono com AWS SQS e boto3.",
      ],
    },
    {
      company: "RW3 Tecnologia",
      role: "Desenvolvedor Backend Python Jr.",
      period: "abr. 2021 – out. 2021",
      points: [
        "Desenvolvimento de solução automatizada para migração integral de ambientes corporativos Microsoft Outlook para Google Workspace.",
        "Implementação de multithread, manipulação de bytes, arquivos temporários e buffers.",
        "Otimização com concorrência e gerenciamento de recursos, 75% mais rápido.",
      ],
    },
    {
      company: "Newton Advertising Agency",
      role: "Desenvolvedor Full-Stack Jr.",
      period: "nov. 2019 – jun. 2020",
      points: [
        "Landing pages e formulários para clientes, como a Omint.",
        "Dados de Meta Ads, Google Ads e STILINGUE em SQL Server.",
      ],
    },
    {
      company: "Faculdade Impacta de Tecnologia",
      role: "Estagiário Full-Stack",
      period: "abr. 2019 – nov. 2019",
      points: [
        "Nova versão do sistema da secretaria, em PHP, Ext JS e SQL Server.",
        "Desenvolvimento de sistemas full-stack e rotinas de e-mail.",
      ],
    },
  ];

  const EXCHANGE = [
    [
      "APOLLO SCHOOL",
      "jan. 2026 – mar. 2026",
      "Activities Leader — grupos estudantis internacionais",
    ],
    [
      "NATIONAL CONCERT HALL",
      "fev. 2026 – mai. 2026",
      "Barista / Garçom / Bartender",
    ],
    [
      "TEELING WHISKEY DISTILLERY",
      "mai. 2025 – set. 2026",
      "Barista / Back-Bar Staff",
    ],
    [
      "OXFAM PHIBSBOROUGH",
      "mar. 2025 – mai. 2025",
      "Caixa e Atendimento — Voluntário",
    ],
  ];

  return (
    <>
      <Section id="experiencia" title="Experiência Profissional">
        <ol className="space-y-10 border-l border-[rgb(var(--ink)/0.2)] pl-6 md:pl-10">
          {JOBS.map((j) => (
            <li key={j.company} className="group relative">
              <span className="absolute -left-7.75 top-2 h-2.5 w-2.5 rounded-full bg-[rgb(var(--accent))] transition-transform duration-300 group-hover:scale-[2.2] md:-left-11.75" />
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="text-xl font-semibold">
                  {j.role}, {j.company}
                </h3>
                <span className="text-sm text-[rgb(var(--ink)/0.6)]">
                  {j.period}
                </span>
              </div>
              <ul className="mt-3 max-w-2xl list-disc space-y-1.5 pl-5 leading-relaxed text-[rgb(var(--ink)/0.85)]">
                {j.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="intercambio" title="Intercâmbio">
        <dl className="mx-auto grid items-center justify-center gap-x-10 gap-y-6 rounded-3xl p-5 backdrop-blur shadow-[0_20px_50px_rgb(var(--accent)/0.25)] md:grid-cols-2 md:p-15">
          {EXCHANGE.map(([job, tempo, desc]) => (
            <div key={job}>
              <dt className="font-bold text-[rgb(var(--accent))]">{job}</dt>
              <dd className="mt-1 font-semibold text-[rgb(var(--ink)/0.85)]">
                {tempo}
              </dd>
              <dd className="mt-1 leading-relaxed">{desc}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  );
}
