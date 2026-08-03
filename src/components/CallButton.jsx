import { FaPhoneAlt } from "react-icons/fa";

function CallButton() {
  return (
    <a
      href="tel:+917668148701"
      className="fixed bottom-24 right-6 w-16 h-16 bg-[#C0C0C0] hover:bg-gray-300 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-all duration-300 z-50"
    >
      <FaPhoneAlt className="text-black text-2xl" />
    </a>
  );
}

export default CallButton;