import { Phone } from "lucide-react";

import { contactInfo } from "../../data";

const ContactChannels = () => {
  const whatsappNumber = contactInfo.whatsapp.replace(/\D/g, "");
  const phoneNumber = contactInfo.phone.replace(/\D/g, "");

  return (
    <div className="w-full max-w-[470px] rounded-[26px] bg-[#E6D2B9] p-6 text-[#351909] sm:p-8 lg:justify-self-end">
      <h2 className="text-2xl font-semibold leading-tight tracking-[-0.04em] sm:text-3xl">
        Contact direct
      </h2>
      <div className="mt-5 flex flex-col gap-2">
        <a
          href={`https://wa.me/${whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 w-fit max-w-full items-center justify-center rounded-full bg-[#351909] px-5 py-2 text-sm font-semibold text-[#E6D2B9] transition-colors hover:bg-[#351909]/85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#351909]"
        >
          Écrire à Manu sur WhatsApp
        </a>
        <a
          href={`tel:+${phoneNumber}`}
          className="inline-flex min-h-11 w-fit items-center gap-3 rounded-sm text-sm font-semibold underline-offset-4 hover:text-[#883F1E] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#351909]"
        >
          <Phone aria-hidden="true" size={16} strokeWidth={1.7} />
          {contactInfo.phone}
        </a>
      </div>
    </div>
  );
};

export default ContactChannels;
