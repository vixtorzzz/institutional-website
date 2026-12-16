export default function Dev({ SectionComponent, CarouselComponent }) {
  const developmentProjects = [
    {
      tag: "ReactJS, TailwindCSS",
      title: "Landing Page iPhone 17",
      text: "Landing page institucional do iPhone 17 Pro desenvolvida com React 19, Vite 8 e Tailwind CSS 4. Apresenta interface responsiva, componentes reutilizáveis, animações suaves e elementos interativos para uma experiência de navegação imersiva.",
      img: [
        "img/project_iphone_17_hero.png",
        "img/project_iphone_17_details.png",
        "img/project_iphone_17_colors.png",
        "img/project_iphone_17_models.png",
      ],
      url: "https://github.com/vixtorzzz/iphone-17-institucional",
    },
    {
      tag: "ReactJS, JavaScript",
      title: "Task Manager ReactJS",
      text: "Aplicação de gerenciamento de tarefas desenvolvida com ReactJS e Vite, com interface interativa para organização e acompanhamento de atividades. Implementa gerenciamento de estado e componentes reutilizáveis, explorando conceitos de desenvolvimento frontend e manipulação dinâmica de dados.",
      img: [
        "img/project_task_manager_overview.png",
        "img/project_task_manager_details.png",
      ],
      url: "https://github.com/vixtorzzz/react-task-manager",
    },
    {
      tag: "Python, PostgreSQL",
      title: "CRUD Python",
      text: "Aplicação em Python para gerenciamento de produtos com operações CRUD (Create, Read, Update, Delete), integrada ao banco de dados PostgreSQL via Supabase. Utiliza pg8000 para conexão com o banco e python-dotenv para gerenciamento seguro de variáveis de ambiente.",
      img: ["img/project_python_crud_logo.png"],
      mediaStyle: "logo",
      logoGradient: ["rgba(55, 118, 171, 0.14)", "rgba(255, 212, 59, 0.2)"],
      url: "https://github.com/vixtorzzz/crud-practice-supabase",
    },
    {
      tag: "NestJS, TypeScript, API REST",
      title: "CRUD NestJS",
      text: "API RESTful desenvolvida com NestJS e TypeScript para gerenciamento de usuários, implementando operações CRUD por meio de endpoints HTTP. Inclui rotas para criação, consulta, atualização e exclusão de registros, seguindo a arquitetura modular do framework.",
      img: ["img/project_nestjs_crud_logo.png"],
      mediaStyle: "logo",
      logoGradient: ["rgba(224, 35, 78, 0.14)", "rgba(255, 142, 113, 0.2)"],
      url: "https://github.com/vixtorzzz/crud-gen",
    },
  ];

  return (
    <SectionComponent id="ti" title="Projetos de T.I.">
      <CarouselComponent items={developmentProjects} />
    </SectionComponent>
  );
}
