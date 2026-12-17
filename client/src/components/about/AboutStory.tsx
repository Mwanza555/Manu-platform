import AboutPrinciples from "./AboutPrinciples";

const AboutStory = () => (
  <section id="parcours" className="about-v3-story" aria-labelledby="parcours-titre">
    <div className="manu-shell about-v3-story-grid">
      <h2 id="parcours-titre">Le regard se construit <br className="about-v3-desktop-detail" />projet après projet.</h2>
      <div className="about-v3-story-portrait">
        <img src="/media/manu-v3/portrait-hero.png" width="1365" height="2048" alt="Portrait de Manu de trois quarts" loading="lazy" decoding="async" />
      </div>
      <div className="about-v3-story-copy">
        <p className="about-v3-desktop-detail">J’ai développé mon regard en observant, en expérimentant et en affinant mes choix. Aujourd’hui, ces trois repères guident mon travail.</p>
        <p className="about-v3-mobile-detail">Observer, expérimenter et affiner mes choix. Aujourd’hui, trois repères guident mon travail.</p>
        <AboutPrinciples />
      </div>
    </div>
  </section>
);

export default AboutStory;
