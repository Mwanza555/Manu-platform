import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";

import ResponsiveImage from "../ui/ResponsiveImage";
import HomeCarouselControls from "./HomeCarouselControls";

const services = [
  {
    title: "Identité de marque",
    description: "Logo, typographie, couleurs et charte visuelle pour créer ou repenser votre marque.",
    mobileDescription: "L’identité est au cœur de mon travail. Logo, couleurs, typographie et charte.",
    image: "identite-visuelle",
  },
  {
    title: "Direction artistique",
    description: "Une direction visuelle cohérente pour que chaque élément participe à la même histoire.",
    image: "direction-artistique",
  },
  {
    title: "Design graphique et campagnes",
    description: "Des compositions graphiques pour attirer l’attention et transmettre un message.",
    image: "design-graphique",
  },
  {
    title: "Contenus et communication digitale",
    description: "Des supports adaptés aux prises de parole de votre marque.",
    image: "communication",
  },
];

const ServiceImage = ({ image, sizes, preview = false }: { image: string; sizes: string; preview?: boolean }) => (
  <ResponsiveImage
    basePath={`/media/services/${image}`}
    widths={[480, 768, 1200]}
    sizes={sizes}
    width={1200}
    height={1800}
    alt=""
    loading={preview ? "lazy" : "eager"}
  />
);

const HomeServices = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();
  const active = services[activeIndex];
  const changeService = (step: number) => {
    setActiveIndex((index) => (index + step + services.length) % services.length);
  };

  return (
    <section className="home-services" aria-labelledby="expertises-accueil-titre">
      <div className="manu-shell home-services-grid">
        <div className="home-services-heading" data-home-reveal>
          <p className="home-label">Mes expertises</p>
          <h2 id="expertises-accueil-titre">Une vision <br className="home-desktop-detail" />créative. Plusieurs <br className="home-desktop-detail" />façons de l’exprimer.</h2>
          <p className="home-desktop-detail">L’identité de marque est au cœur de mon travail. La direction artistique, le design graphique et les contenus la prolongent sur ses différents supports.</p>
        </div>
        <div className="home-service-carousel" role="region" aria-label="Expertises de Manu" data-home-reveal>
          {[-1, 1].map((offset) => {
            const preview = services[(activeIndex + offset + services.length) % services.length];
            return (
              <motion.div
                aria-hidden="true"
                key={`${activeIndex}-${offset}`}
                className="home-service-preview"
                initial={reducedMotion ? false : { opacity: 0, x: offset * 60, scale: 0.8 }}
                animate={{ opacity: 0.16, x: `${offset * 128}%`, scale: 0.7 }}
                transition={{ duration: reducedMotion ? 0 : 0.55, ease: "easeInOut" }}
              >
                <ServiceImage image={preview.image} sizes="16vw" preview />
              </motion.div>
            );
          })}
          <AnimatePresence initial={false} mode="wait">
            <motion.div
              className="home-service-card"
              key={active.image}
              initial={reducedMotion ? false : { opacity: 0, scale: 0.88, rotate: -3 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, scale: 0.88, rotate: 3 }}
              transition={{ duration: reducedMotion ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="home-service-image">
                <motion.div
                  className="home-service-zoom"
                  initial={reducedMotion ? false : { scale: 1.06 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: reducedMotion ? 0 : 0.7 }}
                >
                  <ServiceImage image={active.image} sizes="(max-width: 767px) 85vw, 25vw" />
                </motion.div>
              </div>
              <div className="home-service-copy">
                <h3>{active.title}</h3>
                {active.mobileDescription ? (
                  <>
                    <p className="home-desktop-detail">{active.description}</p>
                    <p className="home-mobile-detail">{active.mobileDescription}</p>
                  </>
                ) : <p>{active.description}</p>}
              </div>
              <Link className="manu-button manu-button-copper" to="/contact">Discuter de ce besoin</Link>
            </motion.div>
          </AnimatePresence>
          <HomeCarouselControls label="Service" current={active.title} previous={() => changeService(-1)} next={() => changeService(1)} />
        </div>
        <Link className="manu-button home-offers-link" to="/services">Découvrir mes offres</Link>
      </div>
    </section>
  );
};

export default HomeServices;
