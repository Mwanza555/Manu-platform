import { Link } from "react-router-dom";

const AboutHero = () => (
  <section className="about-v3-hero">
    <div className="manu-shell about-v3-hero-inner">
      <div className="about-v3-hero-copy">
        <h1>Donner aux marques<br /> une direction<br /> <em>qui leur ressemble.</em></h1>
        <p className="about-v3-desktop-detail">Je travaille avec les marques qui se lancent ou repensent leur identité. Depuis Kinshasa, je les accompagne de la réflexion stratégique à leur expression visuelle.</p>
        <p className="about-v3-mobile-detail">J’accompagne les marques qui se lancent ou repensent leur identité, de la stratégie à leur expression visuelle.</p>
        <Link className="manu-button" to="#collaboration">Comment je travaille</Link>
      </div>
      <div className="about-v3-hero-portrait">
        <img src="/media/manu-v3/portrait-about.png" width="1638" height="2048" alt="Manu, designer de marque et directeur artistique" fetchPriority="high" />
      </div>
      <p className="about-v3-location">Kinshasa, RDC</p>
    </div>
  </section>
);

export default AboutHero;
