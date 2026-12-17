import { Link } from "react-router-dom";

const HomeProcess = () => (
  <section className="home-approach manu-shell" data-home-reveal aria-labelledby="approche-titre">
    <div>
      <p className="home-label">Mon approche</p>
      <h2 id="approche-titre">Le design <br className="home-desktop-detail" />commence par <br className="home-desktop-detail" />une intention.</h2>
    </div>
    <div className="home-approach-copy">
      <p>Comprendre la marque, son public et ses ambitions avant de créer.</p>
      <p className="home-desktop-detail">Chaque choix visuel répond à une intention : donner du sens, de la cohérence et une personnalité à votre marque.</p>
      <Link className="manu-button manu-button-black" to="/about#collaboration">Découvrir mon approche</Link>
    </div>
  </section>
);

export default HomeProcess;
