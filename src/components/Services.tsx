import { FileText, Briefcase, UserCheck, Clock, Heart, Landmark } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const Services = () => {
  const services = [
    {
      icon: FileText,
      title: "Aposentadorias",
      description: "Por tempo de contribuição, idade, invalidez e especial. Análise completa do seu histórico previdenciário.",
    },
    {
      icon: Briefcase,
      title: "Revisão de benefícios",
      description: "Revisão de aposentadorias e pensões para garantir o valor correto do seu benefício.",
    },
    {
      icon: UserCheck,
      title: "Auxílios",
      description: "Auxílio-doença, auxílio-acidente e outros benefícios por incapacidade.",
    },
    {
      icon: Clock,
      title: "Reconhecimento de tempo",
      description: "Tempo especial, rural, e conversões para garantir sua aposentadoria mais cedo.",
    },
    {
      icon: Heart,
      title: "Pensão por morte",
      description: "Assessoria completa para familiares em processos de pensão.",
    },
    {
      icon: Landmark,
      title: "Ações contra o INSS",
      description: "Representação em demandas judiciais e administrativas junto ao Instituto Nacional do Seguro Social.",
    },
  ];

  return (
    <section id="areas" className="py-20 px-4">
      <div className="container mx-auto">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Áreas de atuação</h2>
            <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              O escritório Arlindo Antonio Bolzan Advogados Associados atua de forma destacada no Direito Previdenciário, área que representa sua principal especialização desde a fundação, em 1986, com ampla experiência em demandas relacionadas ao Regime Geral de Previdência Social.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className="border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <CardHeader>
                    <Icon className="h-12 w-12 text-primary mb-3" />
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-muted-foreground leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="bg-card rounded-xl shadow-md p-8 border border-border">
            <h3 className="text-xl font-semibold text-card-foreground mb-4 text-center">Assessoria jurídica completa</h3>
            <p className="text-muted-foreground leading-relaxed text-center max-w-3xl mx-auto">
              Ao longo dos anos, expandimos nossa atuação para oferecer assessoria jurídica completa, sempre com o objetivo de atender às necessidades específicas de cada cliente, com ética, dedicação e excelência técnica.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
