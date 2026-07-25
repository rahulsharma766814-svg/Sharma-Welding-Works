import { FaPhoneAlt } from "react-icons/fa";

function CallButton() {
  return (
    <a
      href="tel:+917668148701,7500657357"
      className="fixed bottom-24 right-6 bg-orange-500 hover:bg-orange-600 text-white p-4 rounded-full shadow-xl text-2xl z-50 transition"
    >
      <FaPhoneAlt />
    </a>
  );
}

export default CallButton;