import { Button } from "@/components/ui/button";
import { Scale, Shield, Award } from "lucide-react";
import heroBackground from "@/assets/hero-background.jpg";
import whatsappIcon from "@/assets/whatsapp-icon.png";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="relative pt-20 sm:pt-24 md:pt-28 lg:pt-32 xl:pt-36 pb-10 sm:pb-12 md:pb-16 lg:pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBackground})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-background/80 via-background/75 to-background/80" />
      
      <div className="container mx-auto relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-4 sm:mb-6 md:mb-8 animate-fade-in">
            <img 
              src="/logo.png" 
              alt="Arlindo Antonio Bolzan Advogados Associados" 
              className="h-20 sm:h-24 md:h-28 lg:h-32 xl:h-36 w-auto mx-auto mb-3 sm:mb-4 md:mb-6"
            />
          </div>

          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-bold text-foreground mb-3 sm:mb-4 md:mb-6 animate-fade-in px-2">
            Arlindo Antonio Bolzan Advogados Associados
          </h1>

          <h2 className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-muted-foreground mb-5 sm:mb-6 md:mb-8 animate-fade-in px-2 leading-relaxed max-w-3xl mx-auto">
            Excelência em direito previdenciário desde 1986, defendendo seus direitos com tradição, ética e comprometimento
          </h2>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 md:gap-5 justify-center mb-6 sm:mb-8 md:mb-10 lg:mb-12 animate-fade-in px-2">
            <Button 
              size="lg"
              asChild
              className="bg-[#25D366] text-white hover:bg-[#20BA5A] shadow-lg text-sm sm:text-base"
            >
              <a 
                href="https://wa.me/555532217525?text=Olá!%20Gostaria%20de%20falar%20sobre%20serviços%20de%20advocacia%20previdenciária."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center"
              >
                <img src={whatsappIcon} alt="WhatsApp" className="mr-2 h-5 w-5" />
                Fale conosco no WhatsApp
              </a>
            </Button>
            <Button 
              size="lg"
              variant="outline"
              onClick={() => scrollToSection("sobre")}
              className="border-primary/60 text-primary hover:bg-primary/10 text-sm sm:text-base"
            >
              Conheça nossa história
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 md:gap-6 max-w-3xl mx-auto animate-fade-in px-2">
            <div className="flex flex-col items-center p-3 sm:p-4 md:p-6 rounded-lg bg-card border border-border shadow-sm hover:shadow-md transition-shadow">
              <Scale className="h-7 sm:h-8 md:h-10 w-7 sm:w-8 md:w-10 text-primary mb-2 sm:mb-3" />
              <h3 className="font-semibold text-card-foreground mb-1 sm:mb-2 text-xs sm:text-sm md:text-base">Tradição</h3>
              <p className="text-xs sm:text-sm text-muted-foreground text-center">Mais de 35 anos de experiência</p>
            </div>
            
            <div className="flex flex-col items-center p-3 sm:p-4 md:p-6 rounded-lg bg-card border border-border shadow-sm hover:shadow-md transition-shadow">
              <Shield className="h-7 sm:h-8 md:h-10 w-7 sm:w-8 md:w-10 text-primary mb-2 sm:mb-3" />
              <h3 className="font-semibold text-card-foreground mb-1 sm:mb-2 text-xs sm:text-sm md:text-base">Ética</h3>
              <p className="text-xs sm:text-sm text-muted-foreground text-center">Transparência e integridade</p>
            </div>
            
            <div className="flex flex-col items-center p-3 sm:p-4 md:p-6 rounded-lg bg-card border border-border shadow-sm hover:shadow-md transition-shadow">
              <Award className="h-7 sm:h-8 md:h-10 w-7 sm:w-8 md:w-10 text-primary mb-2 sm:mb-3" />
              <h3 className="font-semibold text-card-foreground mb-1 sm:mb-2 text-xs sm:text-sm md:text-base">Excelência</h3>
              <p className="text-xs sm:text-sm text-muted-foreground text-center">Comprometimento total</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
