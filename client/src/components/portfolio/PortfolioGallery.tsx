import { Link } from "react-router-dom";

import type { Project } from "../../types/project";
import ResponsiveImage from "../ui/ResponsiveImage";

const summaries: Partial<Record<string, string>> = {
  uzima: "Une identité déclinée sur les vêtements, les étiquettes et le packaging.",
  "i-tech": "Visuels d’information et signalétique pour le lancement officiel.",
  webtrade: "Un logotype et ses applications sur des supports numériques et imprimés.",
  "yimatey-online": "Un système de logotypes, une palette bleue et une typographie.",
  africatech: "Une planche qui réunit le signe, la palette et leurs déclinaisons sur plusieurs supports.",
};

type PortfolioGalleryProps = {
  projects: Project[];
};

const PortfolioGallery = ({ projects }: PortfolioGalleryProps) => (
  <section id="selection" className="manu-shell portfolio-v3-gallery" aria-label="Réalisations">
    {projects.map((project, index) => {
      const { basePath, widths, width, height } = project.responsiveCover;

      return (
        <article
          key={project.id}
          id={project.slug}
          aria-labelledby={`${project.slug}-title`}
          className="portfolio-v3-project"
        >
          <div className="portfolio-v3-cover">
            <ResponsiveImage
              basePath={basePath}
              widths={widths}
              width={width}
              height={height}
              sizes="(max-width: 767px) 80vw, (max-width: 1480px) 42vw, 620px"
              alt={project.gallery[0]?.alt ?? project.title}
              loading={index < 2 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : undefined}
            />
          </div>

          <div className="portfolio-v3-project-copy">
            <p className="portfolio-v3-category">{project.category}</p>
            <h2 id={`${project.slug}-title`}>{project.title}</h2>
            <p className="portfolio-v3-summary">{summaries[project.slug] ?? project.shortDescription}</p>
            <Link
              to={`/portfolio/${project.slug}`}
              aria-label={`Découvrir le projet ${project.title}`}
              className="manu-button manu-button-black portfolio-v3-project-link"
            >
              Découvrir le projet
            </Link>
          </div>
        </article>
      );
    })}
  </section>
);

export default PortfolioGallery;
