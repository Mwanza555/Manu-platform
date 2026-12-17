import { Phone } from "lucide-react";

import { contactInfo } from "../../data";
import SocialIcon from "../ui/SocialIcon";

const ContactChannels = () => {
  const whatsappNumber = contactInfo.whatsapp.replace(/\D/g, "");
  const phoneNumber = contactInfo.phone.replace(/\D/g, "");

  return (
    <section className="contact-v3-channels" aria-labelledby="contact-channels-title">
      <h2 id="contact-channels-title">Contacter Manu</h2>
      <p>Choisissez comment échanger.</p>
      <div className="contact-v3-actions">
        <a
          href={`https://wa.me/${whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          className="manu-button manu-button-copper"
        >
          <SocialIcon platform="whatsapp" />
          Écrire à Manu sur WhatsApp
        </a>
        <a href={`tel:+${phoneNumber}`} className="manu-button contact-v3-phone">
          <Phone aria-hidden="true" size={20} strokeWidth={1.7} />
          <span>
            Appeler Manu
            <small>{contactInfo.phone}</small>
          </span>
        </a>
      </div>
    </section>
  );
};

export default ContactChannels;
