const principles = [
  { title: "Clarté", description: "Rendre le message immédiatement lisible.", mobileDescription: "Faire ressortir ce qui compte." },
  { title: "Intention", description: "Donner un rôle à chaque choix graphique." },
  { title: "Cohérence", description: "Créer une identité reconnaissable d’un support à l’autre.", mobileDescription: "Rester reconnaissable d’un support à l’autre." },
];

const AboutPrinciples = () => (
  <dl id="principes" className="about-v3-principles">
    {principles.map(({ title, description, mobileDescription }) => (
      <div key={title}>
        <dt>{title}</dt>
        <dd>
          {mobileDescription ? (
            <>
              <span className="about-v3-desktop-detail">{description}</span>
              <span className="about-v3-mobile-detail">{mobileDescription}</span>
            </>
          ) : description}
        </dd>
      </div>
    ))}
  </dl>
);

export default AboutPrinciples;
