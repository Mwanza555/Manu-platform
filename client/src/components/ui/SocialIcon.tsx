import type { ReactNode } from "react";
import type { SocialLink } from "../../types";

const SocialIcon = ({ platform }: { platform: SocialLink["platform"] | "whatsapp" }) => {
  const icons: Partial<Record<SocialLink["platform"] | "whatsapp", ReactNode>> = {
    whatsapp: (
      <>
        <path d="M21 11.8a8.9 8.9 0 0 1-13 8l-4.8 1.2 1.2-4.6A8.9 8.9 0 1 1 21 11.8Z" />
        <path d="M8.3 7.5c-.8.2-1 1.2-.7 2.1.8 2.4 2.6 4.2 5.2 5.3.9.4 2 .1 2.4-.7l.3-.8-2.4-1.2-.8.9a7.3 7.3 0 0 1-2.6-2.6l.7-.9-.9-2.1Z" />
      </>
    ),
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

export default SocialIcon;
