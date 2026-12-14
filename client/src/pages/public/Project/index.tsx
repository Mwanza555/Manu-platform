import { Link, useParams } from "react-router-dom";

import Container from "../../../components/ui/Container";
import ResponsiveImage from "../../../components/ui/ResponsiveImage";
import { projects as demoProjects } from "../../../data";
import { realProjects } from "../../../data/portfolio/realProjects";
import type { ProjectImage } from "../../../types/project";

const portfolioLink = "inline-flex min-h-11 w-fit items-center rounded-full border px-5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4";
const projectImage = "mx-auto block h-auto max-h-[var(--project-image-max-height)] w-auto max-w-full rounded-2xl";

const GalleryFigure = ({ image }: { image: ProjectImage }) => {
  const { detail } = image;

  return (
    <figure className={detail && detail.width / detail.height > 2 ? "min-w-0 md:col-span-2" : "min-w-0"}>
      {detail ? (
        <div
          className="relative mx-auto overflow-hidden rounded-2xl"
          style={{
            aspectRatio: detail.width / detail.height,
            width: `min(100%, calc(var(--project-image-max-height) * ${detail.width / detail.height}))`,
          }}
        >
          <img
            src={image.src}
            alt={image.alt}
            loading="lazy"
            decoding="async"
            className="absolute max-w-none"
            style={{
              width: `${(detail.sourceWidth / detail.width) * 100}%`,
              left: `-${(detail.x / detail.width) * 100}%`,
              top: `-${(detail.y / detail.height) * 100}%`,
            }}
          />
        </div>
      ) : (
        <img
          src={image.src}
          alt={image.alt}
          loading="lazy"
          decoding="async"
          className={projectImage}
        />
      )}
      <figcaption className="mt-3 text-center text-sm leading-relaxed text-[#351909]/85">
        {image.caption ?? image.alt}
      </figcaption>
    </figure>
  );
};

const ProjectPage = () => {
  const { slug } = useParams();
  const projects = demoProjects.some((project) => project.slug === slug)
    ? demoProjects
    : realProjects;
  const projectIndex = projects.findIndex((project) => project.slug === slug);
  const project = projects[projectIndex];

  if (!project) {
    return (
      <section className="min-h-[70svh] bg-[#f4f3ef] px-3 py-28 text-[#351909] sm:px-4">
        <Container>
          <h1 className="text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-tight tracking-[-0.055em]">
            Projet introuvable.
          </h1>
          <Link to="/portfolio" className={`${portfolioLink} mt-6 border-[#351909]/40 hover:bg-[#351909] hover:text-[#E6D2B9]`}>
            Retour au portfolio
          </Link>
        </Container>
      </section>
    );
  }

  const nextProject = projects[(projectIndex + 1) % projects.length];
  const details = project.gallery.slice(1);

  return (
    <div className="bg-[#f4f3ef] text-[#351909] [--project-image-max-height:calc(100svh-7rem)]">
      <header className="-mt-20 bg-[#351909] px-3 pb-12 pt-28 text-[#E6D2B9] sm:px-4 sm:pb-16 sm:pt-32">
        <Container>
          <Link to="/portfolio" className={`${portfolioLink} border-[#E6D2B9]/50 hover:bg-[#E6D2B9] hover:text-[#351909]`}>
            Retour au portfolio
          </Link>

          <div className="my-8 grid gap-4 sm:my-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-12">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#E6D2B9]/90">
                {project.demo ? "Étude fictive" : project.category}
              </p>
              <h1 className="mt-3 text-[clamp(2.5rem,6vw,5.75rem)] font-semibold leading-[0.98] tracking-[-0.06em]">
                {project.title}
              </h1>
            </div>
            <p className="max-w-[50ch] text-base leading-relaxed text-[#E6D2B9]/90 sm:text-lg lg:justify-self-end">
              {project.shortDescription}
            </p>
          </div>

          <ResponsiveImage
            basePath={project.responsiveCover.basePath}
            widths={project.responsiveCover.widths}
            sizes="(min-width: 860px) 800px, calc(100vw - 64px)"
            width={project.responsiveCover.width}
            height={project.responsiveCover.height}
            alt={project.gallery[0]?.alt ?? project.title}
            loading="eager"
            fetchPriority="high"
            pictureClassName="mx-auto block w-full max-w-[800px]"
            className={projectImage}
          />
        </Container>
      </header>

      <section aria-labelledby="project-description" className="px-3 py-12 sm:px-4 sm:py-16 md:py-20">
        <Container className="grid gap-5 md:grid-cols-[0.7fr_1.3fr] md:gap-10">
          <h2 id="project-description" className="text-[clamp(1.9rem,4vw,3.5rem)] font-semibold leading-tight tracking-[-0.05em]">
            {project.demo ? "À propos de cette étude" : "Le projet et ses déclinaisons"}
          </h2>
          <p className="max-w-[65ch] text-base leading-relaxed sm:text-lg">
            {project.description}
          </p>
        </Container>
      </section>

      {details.length > 0 && (
        <section aria-labelledby="project-gallery" className="px-3 pb-14 sm:px-4 sm:pb-20">
          <Container>
            <h2 id="project-gallery" className="text-[clamp(1.9rem,4vw,3.5rem)] font-semibold leading-tight tracking-[-0.05em]">
              En images
            </h2>
            <div className="mt-6 grid items-start gap-x-7 gap-y-8 md:grid-cols-2 lg:gap-10">
              {details.map((image) => <GalleryFigure key={`${image.src}-${image.alt}`} image={image} />)}
            </div>
          </Container>
        </section>
      )}

      {nextProject && nextProject.id !== project.id && (
        <section className="bg-[#e9e8e3] px-3 py-12 sm:px-4 sm:py-16">
          <Container>
            <p className="text-sm font-semibold text-[#883F1E]">À découvrir ensuite</p>
            <Link
              to={`/portfolio/${nextProject.slug}`}
              className="mt-3 inline-block rounded-sm text-[clamp(1.8rem,4vw,3.5rem)] font-semibold leading-tight tracking-[-0.05em] transition-colors hover:text-[#883F1E] focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              {nextProject.title}
            </Link>
          </Container>
        </section>
      )}
    </div>
  );
};

export default ProjectPage;
