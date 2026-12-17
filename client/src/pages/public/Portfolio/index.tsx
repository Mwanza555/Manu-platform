import PortfolioClosing from "../../../components/portfolio/PortfolioClosing";
import PortfolioGallery from "../../../components/portfolio/PortfolioGallery";
import PortfolioHero from "../../../components/portfolio/PortfolioHero";
import { realProjects } from "../../../data/portfolio/realProjects";
import "../../../styles/portfolio-v3.css";

const Portfolio = () => (
  <>
    <PortfolioHero />
    <PortfolioGallery projects={realProjects} />
    <PortfolioClosing />
  </>
);

export default Portfolio;
