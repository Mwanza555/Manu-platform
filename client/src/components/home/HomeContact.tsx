import { Link } from "react-router-dom";

const HomeContact = () => (
  <section className="home-contact" aria-labelledby="contact-accueil-titre">
    <div className="manu-shell" data-home-reveal>
      <h2 id="contact-accueil-titre">Votre prochaine idée mérite de prendre forme.</h2>
      <p className="home-desktop-detail">Vous lancez une marque ou souhaitez repenser son image ? Parlons de votre projet.</p>
      <Link className="manu-button manu-button-copper" to="/contact">Parlons de votre projet</Link>
    </div>
  </section>
);

export default HomeContact;
