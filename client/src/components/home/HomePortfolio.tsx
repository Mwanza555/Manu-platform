import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import { realProjects } from "../../data/portfolio/realProjects";
import type { Project } from "../../types/project";
import Container from "../ui/Container";
import ResponsiveImage from "../ui/ResponsiveImage";

const previewDescriptions: Record<string, string> = {
  uzima: "Identité visuelle déclinée sur les vêtements, les étiquettes et les emballages.",
  "i-tech": "Visuels et signalétique pour le lancement d’I-TECH.",
  webtrade: "Un logotype et ses déclinaisons, du numérique à l’imprimé.",
  "yimatey-online": "Une identité en bleu, du logotype aux supports de communication.",
  africatech: "Une planche d’identité réunissant logo, couleurs et applications.",
};

const cardPositions: Record<number, string> = {
  [-2]: "left-[-20%] top-24 opacity-0 [--card-scale:0.52] lg:left-[8%] lg:opacity-50",
  [-1]: "left-[-3%] top-12 opacity-60 [--card-scale:0.76] md:left-[16%] lg:left-[25%]",
  0: "left-1/2 top-0 opacity-100 [--card-scale:1]",
  1: "left-[103%] top-12 opacity-60 [--card-scale:0.76] md:left-[84%] lg:left-[75%]",
  2: "left-[120%] top-24 opacity-0 [--card-scale:0.52] lg:left-[92%] lg:opacity-50",
};

const getRelativePosition = (index: number, activeIndex: number) => {
  let position =
    (index - activeIndex + realProjects.length) % realProjects.length;

  if (position > Math.floor(realProjects.length / 2)) {
    position -= realProjects.length;
  }

  return position;
};

const HomePortfolio = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const pointerStartX = useRef<number | null>(null);
  const reduceMotion = useReducedMotion();
  const activeItem = realProjects[activeIndex];

  const previousItem = () => {
    setActiveIndex((current) =>
      current === 0 ? realProjects.length - 1 : current - 1,
    );
  };

  const nextItem = () => {
    setActiveIndex((current) =>
      current === realProjects.length - 1 ? 0 : current + 1,
    );
  };

  return (
    <section
      id="portfolio"
      aria-label="Portfolio"
      className="scroll-mt-24 overflow-hidden bg-[#E6D2B9] py-16 text-[#351909] sm:py-20 md:py-24"
    >
      <Container>
        <div className="min-h-24 sm:min-h-28">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem.id}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{
                duration: reduceMotion ? 0 : 0.35,
                ease: "easeOut",
              }}
              className="text-center"
            >
              <h2 className="mx-auto max-w-3xl text-[clamp(1.8rem,3.4vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.045em]">
                {activeItem.title}
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-[#351909] sm:text-base">
                {previewDescriptions[activeItem.slug] ?? activeItem.shortDescription}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>

      <motion.div
        role="region"
        aria-label="Galerie de projets sélectionnés"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") previousItem();
          if (event.key === "ArrowRight") nextItem();
        }}
        drag={reduceMotion ? false : "x"}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.12}
        onPointerDown={(event) => {
          pointerStartX.current = event.clientX;
        }}
        onPointerUp={(event) => {
          if (pointerStartX.current === null) return;

          const distance = event.clientX - pointerStartX.current;
          pointerStartX.current = null;

          if (distance > 45) previousItem();
          if (distance < -45) nextItem();
        }}
        onPointerCancel={() => {
          pointerStartX.current = null;
        }}
        className="relative mx-auto mt-6 h-[var(--gallery-height)] w-full max-w-[1500px] touch-pan-y focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#351909] [--gallery-height:clamp(24rem,100vw,30rem)] md:mt-8 md:[--gallery-height:clamp(30rem,64svh,35rem)]"
      >
        {realProjects.map((item, index) => {
          const position = getRelativePosition(index, activeIndex);
          const isActive = position === 0;
          const { width, height } = item.responsiveCover;
          const coverRatio = width / height;

          return (
            <motion.article
              key={item.id}
              layout={!reduceMotion}
              aria-hidden={!isActive}
              style={{
                aspectRatio: coverRatio,
                width: `min(88%, calc(var(--gallery-height) * var(--card-scale) * ${coverRatio}))`,
              }}
              className={`absolute -translate-x-1/2 overflow-hidden rounded-[24px] bg-[#E6D2B9] shadow-[0_24px_70px_rgba(53,25,9,0.12)] transition-all ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${cardPositions[position]} ${
                isActive
                  ? "z-30 duration-700"
                  : Math.abs(position) === 1
                    ? "z-20 cursor-pointer duration-700"
                    : "z-10 cursor-pointer duration-700"
              }`}
            >
              {isActive ? (
                <Link
                  to={`/portfolio/${item.slug}`}
                  aria-label={`Voir le projet ${item.title}`}
                  className="block h-full w-full focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#351909]"
                >
                  <GalleryImage item={item} active />
                </Link>
              ) : (
                <button
                  type="button"
                  tabIndex={-1}
                  aria-label={`Afficher ${item.title}`}
                  onClick={() => setActiveIndex(index)}
                  className="block h-full w-full"
                >
                  <GalleryImage item={item} />
                </button>
              )}
            </motion.article>
          );
        })}
      </motion.div>

      <Container>
        <div className="mt-4 flex flex-col items-center justify-between gap-5 pt-3 sm:flex-row">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={previousItem}
              aria-label="Projet précédent"
              className="flex size-12 items-center justify-center rounded-full border border-[#351909]/55 text-[#351909] transition-all duration-300 hover:border-[#351909] hover:bg-[#351909] hover:text-[#E6D2B9]"
            >
              <ArrowLeft size={18} strokeWidth={1.6} />
            </button>
            <button
              type="button"
              onClick={nextItem}
              aria-label="Projet suivant"
              className="flex size-12 items-center justify-center rounded-full border border-[#351909]/55 text-[#351909] transition-all duration-300 hover:border-[#351909] hover:bg-[#351909] hover:text-[#E6D2B9]"
            >
              <ArrowRight size={18} strokeWidth={1.6} />
            </button>
            <span aria-live="polite" className="sr-only">{activeItem.title}</span>
          </div>

          <div className="flex flex-wrap justify-center gap-2 sm:justify-end">
            <Link
              to={`/portfolio/${activeItem.slug}`}
              aria-label={`Découvrir le projet ${activeItem.title}`}
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#351909] px-5 text-sm font-semibold text-[#E6D2B9] transition-colors hover:bg-[#883F1E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#351909]"
            >
              Découvrir le projet
            </Link>
            <Link
              to="/portfolio"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#351909]/55 px-5 text-sm font-semibold transition-colors hover:bg-[#351909] hover:text-[#E6D2B9] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#351909]"
            >
              Voir tout le portfolio
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
};

const GalleryImage = ({
  item,
  active = false,
}: {
  item: Project;
  active?: boolean;
}) => (
  <>
    <ResponsiveImage
      basePath={item.responsiveCover.basePath}
      widths={item.responsiveCover.widths}
      sizes="(min-width: 768px) 560px, 88vw"
      alt={active ? (item.gallery[0]?.alt ?? item.title) : ""}
      width={item.responsiveCover.width}
      height={item.responsiveCover.height}
      loading="lazy"
      draggable={false}
      pictureClassName="block h-full w-full"
      className={`h-full w-full object-cover ${active ? "" : "grayscale-[20%]"}`}
    />

    {!active && (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#111111]/20" />
    )}
  </>
);

export default HomePortfolio;
