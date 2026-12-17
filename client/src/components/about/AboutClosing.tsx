import { Link } from "react-router-dom";

const AboutClosing = () => (
  <section id="suite" className="manu-shell about-v3-closing" aria-labelledby="suite-titre">
    <div id="regard">
      <p className="about-v3-label about-v3-desktop-detail">Derrière le design</p>
      <h2 id="suite-titre">Tout commence par un échange.</h2>
      <p className="about-v3-desktop-detail">Il y a toujours des personnes et une idée derrière une identité. Parlez-moi de votre projet et de ce qu’il doit accomplir.</p>
    </div>
    <div className="about-v3-closing-actions">
      <Link className="manu-button manu-button-copper" to="/contact">Parlons de votre projet</Link>
      <Link className="manu-button about-v3-desktop-detail" to="/portfolio">Découvrir les projets</Link>
    </div>
  </section>
);

export default AboutClosing;
