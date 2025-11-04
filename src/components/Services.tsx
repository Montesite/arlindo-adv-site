import { FileText, Briefcase, UserCheck, Clock, Heart, Landmark } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import servicesImage from "@/assets/services-icon.jpg";
import whatsappIcon from "@/assets/whatsapp-icon.png";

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
    <section id="areas" className="py-10 sm:py-12 md:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 sm:mb-10 md:mb-12 lg:mb-16">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-3 sm:mb-4">Áreas de atuação</h2>
            <div className="w-12 sm:w-16 md:w-20 h-1 bg-primary mx-auto mb-3 sm:mb-4 md:mb-6"></div>
            
            {/* Imagem decorativa */}
            <div className="mb-4 sm:mb-6 rounded-xl overflow-hidden shadow-lg max-w-2xl mx-auto">
              <img 
                src={servicesImage} 
                alt="Martelo da justiça e livros jurídicos"
                className="w-full h-28 sm:h-32 md:h-40 lg:h-48 object-cover"
              />
            </div>
            
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-3xl mx-auto px-4">
              O escritório Arlindo Antonio Bolzan Advogados Associados atua de forma destacada no Direito Previdenciário, área que representa sua principal especialização desde a fundação, em 1986, com ampla experiência em demandas relacionadas ao Regime Geral de Previdência Social.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 mb-6 sm:mb-8 md:mb-10 lg:mb-12">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className="border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <CardHeader className="p-4 sm:p-6">
                    <Icon className="h-10 w-10 sm:h-12 sm:w-12 text-primary mb-2 sm:mb-3" />
                    <CardTitle className="text-lg sm:text-xl">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-4 sm:p-6 pt-0">
                    <CardDescription className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="bg-card rounded-xl shadow-md p-5 sm:p-6 md:p-8 border border-border">
            <h3 className="text-base sm:text-lg md:text-xl font-semibold text-card-foreground mb-3 sm:mb-4 text-center">Assessoria jurídica completa</h3>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed text-center max-w-3xl mx-auto mb-5 sm:mb-6">
              Ao longo dos anos, expandimos nossa atuação para oferecer assessoria jurídica completa, sempre com o objetivo de atender às necessidades específicas de cada cliente, com ética, dedicação e excelência técnica.
            </p>
            <div className="flex justify-center">
              <Button 
                className="bg-[#25D366] text-white hover:bg-[#20BA5A] text-sm sm:text-base"
                size="lg"
                asChild
              >
                <a 
                  href="https://wa.me/555532217525?text=Olá!%20Gostaria%20de%20mais%20informações%20sobre%20os%20serviços."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center"
                >
                  <img src={whatsappIcon} alt="WhatsApp" className="mr-2 h-5 w-5" />
                  Tire suas dúvidas no WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
