import { useRef, useState } from "react";
import { Link } from "react-router-dom";

import { realProjects } from "../../data/portfolio/realProjects";
import ResponsiveImage from "../ui/ResponsiveImage";
import HomeCarouselControls from "./HomeCarouselControls";

const previewProjects = [
  ...realProjects.filter(({ slug }) => slug !== "webtrade"),
  ...realProjects.filter(({ slug }) => slug === "webtrade"),
];

const getPosition = (index: number, activeIndex: number) => {
  const count = previewProjects.length;
  const position = (index - activeIndex + count) % count;
  return position > Math.floor(count / 2) ? position - count : position;
};

const HomePortfolio = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const pointerStart = useRef<number | null>(null);
  const swiped = useRef(false);
  const covers = useRef<HTMLDivElement>(null);
  const active = previewProjects[activeIndex];
  const changeProject = (step: number) => {
    setActiveIndex((index) => (index + step + previewProjects.length) % previewProjects.length);
  };

  return (
    <section id="portfolio" className="home-portfolio" aria-labelledby="accueil-portfolio-titre">
      <div className="manu-shell">
        <div className="home-portfolio-heading" data-home-reveal>
          <h2 id="accueil-portfolio-titre">Des idées devenues visibles.</h2>
          <p className="home-desktop-detail">Découvrez les projets et les choix créatifs qui leur ont donné forme.</p>
        </div>
        <div
          role="region"
          aria-label="Galerie de projets sélectionnés"
          className="home-project-carousel"
          onKeyDown={(event) => {
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
            event.preventDefault();
            if (event.target instanceof HTMLAnchorElement && covers.current?.contains(event.target)) {
              covers.current.focus();
            }
            changeProject(event.key === "ArrowLeft" ? -1 : 1);
          }}
        >
          <div
            className="home-project-covers"
            data-home-reveal
            ref={covers}
            tabIndex={0}
            onPointerDown={(event) => {
              swiped.current = false;
              if (event.button !== 0 || !(event.target instanceof Element)) return;
              pointerStart.current = event.clientX;
              event.target.setPointerCapture(event.pointerId);
            }}
            onPointerUp={(event) => {
              if (pointerStart.current === null) return;
              const distance = event.clientX - pointerStart.current;
              pointerStart.current = null;
              if (Math.abs(distance) < 45) return;
              swiped.current = true;
              changeProject(distance > 0 ? -1 : 1);
            }}
            onPointerCancel={() => { pointerStart.current = null; }}
            onClickCapture={(event) => {
              if (swiped.current && event.detail > 0) {
                event.preventDefault();
                event.stopPropagation();
                swiped.current = false;
              }
            }}
          >
            {previewProjects.map((project, index) => {
              const position = getPosition(index, activeIndex);
              const selected = position === 0;
              const { basePath, widths, width, height } = project.responsiveCover;

              return (
                <Link
                  key={project.slug}
                  className="home-project-card"
                  data-position={position}
                  to={`/portfolio/${project.slug}`}
                  tabIndex={selected ? 0 : -1}
                  aria-hidden={!selected || undefined}
                  aria-label={`Voir le projet ${project.title}`}
                  onClick={(event) => {
                    if (selected) return;
                    event.preventDefault();
                    setActiveIndex(index);
                  }}
                >
                  <ResponsiveImage
                    basePath={basePath}
                    widths={widths}
                    sizes="(max-width: 767px) 62vw, 34vw"
                    width={width}
                    height={height}
                    alt={selected ? project.gallery[0].alt : ""}
                    loading="eager"
                    draggable={false}
                  />
                </Link>
              );
            })}
          </div>
          <div className="home-project-meta">
            <div className="home-project-title">
              <div className="home-slide-copy" key={active.slug}>
                <h3>{active.title}</h3>
                <p>{active.category}</p>
              </div>
            </div>
            <HomeCarouselControls label="Projet" current={active.title} previous={() => changeProject(-1)} next={() => changeProject(1)} />
            <div className="home-project-links">
              <Link className="manu-button manu-button-black" to={`/portfolio/${active.slug}`}>Découvrir le projet</Link>
              <Link className="home-all-projects" to="/portfolio">Voir tout le portfolio</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomePortfolio;
