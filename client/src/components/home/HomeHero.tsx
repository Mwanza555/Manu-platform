import { Link } from "react-router-dom";

const HomeHero = () => (
  <section className="home-hero">
    <div className="manu-shell home-hero-inner">
      <div className="home-hero-copy">
        <h1>Une idée forte<br /> mérite <em>une image</em><br /> qui marque.</h1>
        <p className="home-intro">J’accompagne les marques en lancement ou en repositionnement, de la réflexion stratégique à leur expression visuelle.</p>
        <div className="home-hero-actions">
          <Link className="manu-button manu-button-copper" to="/portfolio">Explorer mes projets</Link>
          <Link className="manu-button" to="/contact">Parlons de votre projet</Link>
        </div>
      </div>

      <img className="home-hero-portrait" src="/media/manu-v3/portrait-hero.png" alt="Manu, portrait de trois quarts" fetchPriority="high" />

      <div className="home-hero-signature">
        <strong>Manu</strong>
        <p>Designer de marque<br />et directeur artistique</p>
        <p>Kinshasa, RDC</p>
      </div>
    </div>
  </section>
);

export default HomeHero;
