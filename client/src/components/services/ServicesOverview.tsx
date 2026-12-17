import { Link } from "react-router-dom";
import ResponsiveImage from "../ui/ResponsiveImage";

const ServicesOverview = () => (
  <section id="une-direction" className="services-complementary" aria-label="Expertises complémentaires">
    <h2 className="manu-shell services-mobile-detail">Expertises complémentaires</h2>
    <div className="services-direction">
      <article id="direction-artistique" className="manu-shell services-expertise-card services-direction-card">
        <h2>Direction <br className="services-desktop-detail" />artistique</h2>
        <ResponsiveImage
          basePath="/media/services/direction-artistique"
          widths={[480, 768, 1200]}
          sizes="(max-width: 767px) 85vw, 36vw"
          width={1200}
          height={1800}
          alt="Équipe créative autour d’une table de travail"
          loading="lazy"
          pictureClassName="services-expertise-image"
        />
        <div>
          <p>Définir une direction créative cohérente et assurer la continuité visuelle de vos projets et campagnes.</p>
          <Link className="manu-button services-detail-link" to="/contact">Parlons de votre direction</Link>
        </div>
      </article>
    </div>
    <div className="services-other-expertises">
      <div className="manu-shell services-other-grid">
        <article id="visuels-evenementiels" className="services-expertise-card">
          <h2>Design graphique<br /> et campagnes</h2>
          <ResponsiveImage
            basePath="/media/portfolio/real/i-tech"
            widths={[480, 768, 1200, 1600]}
            sizes="(max-width: 767px) 170px, 44vw"
            width={1600}
            height={1600}
            alt="Fond de scène bleu et blanc du lancement I-TECH"
            loading="lazy"
            pictureClassName="services-expertise-image services-campaign-image"
          />
          <div>
            <p><span className="services-desktop-detail">Des supports</span><span className="services-mobile-detail">Concevoir des supports</span> imprimés et numériques qui expriment clairement votre message.</p>
            <Link className="manu-button manu-button-black services-detail-link" to="/portfolio/i-tech">Voir le projet I-TECH</Link>
          </div>
        </article>
        <article id="creation-de-contenu" className="services-expertise-card">
          <h2>Contenus et<br /> communication digitale</h2>
          <ResponsiveImage
            basePath="/media/services/communication"
            widths={[480, 768, 1200]}
            sizes="(max-width: 767px) 85vw, 44vw"
            width={1200}
            height={1800}
            alt="Portrait filmé pour un contenu de communication"
            loading="lazy"
            pictureClassName="services-expertise-image services-content-image"
          />
          <div>
            <p><span className="services-desktop-detail">Des contenus</span><span className="services-mobile-detail">Créer des contenus</span> visuels adaptés aux plateformes et à l’univers de votre marque.</p>
            <Link className="manu-button services-detail-link" to="/contact">Parlons de vos contenus</Link>
          </div>
        </article>
      </div>
    </div>
  </section>
);

export default ServicesOverview;
