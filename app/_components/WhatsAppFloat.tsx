import { WhatsAppIcon } from "./Icons";
import { ENQUIRY_MESSAGE, waLink } from "../_lib/site";

export default function WhatsAppFloat() {
  return (
    <a
      className="whatsapp-float"
      href={waLink(ENQUIRY_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
    >
      <WhatsAppIcon />
    </a>
  );
}
