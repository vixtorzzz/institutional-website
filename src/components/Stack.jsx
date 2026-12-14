export default function Stack({ Section }) {
  const STACK = [
    ["Linguagens", "Python, JavaScript, TypeScript, PHP, Java"],
    ["Backend", "FastAPI, Django, Flask, NestJS, REST, microsserviços"],
    ["Frontend", "React, Angular, Vue.js, Tailwind CSS"],
    ["Dados", "PostgreSQL, MongoDB, SQL Server, MySQL, SQLite"],
    ["Cloud e ferramentas", "AWS SQS, boto3, Git, Linux, containers, Docker"],
    ["Idiomas", "Português Nativo, Inglês Fluente (C1)"],
    [
      "Design, Mídia & 3D",
      "After Effects, DaVinci Resolve, Adobe Illustrator, FreeCAD, Motion Design",
    ],
    [
      "Competências Interpessoais",
      "Alta adaptabilidade, autonomia, comunicação multicultural, resiliência sob pressão, resolução de problemas",
    ],
  ];
  return (
    <Section id="stack" title="Stack">
      <dl className="grid gap-x-10 gap-y-6 md:grid-cols-2">
        {STACK.map(([k, v]) => (
          <div key={k}>
            <dt className="font-semibold text-[rgb(var(--moss))]">{k}</dt>
            <dd className="mt-1 leading-relaxed">{v}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
