import digitalCook from "../assets/siteimage.png"
import analyzeCode from "../assets/analisador-codigo.png"
import ProjectCard from "./ProjectCard";
const Projects = () => {
  const projects = [
    {
      title: "Digital Cook",
      description: "Sistema web para criação de receitas, administradores podem criar, atualizar e deletar receitas. Front feito pelo lovable, projeto foi criado no intuito de aprender e masterizar o backend.",
      technologies: ["React", "TypeScript", "Tailwind", "Node", "Prisma"],
      githubUrl: "https://github.com/Gabriel-Vital/projeto-receitas-front.git",
      liveUrl: "https://projeto-receitas-front.vercel.app",
      imageUrl: digitalCook
    },
    {
      title: "Analisador de código com gemini",
      description: "Um simples sistema que análisa um código informa um ou mais problemas nesse código, informando logo depois uma solução.",
      technologies: ["React", "Api gemini"],
      githubUrl: "https://github.com/Gabriel-Vital/analisador-de-codigo-gemini.git",
      liveUrl: "https://analisador-de-codigo-gemini.vercel.app",
      imageUrl: analyzeCode
    },
  ];

  return (
    <section id="projetos" className="py-20 section-padding bg-muted/30">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Meus Projetos
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Uma seleção dos projetos que desenvolvi durante minha jornada de aprendizado
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              {...project}
            />
          ))}
        </div>

        <div className="text-center text-3xl text-muted-foreground max-w-2xl mx-auto pt-12">Mais projetos estão sendo feitos!</div>
      </div>
    </section>
  );
};

export default Projects;