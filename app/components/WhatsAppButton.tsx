import { MessageCircle, Phone } from 'lucide-react';

export default function WhatsAppButton() {
  return (
    <a
      className="whatsapp-float"
      href="https://wa.me/256708227978"
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Pearl Luxe on WhatsApp"
      title="Chat on WhatsApp"
    >
      <span className="whatsapp-pulse" aria-hidden="true" />
      <span className="whatsapp-count" aria-hidden="true">1</span>
      <span className="whatsapp-icon" aria-hidden="true">
        <MessageCircle size={27} strokeWidth={2.3} />
        <Phone className="whatsapp-phone" size={13} strokeWidth={2.8} />
      </span>
      <span className="whatsapp-tooltip" aria-hidden="true">
        Chat on WhatsApp <i />
      </span>
    </a>
  );
}
