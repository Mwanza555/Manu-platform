const steps = [
  {
    title: "Comprendre le projet",
    description: "Vous partagez vos objectifs, votre public et ce que vous souhaitez transmettre.",
  },
  {
    title: "Choisir une direction",
    description: "Je vous présente une piste et j’explique mes choix. Vos retours nous aident à décider ensemble.",
    mobileDescription: "Je propose une piste et j’explique mes choix. Nous décidons de la suite ensemble.",
  },
  {
    title: "Affiner les visuels",
    description: "Je développe la piste retenue et j’ajuste les visuels avec vous jusqu’à la version finale.",
    mobileDescription: "J’ajuste les visuels avec vous jusqu’à la version finale.",
  },
];

const AboutCollaboration = () => (
  <section id="collaboration" className="about-v3-collaboration" aria-labelledby="collaboration-title">
    <div className="manu-shell">
      <div className="about-v3-collaboration-content">
        <div>
          <p className="about-v3-label">La collaboration</p>
          <h2 id="collaboration-title">Comment on travaille ensemble.</h2>
          <p>Vous connaissez votre projet.<br />Je vous aide à lui donner une direction<span className="about-v3-desktop-detail"> visuelle</span>.</p>
        </div>
        <ol>
          {steps.map(({ title, description, mobileDescription }) => (
            <li key={title}>
              <h3>{title}</h3>
              {mobileDescription ? (
                <>
                  <p className="about-v3-desktop-detail">{description}</p>
                  <p className="about-v3-mobile-detail">{mobileDescription}</p>
                </>
              ) : <p>{description}</p>}
            </li>
          ))}
        </ol>
      </div>
      <dl className="about-v3-roles">
        <div>
          <dt>Votre rôle</dt>
          <dd>Partager vos objectifs et réagir aux propositions.</dd>
        </div>
        <div>
          <dt>Mon rôle</dt>
          <dd>Traduire vos besoins en choix graphiques<span className="about-v3-desktop-detail"> et vous expliquer ces choix</span>.</dd>
        </div>
      </dl>
    </div>
  </section>
);

export default AboutCollaboration;
