import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  const scrollToProjects = () => {
    const element = document.getElementById("projetos");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="inicio" className="min-h-screen flex items-center section-padding">
      <div className="container-max w-full">
        <div className="text-center space-y-8">
          {/* Main content */}
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">
              Olá, eu sou{" "}
              <span className="text-gradient">João Silva</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Estudante de programação apaixonado por criar soluções digitais inovadoras
            </p>
          </div>

          {/* CTA Button */}
          <div className="pt-4">
            <Button
              onClick={scrollToProjects}
              size="lg"
              className="group"
            >
              Ver meus projetos
              <ChevronDown className="ml-2 w-4 h-4 transition-transform group-hover:translate-y-1" />
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-6 h-6 text-muted-foreground" />
      </div>
    </section>
  );
};

export default Hero;