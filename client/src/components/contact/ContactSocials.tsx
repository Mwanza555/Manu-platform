import type { ReactNode } from "react";

import { socialLinks } from "../../data";
import type { SocialLink } from "../../types";
import Container from "../ui/Container";

const SocialIcon = ({ platform }: { platform: SocialLink["platform"] }) => {
  const icons: Partial<Record<SocialLink["platform"], ReactNode>> = {
    instagram: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
      </>
    ),
    facebook: (
      <path d="M14.2 21v-8.1h2.7l.4-3.2h-3.1V7.6c0-.9.3-1.5 1.6-1.5h1.7V3.2a20 20 0 0 0-2.5-.2c-2.6 0-4.4 1.6-4.4 4.5v2.2H8v3.2h2.6V21" />
    ),
    linkedin: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="7.5" cy="8" r="0.9" fill="currentColor" stroke="none" />
        <path d="M7.5 11v6M11.5 17v-6m0 2.6c0-1.6 1.1-2.7 2.6-2.7 1.7 0 2.7 1 2.7 3V17" />
      </>
    ),
  };
  const icon = icons[platform];

  if (!icon) return null;

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {icon}
    </svg>
  );
};

const ContactSocials = () => {
  return (
    <section
      aria-labelledby="contact-socials-title"
      className="bg-[#E6D2B9] py-9 text-[#351909] sm:py-12"
    >
      <Container>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
          <div>
            <h2
              id="contact-socials-title"
              className="text-[clamp(1.5rem,3.2vw,2.4rem)] font-semibold leading-tight tracking-[-0.045em]"
            >
              Suivre mon travail
            </h2>
          </div>

          <ul className="flex flex-wrap items-center gap-x-5 gap-y-1 sm:gap-x-7">
            {socialLinks.map((social) => (
              <li key={social.platform} className="max-w-full">
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 max-w-full items-center gap-2 rounded-sm text-base font-semibold leading-tight underline-offset-4 transition-colors hover:text-[#883F1E] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#351909]"
                  aria-label={`Ouvrir le profil ${social.label} de Manu dans un nouvel onglet`}
                >
                  <SocialIcon platform={social.platform} />
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
};

export default ContactSocials;
