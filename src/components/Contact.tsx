import { Mail, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";

const Contact = () => {
  const contacts = [
    {
      icon: Mail,
      label: "Email",
      value: "gabrieldesv109@email.com",
      href: "mailto:gabrieldesv109@gmail.com",
    },
    {
      icon: Github,
      label: "GitHub",
      value: "github.com/Gabriel-Vital",
      href: "https://github.com/Gabriel-Vital",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "https://www.linkedin.com/in/gabriel-de-sousa-vital-78002b2b6/",
      href: "https://www.linkedin.com/in/gabriel-de-sousa-vital-78002b2b6/",
    },
  ];

  return (
    <section id="contato" className="py-20 section-padding">
      <div className="container-max">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Vamos conversar?
          </h2>
          <p className="text-lg text-muted-foreground mb-12">
            Estou sempre aberto a novas oportunidades e conversas interessantes. 
            Entre em contato!
          </p>

          <div className="space-y-5">
            {contacts.map((contact, index) => {
              const Icon = contact.icon;
              return (
                <Button
                  key={index}
                  variant="outline"
                  size="lg"
                  onClick={() => window.open(contact.href, "_blank")}
                  className="w-full group justify-start"
                >
                  <Icon className="w-5 h-5 mr-3 group-hover:scale-110 transition-transform" />
                  <div className="text-left">
                    <div className="text-sm text-muted-foreground">
                      {contact.label}
                    </div>
                    <div className="font-medium">
                      {contact.value}
                    </div>
                  </div>
                </Button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;