import { Link } from "react-router-dom";

const PortfolioClosing = () => (
  <section className="portfolio-v3-closing" aria-labelledby="portfolio-contact-titre">
    <div className="manu-shell portfolio-v3-closing-inner">
      <h2 id="portfolio-contact-titre">La prochaine idée<br className="portfolio-v3-desktop-detail" /> pourrait être la vôtre.</h2>
      <Link className="manu-button manu-button-copper" to="/contact">Parlons de votre projet</Link>
    </div>
  </section>
);

export default PortfolioClosing;
