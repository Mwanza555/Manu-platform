import { Link } from "react-router-dom";

const VisualIdentity = () => (
  <section id="identite-visuelle" className="manu-shell services-identity" aria-labelledby="identite-titre">
    <div className="services-identity-heading">
      <p className="services-label">L’offre principale</p>
      <h2 id="identite-titre">Identité <br className="services-desktop-detail" />de marque<span className="services-mobile-detail"><br />et identité visuelle</span></h2>
    </div>
    <figure className="services-identity-figure">
      <div className="services-identity-illustration">
        <img src="/media/portfolio/real/details/UZIMA/U6.webp" alt="Construction du logotype et présentation du concept UZIMA" loading="lazy" decoding="async" width="1600" height="2000" />
      </div>
      <img className="services-identity-bag" src="/media/portfolio/real/details/UZIMA/U5.webp" alt="Sac en toile aux couleurs UZIMA" loading="lazy" decoding="async" width="1600" height="2000" />
      <figcaption>
        <strong>UZIMA Fashion</strong>
        <p>Du signe à ses applications.</p>
      </figcaption>
    </figure>
    <div className="services-identity-copy">
      <p>Créer ou repenser votre marque à partir de son positionnement, de sa cible et de ses ambitions.</p>
      <div className="services-deliverables">
        <p className="services-desktop-detail"><strong>Ce que je conçois</strong></p>
        <p>Logo, typographie, couleurs, système graphique et charte visuelle.</p>
      </div>
      <Link className="manu-button manu-button-black services-detail-link" to="/portfolio/uzima">Voir le projet UZIMA Fashion</Link>
    </div>
  </section>
);

export default VisualIdentity;
