import { Link } from "react-router-dom";

const ServicesClosing = () => (
  <section id="parlons-de-votre-projet" className="services-closing" aria-labelledby="services-closing-title">
    <div className="manu-shell">
      <h2 id="services-closing-title">Votre vision mérite<br className="services-desktop-detail" /> une expression à sa hauteur.</h2>
      <p className="services-desktop-detail">Construisons ensemble une image qui reflète votre ambition.</p>
      <div className="services-closing-actions">
        <Link className="manu-button manu-button-copper" to="/contact">Parlons de votre projet</Link>
        <Link className="manu-button services-desktop-detail" to="/portfolio">Découvrir les réalisations</Link>
      </div>
    </div>
  </section>
);

export default ServicesClosing;
