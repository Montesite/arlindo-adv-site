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
      className="fixed bottom-6 right-6 z-50 transition-transform hover:scale-110"
      aria-label="Fale conosco pelo WhatsApp"
    >
      <img 
        src={whatsappIcon} 
        alt="WhatsApp" 
        className="w-14 h-14 sm:w-16 sm:h-16 drop-shadow-lg"
      />
    </a>
  );
};

export default WhatsAppFloat;
