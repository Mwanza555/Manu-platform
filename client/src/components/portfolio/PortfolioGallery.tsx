import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import type { Project } from "../../types/project";
import Container from "../ui/Container";
import ResponsiveImage from "../ui/ResponsiveImage";

type PortfolioGalleryProps = {
  projects: Project[];
};

const PortfolioGallery = ({ projects }: PortfolioGalleryProps) => (
  <section
    id="selection"
    aria-label="Réalisations"
    className="scroll-mt-24 bg-[#f4f3ef] py-8 text-[#351909] sm:py-12 lg:py-14"
  >
    <Container>
      {projects.map((project, index) => {
        const reverse = index % 2 === 1;
        const square = project.responsiveCover.height === project.responsiveCover.width;

        return (
          <article
            key={project.id}
            id={project.slug}
            aria-labelledby={project.slug + "-title"}
            className={"grid scroll-mt-28 items-center gap-6 lg:gap-14 xl:gap-16 " +
              (reverse
                ? "lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
                : "lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]") +
              (index > 0 ? " mt-12 border-t border-[#351909]/15 pt-12 lg:mt-20 lg:pt-20" : "")}
          >
            <div className={"min-w-0 w-full " +
              (reverse ? "lg:col-start-2 lg:row-start-1 " : "") +
              (square ? "max-w-[620px]" : "max-w-[540px]") +
              (reverse ? " lg:justify-self-end" : "")}>
              <ResponsiveImage
                basePath={project.responsiveCover.basePath}
                widths={project.responsiveCover.widths}
                width={project.responsiveCover.width}
                height={project.responsiveCover.height}
                sizes={square
                  ? "(min-width: 1280px) 620px, (min-width: 1024px) 55vw, (min-width: 680px) 620px, calc(100vw - 56px)"
                  : "(min-width: 1100px) 540px, (min-width: 1024px) 55vw, (min-width: 600px) 540px, calc(100vw - 56px)"}
                alt={project.gallery[0]?.alt ?? project.title}
                loading={index === 0 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : undefined}
                pictureClassName="block w-full"
                className="block h-auto w-full"
              />
            </div>

            <div className={"min-w-0 max-w-[470px] " + (reverse ? "lg:col-start-1 lg:row-start-1" : "")}>
              <p className="flex items-baseline gap-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#883F1E] sm:text-sm">
                <span className="tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                <span aria-hidden="true">/</span>
                <span>{project.category}</span>
              </p>
              <h2
                id={project.slug + "-title"}
                className="mt-4 text-[clamp(2.1rem,4.2vw,3.375rem)] font-semibold leading-[1.04] tracking-[-0.045em]"
              >
                {project.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed sm:text-lg">
                {project.shortDescription}
              </p>
              <Link
                to={"/portfolio/" + project.slug}
                aria-label={"Découvrir le projet " + project.title}
                className="mt-6 inline-flex min-h-12 w-fit max-w-full items-center justify-center gap-3 rounded-full bg-[#351909] px-6 py-3 text-sm font-semibold text-[#E6D2B9] transition-colors hover:bg-[#883F1E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#351909] motion-reduce:transition-none"
              >
                Découvrir le projet
                <ArrowUpRight size={18} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
          </article>
        );
      })}
    </Container>
  </section>
);

export default PortfolioGallery;
