import { Link } from "react-router-dom";
import ResponsiveImage from "../ui/ResponsiveImage";

const ServicesHero = () => (
  <section id="expertises" className="services-hero">
    <div className="manu-shell">
      <div className="services-hero-grid">
        <div className="services-hero-copy">
          <p className="services-label">Services</p>
          <h1>Une vision créative.<br /> Plusieurs façons<br /> <em>de l’exprimer.</em></h1>
          <p>De la création d’une identité de marque à son déploiement, je vous accompagne pour construire une image cohérente et distinctive.</p>
          <Link className="manu-button manu-button-copper services-desktop-detail" to="/contact">Parlons de votre projet</Link>
        </div>
        <figure className="services-hero-figure">
          <img className="services-hero-detail" src="/media/portfolio/real/details/UZIMA/U4.webp" alt="" decoding="async" />
          <ResponsiveImage
            basePath="/media/portfolio/real/uzima"
            widths={[480, 768, 1200, 1600]}
            sizes="(max-width: 767px) 150px, 35vw"
            width={1600}
            height={2000}
            alt="Logotype UZIMA Fashion dans une boutique aux tons olive"
            fetchPriority="high"
            pictureClassName="services-hero-cover"
          />
          <figcaption>UZIMA Fashion · Identité visuelle</figcaption>
        </figure>
      </div>
    </div>
  </section>
);

export default ServicesHero;
