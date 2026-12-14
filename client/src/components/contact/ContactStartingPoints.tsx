import Container from "../ui/Container";

const startingPoints = [
  {
    question: "Vous lancez une marque ?",
    detail:
      "Un nom, une idée, une activité : donnons-leur une identité que l’on reconnaît.",
    category: "Identité visuelle",
  },
  {
    question: "Un événement se prépare ?",
    detail:
      "Affiche, invitation, formats numériques : créons une image qui donne envie d’y être.",
    category: "Visuels événementiels",
  },
  {
    question: "Votre communication évolue ?",
    detail:
      "Construisons des visuels cohérents pour que chaque prise de parole ait sa place.",
    category: "Contenus graphiques",
  },
];

const ContactStartingPoints = () => {
  return (
    <section
      aria-labelledby="contact-starting-points-title"
      className="bg-[#f4f3ef] py-14 text-[#351909] sm:py-20"
    >
      <Container>
        <div className="mb-7 max-w-[610px] sm:mb-9">
          <h2
            id="contact-starting-points-title"
            className="text-[clamp(2rem,4.2vw,3.75rem)] font-semibold leading-[1.02] tracking-[-0.05em]"
          >
            De quoi peut-on parler ?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#351909]/85 sm:text-lg">
            Une idée, un objectif ou une question suffisent pour commencer.
          </p>
        </div>

        <ul className="grid gap-4 md:grid-cols-3 md:gap-6">
          {startingPoints.map((point) => (
            <li key={point.category} className="min-w-0 rounded-[24px] bg-[#e9e7e1] p-6 lg:p-7">
              <p className="text-sm font-semibold text-[#883F1E]">{point.category}</p>
              <h3 className="mt-3 text-[clamp(1.4rem,2.6vw,2rem)] font-semibold leading-tight tracking-[-0.045em]">
                {point.question}
              </h3>
              <p className="mt-3 max-w-[34ch] text-base leading-relaxed text-[#351909]/85">
                {point.detail}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
};

export default ContactStartingPoints;
