const About = () => {
  return (
    <section id="sobre" className="py-20 section-padding">
      <div className="container-max">
        <div className="max-w-3xl mx-auto text-center">
          {/* Section title */}
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
            Sobre mim
          </h2>
          
          {/* Content */}
          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <p className="text-lg">
              Sou um estudante de programação dedicado e apaixonado por tecnologia. 
              Atualmente, estou me especializando em desenvolvimento web moderno, 
              com foco em criar aplicações que combinem funcionalidade e design.
            </p>
            
            <p className="text-lg">
              Meu objetivo é me tornar um desenvolvedor full-stack capaz de 
              transformar ideias em soluções digitais eficientes e elegantes. 
              Estou sempre em busca de novos desafios e oportunidades para 
              aprender e crescer profissionalmente.
            </p>
            
            <p className="text-lg">
              Quando não estou programando, gosto de explorar novas tecnologias, 
              contribuir para projetos open source e compartilhar conhecimento 
              com a comunidade de desenvolvedores.
            </p>
          </div>

          {/* Skills or interests could go here */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            {["JavaScript", "React", "TypeScript", "Node.js", "Python", "Git", "SQL", "CSS"].map((skill) => (
              <div
                key={skill}
                className="py-2 px-4 bg-muted rounded-lg text-muted-foreground font-medium"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;