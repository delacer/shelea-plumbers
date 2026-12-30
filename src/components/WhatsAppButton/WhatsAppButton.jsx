
import { MessageCircle } from "lucide-react";
import "./WhatsAppButton.css";

function WhatsAppButton() {
  const message = encodeURIComponent(
    "Hello Shelea Plumbers, I would like to make a plumbing enquiry."
  );

  return (
    <a
      href={`https://wa.me/27729336594?text=${message}`}
      className="floating-whatsapp"
      target="_blank"
      rel="noreferrer"
      aria-label="Contact Shelea Plumbers on WhatsApp"
    >
      <MessageCircle size={27} />
      <span>Chat with us</span>
    </a>
  );
}

export default WhatsAppButton;
