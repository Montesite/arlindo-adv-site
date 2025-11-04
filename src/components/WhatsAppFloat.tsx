import whatsappIcon from "@/assets/whatsapp-icon.png";

const WhatsAppFloat = () => {
  const phoneNumber = "555532217525"; // (55) 3221.7525
  const message = "Olá! Gostaria de falar sobre serviços de advocacia previdenciária.";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 lg:bottom-8 lg:right-8 z-50 transition-transform hover:scale-110 active:scale-95"
      aria-label="Fale conosco pelo WhatsApp"
    >
      <img 
        src={whatsappIcon} 
        alt="WhatsApp" 
        className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-18 lg:h-18 drop-shadow-lg"
      />
    </a>
  );
};

export default WhatsAppFloat;
