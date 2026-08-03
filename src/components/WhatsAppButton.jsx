import { FaWhatsapp } from "react-icons/fa";

function WhatsAppButton() {
  const phone = "917668148701";
  const message =
    "Hello Sharma Welding Works, I need welding/fabrication services.";

  return (
    <a
      href={`https://wa.me/${phone}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 w-16 h-16 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-all duration-300 z-50"
    >
      <FaWhatsapp className="text-white text-3xl" />
    </a>
  );
}

export default WhatsAppButton;