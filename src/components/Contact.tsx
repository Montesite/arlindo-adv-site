import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import contactImage from "@/assets/contact-section.jpg";
import whatsappIcon from "@/assets/whatsapp-icon.png";

const Contact = () => {
  return (
    <section id="contato" className="py-10 sm:py-12 md:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8 sm:mb-10 md:mb-12 lg:mb-16">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-3 sm:mb-4">Entre em contato</h2>
            <div className="w-12 sm:w-16 md:w-20 h-1 bg-primary mx-auto mb-3 sm:mb-4 md:mb-6"></div>
            
            {/* Imagem decorativa */}
            <div className="mb-4 sm:mb-6 rounded-xl overflow-hidden shadow-lg max-w-3xl mx-auto">
              <img 
                src={contactImage} 
                alt="Escritório de advocacia profissional"
                className="w-full h-32 sm:h-40 md:h-48 lg:h-56 object-cover"
              />
            </div>
            
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground px-4">
              Estamos prontos para atender você e defender seus direitos previdenciários
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 md:gap-8">
            <div className="space-y-4 sm:space-y-6">
              <div className="bg-card rounded-xl shadow-md p-4 sm:p-6 border border-border">
                <div className="flex items-start gap-3 sm:gap-4">
                  <MapPin className="h-5 w-5 sm:h-6 sm:w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-sm sm:text-base font-semibold text-card-foreground mb-1 sm:mb-2">Endereço</h3>
                    <p className="text-sm sm:text-base text-muted-foreground">Rua Marechal Floriano Peixoto, 1394</p>
                    <p className="text-sm sm:text-base text-muted-foreground">Santa Maria - RS</p>
                  </div>
                </div>
              </div>

              <div className="bg-card rounded-xl shadow-md p-4 sm:p-6 border border-border">
                <div className="flex items-start gap-3 sm:gap-4">
                  <Phone className="h-5 w-5 sm:h-6 sm:w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-sm sm:text-base font-semibold text-card-foreground mb-1 sm:mb-2">Telefone</h3>
                    <a 
                      href="tel:+555532217525" 
                      className="text-sm sm:text-base text-muted-foreground hover:text-primary transition-colors"
                    >
                      (55) 3221.7525
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-card rounded-xl shadow-md p-4 sm:p-6 border border-border">
                <div className="flex items-start gap-3 sm:gap-4">
                  <Mail className="h-5 w-5 sm:h-6 sm:w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-sm sm:text-base font-semibold text-card-foreground mb-1 sm:mb-2">E-mail</h3>
                    <a 
                      href="mailto:aabolzan.advogados@gmail.com" 
                      className="text-sm sm:text-base text-muted-foreground hover:text-primary transition-colors break-all"
                    >
                      aabolzan.advogados@gmail.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-card rounded-xl shadow-md p-4 sm:p-6 border border-border">
                <div className="flex items-start gap-3 sm:gap-4">
                  <Clock className="h-5 w-5 sm:h-6 sm:w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-sm sm:text-base font-semibold text-card-foreground mb-1 sm:mb-2">Horário de atendimento</h3>
                    <p className="text-sm sm:text-base text-muted-foreground">Segunda a sexta</p>
                    <p className="text-sm sm:text-base text-muted-foreground">08:00 às 11:30 e 13:30 às 17:30</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-xl shadow-md p-5 sm:p-6 md:p-8 border border-border flex flex-col justify-center">
              <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-card-foreground mb-4 sm:mb-5 md:mb-6">Agende uma consulta</h3>
              <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-5 md:mb-6 leading-relaxed">
                Nossa equipe está pronta para analisar seu caso e oferecer a melhor solução jurídica para seus direitos previdenciários. Entre em contato conosco para agendar uma consulta.
              </p>
              <div className="space-y-4">
                <Button 
                  className="w-full bg-[#25D366] text-white hover:bg-[#20BA5A]"
                  size="lg"
                  asChild
                >
                  <a 
                    href="https://wa.me/555532217525?text=Olá!%20Gostaria%20de%20agendar%20uma%20consulta."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center"
                  >
                    <img src={whatsappIcon} alt="WhatsApp" className="mr-2 h-5 w-5" />
                    WhatsApp
                  </a>
                </Button>
                <Button 
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  size="lg"
                  asChild
                >
                  <a href="tel:+555532217525">
                    <Phone className="mr-2 h-5 w-5" />
                    Ligar agora
                  </a>
                </Button>
                <Button 
                  variant="outline"
                  className="w-full border-primary/60 text-primary hover:bg-primary/10"
                  size="lg"
                  asChild
                >
                  <a href="mailto:aabolzan.advogados@gmail.com">
                    <Mail className="mr-2 h-5 w-5" />
                    Enviar e-mail
                  </a>
                </Button>
              </div>
              <div className="mt-8 pt-6 border-t border-border">
                <p className="text-sm text-muted-foreground text-center">
                  <span className="font-semibold">CNPJ:</span> 07.993.385/0001-84
                </p>
                <p className="text-sm text-muted-foreground text-center mt-1">
                  <span className="font-semibold">OAB/RS:</span> 2.790
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
