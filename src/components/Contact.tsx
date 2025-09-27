import { Mail, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";

const Contact = () => {
  const contacts = [
    {
      icon: Mail,
      label: "Email",
      value: "joao.silva@email.com",
      href: "mailto:joao.silva@email.com",
    },
    {
      icon: Github,
      label: "GitHub",
      value: "github.com/joaosilva",
      href: "https://github.com/joaosilva",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/joaosilva",
      href: "https://linkedin.com/in/joaosilva",
    },
  ];

  return (
    <section id="contato" className="py-20 section-padding">
      <div className="container-max">
        <div className="max-w-2xl mx-auto text-center">
          {/* Section header */}
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Vamos conversar?
          </h2>
          <p className="text-lg text-muted-foreground mb-12">
            Estou sempre aberto a novas oportunidades e conversas interessantes. 
            Entre em contato!
          </p>

          {/* Contact links */}
          <div className="space-y-4">
            {contacts.map((contact, index) => {
              const Icon = contact.icon;
              return (
                <Button
                  key={index}
                  variant="outline"
                  size="lg"
                  onClick={() => window.open(contact.href, "_blank")}
                  className="w-full max-w-md group justify-start"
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

      {/* Footer */}
      <div className="mt-16 pt-8 border-t border-border text-center">
        <p className="text-sm text-muted-foreground">
          © 2024 João Silva. Desenvolvido com React e Tailwind CSS.
        </p>
      </div>
    </section>
  );
};

export default Contact;