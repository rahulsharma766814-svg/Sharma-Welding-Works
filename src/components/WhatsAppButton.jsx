import { FaWhatsapp } from "react-icons/fa";

function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/917668148701?text=Hello%20Sharma%20Welding%20Works,%20I%20need%20welding%20services."
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg hover:scale-110 transition duration-300 z-50"
    >
      <FaWhatsapp size={30} />
    </a>
  );
}

export default WhatsAppButton;
