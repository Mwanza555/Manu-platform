import { Link, useParams } from "react-router-dom";

import ResponsiveImage from "../../../components/ui/ResponsiveImage";
import { projects as demoProjects } from "../../../data";
import { realProjects } from "../../../data/portfolio/realProjects";
import type { Project, ProjectImage } from "../../../types/project";
import "../../../styles/project-v3.css";

const ProjectCover = ({ project, next = false }: { project: Project; next?: boolean }) => (
  <ResponsiveImage
    basePath={project.responsiveCover.basePath}
    widths={project.responsiveCover.widths}
    sizes={next ? "(max-width: 767px) 65vw, 27vw" : "(max-width: 767px) 72vw, 42vw"}
    width={project.responsiveCover.width}
    height={project.responsiveCover.height}
    alt={project.gallery[0]?.alt ?? project.title}
    loading={next ? "lazy" : "eager"}
    fetchPriority={next ? undefined : "high"}
    pictureClassName={next ? "project-v3-next-cover" : "project-v3-cover"}
  />
);

const GalleryFigure = ({ image }: { image: ProjectImage }) => {
  const { detail } = image;

  return (
    <figure className={detail && detail.width / detail.height > 2 ? "project-v3-figure project-v3-figure-wide" : "project-v3-figure"}>
      <div className="project-v3-media">
        {detail ? (
          <div
            className="project-v3-crop"
            style={{ aspectRatio: detail.width / detail.height }}
          >
            <img
              src={image.src}
              alt={image.alt}
              loading="lazy"
              decoding="async"
              style={{
                width: `${(detail.sourceWidth / detail.width) * 100}%`,
                left: `-${(detail.x / detail.width) * 100}%`,
                top: `-${(detail.y / detail.height) * 100}%`,
              }}
            />
          </div>
        ) : (
          <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
        )}
      </div>
      <figcaption>{image.caption ?? image.alt}</figcaption>
    </figure>
  );
};

type ProjectGalleryProps = {
  title: string;
  id: string;
  images: ProjectImage[];
  foundations?: boolean;
};

const ProjectGallery = ({ title, id, images, foundations }: ProjectGalleryProps) => (
  <section className={`project-v3-gallery${foundations ? " project-v3-foundations" : ""}`} aria-labelledby={id}>
    <div className="manu-shell">
      <h2 id={id}>{title}</h2>
      <div className="project-v3-gallery-grid">
        {images.map((image) => <GalleryFigure key={`${image.src}-${image.alt}`} image={image} />)}
      </div>
    </div>
  </section>
);

const ProjectPage = () => {
  const { slug } = useParams();
  const projects = demoProjects.some((project) => project.slug === slug) ? demoProjects : realProjects;
  const projectIndex = projects.findIndex((project) => project.slug === slug);
  const project = projects[projectIndex];

  if (!project) {
    return (
      <section className="project-v3-hero project-v3-not-found">
        <div className="manu-shell">
          <h1>Projet introuvable.</h1>
          <Link to="/portfolio" className="manu-button manu-button-copper">Retour au portfolio</Link>
        </div>
      </section>
    );
  }

  const nextProject = projects[(projectIndex + 1) % projects.length];
  const details = project.gallery.slice(1);
  const isUzima = project.slug === "uzima";

  return (
    <>
      <header className="project-v3-hero">
        <div className="manu-shell project-v3-hero-grid">
          <Link to="/portfolio" className="project-v3-back">Retour au portfolio</Link>
          <div className="project-v3-hero-copy">
            <p className="project-v3-label">{project.demo ? "Étude fictive" : project.category}</p>
            <h1>{isUzima ? <>UZIMA <em>Fashion</em></> : project.title}</h1>
            {isUzima ? (
              <>
                <p className="project-v3-desktop-detail">Une identité visuelle déclinée sur les vêtements, les étiquettes, le packaging et les supports de communication.</p>
                <p className="project-v3-mobile-detail">Vêtements, étiquettes et packaging.</p>
              </>
            ) : <p>{project.shortDescription}</p>}
          </div>
          <ProjectCover project={project} />
        </div>
      </header>

      <section className="manu-shell project-v3-description" aria-labelledby="project-description">
        <div>
          {isUzima && <p className="project-v3-label">Le projet et ses déclinaisons</p>}
          <h2 id="project-description">
            {isUzima ? <>Du signe <em>aux supports.</em></> : project.demo ? "À propos de cette étude" : "Le projet et ses déclinaisons"}
          </h2>
        </div>
        {isUzima ? (
          <>
            <p className="project-v3-desktop-detail">La construction du logotype associe le signe UZIMA à une palette olive et beige. Les mises en situation montrent comment cet univers se décline sur les vêtements, les étiquettes, le sac en toile, l’affichage et les cartes.</p>
            <p className="project-v3-mobile-detail">Le signe UZIMA et la palette olive et beige se déclinent du vêtement à l’affichage, en passant par les étiquettes et le sac.</p>
          </>
        ) : <p>{project.description}</p>}
      </section>

      {isUzima ? (
        <>
          <ProjectGallery title="Le signe et la palette" id="project-foundations" images={details.slice(0, 2)} foundations />
          <ProjectGallery title="L’identité en situation" id="project-gallery" images={details.slice(2)} />
        </>
      ) : details.length > 0 && <ProjectGallery title="En images" id="project-gallery" images={details} />}

      {nextProject && nextProject.id !== project.id && (
        <section className="project-v3-next" aria-labelledby="project-next-title">
          <div className="manu-shell project-v3-next-grid">
            <div className="project-v3-next-heading">
              <p className="project-v3-label">À découvrir ensuite</p>
              <h2 id="project-next-title">{nextProject.title}</h2>
            </div>
            <ProjectCover project={nextProject} next />
            <div className="project-v3-next-actions">
              <Link to={`/portfolio/${nextProject.slug}`} className="manu-button manu-button-copper">Voir le projet suivant</Link>
              <Link to="/portfolio" className="project-v3-back">Retour au portfolio</Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default ProjectPage;
