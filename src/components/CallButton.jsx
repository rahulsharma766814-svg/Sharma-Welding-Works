import { FaPhoneAlt } from "react-icons/fa";

function CallButton() {
  return (
    <a
      href="tel:+917668148701"
      className="fixed bottom-24 right-6 bg-orange-500 text-white p-4 rounded-full shadow-lg hover:scale-110 transition duration-300 z-50"
    >
      <FaPhoneAlt size={24} />
    </a>
  );
}

export default CallButton;