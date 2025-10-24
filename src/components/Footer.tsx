import { MapPin, Phone, Mail, Scale } from "lucide-react";

const Footer = () => {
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
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-6 sm:mb-8">
          {/* Logo e Descrição */}
          <div className="sm:col-span-2 lg:col-span-1">
            <img 
              src="/logo.png" 
              alt="Arlindo Antonio Bolzan Advogados Associados" 
              className="h-12 sm:h-14 lg:h-16 w-auto mb-3 sm:mb-4 brightness-0 invert"
            />
            <p className="text-xs sm:text-sm text-secondary-foreground/80 leading-relaxed">
              Tradição e excelência em direito previdenciário desde 1986. Defendendo seus direitos com ética e comprometimento.
            </p>
          </div>

          {/* Navegação Rápida */}
          <div>
            <h3 className="font-semibold text-base sm:text-lg mb-3 sm:mb-4 flex items-center gap-2">
              <Scale className="h-4 w-4 sm:h-5 sm:w-5" />
              Navegação
            </h3>
            <ul className="space-y-1 sm:space-y-2">
              <li>
                <button 
                  onClick={() => scrollToSection("hero")}
                  className="text-xs sm:text-sm text-secondary-foreground/80 hover:text-secondary-foreground transition-colors"
                >
                  Início
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("sobre")}
                  className="text-xs sm:text-sm text-secondary-foreground/80 hover:text-secondary-foreground transition-colors"
                >
                  Sobre nós
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("areas")}
                  className="text-xs sm:text-sm text-secondary-foreground/80 hover:text-secondary-foreground transition-colors"
                >
                  Áreas de atuação
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("contato")}
                  className="text-xs sm:text-sm text-secondary-foreground/80 hover:text-secondary-foreground transition-colors"
                >
                  Contato
                </button>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="font-semibold text-base sm:text-lg mb-3 sm:mb-4">Contato</h3>
            <ul className="space-y-2 sm:space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="h-3 w-3 sm:h-4 sm:w-4 mt-1 flex-shrink-0" />
                <span className="text-xs sm:text-sm text-secondary-foreground/80">
                  Rua Marechal Floriano Peixoto, 1394<br />
                  Santa Maria - RS
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="h-3 w-3 sm:h-4 sm:w-4 mt-1 flex-shrink-0" />
                <a 
                  href="tel:+555532217525"
                  className="text-xs sm:text-sm text-secondary-foreground/80 hover:text-secondary-foreground transition-colors"
                >
                  (55) 3221.7525
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-3 w-3 sm:h-4 sm:w-4 mt-1 flex-shrink-0" />
                <a 
                  href="mailto:aabolzan.advogados@gmail.com"
                  className="text-xs sm:text-sm text-secondary-foreground/80 hover:text-secondary-foreground transition-colors break-all"
                >
                  aabolzan.advogados@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Linha divisória */}
        <div className="border-t border-secondary-foreground/20 pt-4 sm:pt-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-2 sm:gap-4 text-xs sm:text-sm text-secondary-foreground/70">
            <p className="text-center sm:text-left">
              © {new Date().getFullYear()} Arlindo Antonio Bolzan Advogados Associados. Todos os direitos reservados.
            </p>
            <p className="text-center sm:text-right">
              <span className="font-semibold">OAB/RS:</span> 2.790 | <span className="font-semibold">CNPJ:</span> 07.993.385/0001-84
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
