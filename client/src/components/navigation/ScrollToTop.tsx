import { ArrowUp } from "lucide-react";

import useScroll from "../../hooks/useScroll";

const ScrollToTop = () => {
  const isScrolled = useScroll(420);

  if (!isScrolled) return null;

  return (
    <button
      type="button"
      className="manu-scroll-top"
      aria-label="Retour en haut"
      title="Retour en haut"
      onClick={(event) => {
        event.currentTarget.closest("main")?.focus({ preventScroll: true });
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduceMotion ? "instant" : "smooth" });
      }}
    >
      <ArrowUp aria-hidden="true" size={20} strokeWidth={1.8} />
    </button>
  );
};

export default ScrollToTop;
