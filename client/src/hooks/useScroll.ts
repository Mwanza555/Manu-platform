import { useEffect, useState } from "react";

const useScroll = (threshold = 20) => {
  const [isScrolled, setIsScrolled] = useState(() => window.scrollY >= threshold);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY >= threshold);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, [threshold]);

  return isScrolled;
};

export default useScroll;
