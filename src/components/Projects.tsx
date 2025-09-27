import ProjectCard from "./ProjectCard";

const Projects = () => {
  const projects = [
    {
      title: "Sistema de Gerenciamento",
      description: "Sistema web para gerenciamento de tarefas e projetos com interface intuitiva e design responsivo.",
      technologies: ["React", "TypeScript", "Tailwind"],
      githubUrl: "https://github.com/joaosilva/sistema-gerenciamento",
      liveUrl: "https://sistema-demo.vercel.app",
    },
    {
      title: "API REST com Node.js",
      description: "API completa com autenticação, CRUD e documentação automática usando tecnologias modernas.",
      technologies: ["Node.js", "Express", "MongoDB"],
      githubUrl: "https://github.com/joaosilva/api-nodejs",
    },
    {
      title: "App de Clima",
      description: "Aplicação que consome APIs externas para mostrar informações meteorológicas com interface limpa.",
      technologies: ["JavaScript", "CSS", "API"],
      githubUrl: "https://github.com/joaosilva/app-clima",
      liveUrl: "https://clima-app-demo.netlify.app",
    },
    {
      title: "Calculadora Avançada",
      description: "Calculadora com histórico de operações e interface moderna, desenvolvida para praticar lógica.",
      technologies: ["React", "CSS Modules"],
      githubUrl: "https://github.com/joaosilva/calculadora",
      liveUrl: "https://calculadora-demo.surge.sh",
    },
  ];

  return (
    <section id="projetos" className="py-20 section-padding bg-muted/30">
      <div className="container-max">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Meus Projetos
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Uma seleção dos projetos que desenvolvi durante minha jornada de aprendizado
          </p>
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              {...project}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;