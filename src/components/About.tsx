import { History, Users, Target } from "lucide-react";
import aboutImage from "@/assets/about-section.jpg";

const About = () => {
  return (
    <section id="sobre" className="py-10 sm:py-12 md:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8 sm:mb-10 md:mb-12 lg:mb-16">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-3 sm:mb-4">Nossa história</h2>
            <div className="w-12 sm:w-16 md:w-20 h-1 bg-primary mx-auto mb-3 sm:mb-4 md:mb-6"></div>
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground px-4">
              Uma trajetória de mais de três décadas dedicada à defesa dos direitos previdenciários
            </p>
          </div>

          <div className="bg-card rounded-xl shadow-lg p-5 sm:p-6 md:p-8 lg:p-10 xl:p-12 mb-6 sm:mb-8 md:mb-10 lg:mb-12 border border-border">
            <div className="flex items-start gap-3 sm:gap-4 mb-6">
              <History className="h-6 w-6 sm:h-8 sm:w-8 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg sm:text-xl font-semibold text-card-foreground mb-3 sm:mb-4">Desde 1986</h3>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-3 sm:mb-4">
                  O escritório Arlindo Antonio Bolzan Advogados Associados teve início em 1986, quando seu fundador, Arlindo Antonio Bolzan, formou-se em Direito pela Universidade Federal de Santa Maria (UFSM) e iniciou suas atividades profissionais na advocacia.
                </p>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-3 sm:mb-4">
                  Desde o princípio, o escritório direcionou sua atuação ao Regime Geral de Previdência Social, especialmente em demandas voltadas contra o INSS, consolidando-se como referência na área previdenciária ao longo das décadas.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 sm:gap-4">
              <Users className="h-6 w-6 sm:h-8 sm:w-8 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg sm:text-xl font-semibold text-card-foreground mb-3 sm:mb-4">Nova geração</h3>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-3 sm:mb-4">
                  Com o passar dos anos, a experiência e o compromisso do fundador inspiraram uma nova geração. Ingressaram no escritório seus filhos e atuais sócios, Cassiano Tassinari Bolzan, formado em 2001 pela UFSM, e Diogo Tassinari Bolzan, formado em 2004 pela Universidade Franciscana (UFN), que trouxeram renovação e atualização à prática jurídica da família.
                </p>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  Hoje, o escritório mantém sua essência: tradição, ética e excelência técnica, com atuação especializada em Direito Previdenciário, sempre comprometido em assegurar os direitos de seus clientes e contribuir para a efetivação da justiça social.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 md:gap-6 mb-6 sm:mb-8">
            <div className="bg-card rounded-xl shadow-md p-5 sm:p-6 md:p-8 border border-border">
              <Target className="h-8 w-8 sm:h-10 sm:w-10 text-primary mb-3 sm:mb-4" />
              <h3 className="text-lg sm:text-xl font-semibold text-card-foreground mb-2 sm:mb-3">Missão</h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Garantir a defesa dos direitos previdenciários com excelência técnica, transparência e comprometimento, proporcionando tranquilidade aos nossos clientes na busca pelo reconhecimento e manutenção de seus benefícios.
              </p>
            </div>

            <div className="bg-card rounded-xl shadow-md p-5 sm:p-6 md:p-8 border border-border">
              <Target className="h-8 w-8 sm:h-10 sm:w-10 text-primary mb-3 sm:mb-4" />
              <h3 className="text-lg sm:text-xl font-semibold text-card-foreground mb-2 sm:mb-3">Visão</h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Ser reconhecido como um escritório de advocacia de referência regional em direito previdenciário, pela qualidade técnica, comprometimento ético e atendimento humanizado.
              </p>
            </div>
          </div>

          {/* Imagem decorativa */}
          <div className="mb-6 sm:mb-8 rounded-xl overflow-hidden shadow-lg">
            <img 
              src={aboutImage} 
              alt="Documentos previdenciários e materiais de trabalho"
              className="w-full h-40 sm:h-48 md:h-64 lg:h-80 object-cover"
            />
          </div>

          <div className="bg-card rounded-xl shadow-md p-5 sm:p-6 md:p-8 mt-4 sm:mt-6 border border-border">
            <h3 className="text-lg sm:text-xl font-semibold text-card-foreground mb-4 sm:mb-6 text-center">Nossos valores</h3>
            <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <h4 className="font-semibold text-foreground mb-2">• Ética e transparência</h4>
                <p className="text-sm text-muted-foreground mb-4">Atuar com integridade, respeito e honestidade em todas as relações.</p>
                
                <h4 className="font-semibold text-foreground mb-2">• Tradição e inovação</h4>
                <p className="text-sm text-muted-foreground mb-4">Honrar nossa história desde 1986, aliando experiência e atualização constante.</p>
                
                <h4 className="font-semibold text-foreground mb-2">• Comprometimento</h4>
                <p className="text-sm text-muted-foreground">Dedicação total à causa de cada cliente, com responsabilidade e seriedade.</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-foreground mb-2">• Excelência técnica</h4>
                <p className="text-sm text-muted-foreground mb-4">Busca contínua pelo conhecimento e pela qualidade nos serviços prestados.</p>
                
                <h4 className="font-semibold text-foreground mb-2">• Respeito e humanização</h4>
                <p className="text-sm text-muted-foreground mb-4">Valorizar as pessoas e suas histórias, garantindo atendimento próximo e empático.</p>
                
                <h4 className="font-semibold text-foreground mb-2">• Trabalho em equipe</h4>
                <p className="text-sm text-muted-foreground">União e colaboração entre os profissionais para alcançar os melhores resultados.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
