import { useEffect } from "react";

import HomeHero from "../../../components/home/HomeHero";
import HomeAbout from "../../../components/home/HomeAbout";
import HomeServices from "../../../components/home/HomeServices";
import HomePortfolio from "../../../components/home/HomePortfolio";
import HomeProcess from "../../../components/home/HomeProcess";
import HomeContact from "../../../components/home/HomeContact";

const HomePage = () => {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.classList.add("home-revealed");
        observer.unobserve(target);
      }
    }, { threshold: 0.08 });

    document.querySelectorAll(".home-v3 [data-home-reveal]").forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <HomeHero />
      <HomeProcess />
      <HomePortfolio />
      <HomeServices />
      <HomeAbout />
      <HomeContact />
    </>
  );
};

export default HomePage;
