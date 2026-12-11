import PortfolioClosing from "../../../components/portfolio/PortfolioClosing";
import PortfolioGallery from "../../../components/portfolio/PortfolioGallery";
import PortfolioHero from "../../../components/portfolio/PortfolioHero";
import { realProjects } from "../../../data/portfolio/realProjects";

const Portfolio = () => {
  return (
    <div>
      <PortfolioHero />
      <PortfolioGallery projects={realProjects} />
      <PortfolioClosing />
    </div>
  );
};

export default Portfolio;
