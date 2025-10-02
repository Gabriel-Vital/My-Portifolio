import { useState, useRef, useEffect } from 'react';

const About = () => {
  const skills = [
    { name: "JavaScript", level: 80 },
    { name: "React", level: 80 },
    { name: "Git", level: 85 },
    { name: "Node.js", level: 90 },
    { name: "MongoDB", level: 65 },
    { name: "Supabase", level: 60 },
    { name: "Tailwind", level: 95 },
  ];

  const [currentLevels, setCurrentLevels] = useState(skills.map(() => 0));
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);

            skills.forEach((skill, index) => {

              setTimeout(() => {
                setCurrentLevels(prevLevels => {
                  const newLevels = [...prevLevels];
                  newLevels[index] = skill.level;
                  return newLevels;
                });
              }, index * 100);
            });
          }
        });
      },
      { threshold: 0.4 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, [hasAnimated, skills]);

  return (
    <section id="sobre" className="py-20 section-padding" ref={sectionRef}>
      <div className="container-max">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="text-foreground space-y-5">
            <h2 className="text-3xl md:text-4xl font-bold mb-8">
              Sobre mim
            </h2>
            <p className="text-lg leading-relaxed">
              Sou um estudante de programação dedicado e apaixonado por
              tecnologia. Atualmente, estou me especializando em desenvolvimento
              fullStack.
            </p>
            <p className="text-lg leading-relaxed">
              Meu objetivo é me tornar um desenvolvedor capaz de transformar
              ideias em sistemas digitais eficientes e problemas diversos em
              soluções. Estou sempre em busca de novos desafios e oportunidades
              para aprender e crescer profissionalmente.
            </p>
          </div>
          
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-6">
              Minhas Habilidades
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {skills.map((skill, index) => (
                <div 
                  key={skill.name}
                  className="bg-muted rounded-lg p-4 border border-border hover:border-blue-500 transition-colors duration-300"
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-foreground">
                      {skill.name}
                    </span>
                    <span className="text-blue-500 font-semibold">
                      {currentLevels[index]}%
                    </span>
                  </div>
                  
                  <div className="w-full bg-background rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-blue-400 to-blue-500 h-full rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${currentLevels[index]}%` }}
                    ></div>
                  </div>
                  
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;