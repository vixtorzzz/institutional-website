export default function Dev({ Section, Carousel }) {
  const IT_PROJECTS = [
    {
      tag: "Python, FastAPI",
      title: "APIs e microsserviços",
      text: "Cerca de 30 funcionalidades na QFlash, como busca indexada e simulação, com MongoDB e PostgreSQL.",
      img: "",
    },
    {
      tag: "Python, multithread",
      title: "Migração Outlook para Google Workspace",
      text: "E-mails, calendários, contatos e Drive migrados com processamento paralelo. Tempo total 75% menor.",
      img: "",
    },
    {
      tag: "AWS SQS, boto3",
      title: "Processamento assíncrono",
      text: "Tarefas em segundo plano com filas SQS, além de otimização de APIs e buscas.",
      img: "",
    },
    {
      tag: "SQL Server, PHP",
      title: "Dados e sistemas web",
      text: "Consolidação de dados de mídia paga na agência e novo sistema da secretaria na Impacta.",
      img: "",
    },
  ];

  return (
    <Section id="ti" title="Projetos de T.I.">
      <Carousel items={IT_PROJECTS} />
    </Section>
  );
}
