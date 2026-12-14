import Container from "../ui/Container";

const collaborationSteps = [
  {
    title: "Comprendre le projet",
    description: "On clarifie ce que vous voulez transmettre, à qui vous vous adressez et les contraintes à respecter.",
  },
  {
    title: "Choisir une direction",
    description: "Je propose une piste visuelle et je vous explique mes choix. Vos retours nous aident à décider ensemble.",
  },
  {
    title: "Affiner les visuels",
    description: "Je développe la piste retenue et j’ajuste les visuels avec vous jusqu’à la version finale.",
  },
];

const AboutCollaboration = () => (
  <section
    id="collaboration"
    aria-labelledby="collaboration-title"
    className="scroll-mt-24 bg-[#E6D2B9] px-5 py-16 text-[#351909] sm:px-8 md:py-24"
  >
    <Container className="!px-0">
      <div className="overflow-hidden rounded-[28px] bg-[#351909] px-6 py-9 text-[#E6D2B9] sm:px-10 sm:py-12 lg:px-14 lg:py-14">
        <header className="max-w-3xl">
          <h2
            id="collaboration-title"
            className="max-w-[18ch] text-[clamp(2.25rem,5vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.055em]"
          >
            Comment on travaille ensemble.
          </h2>
          <p className="mt-5 max-w-prose text-base leading-relaxed sm:text-lg">
            Vous connaissez votre projet. Je vous aide à lui donner une direction visuelle.
          </p>
        </header>

        <ol className="mt-9 grid gap-7 md:mt-12 md:grid-cols-3 md:gap-8 lg:gap-12">
          {collaborationSteps.map((step) => (
            <li
              key={step.title}
              className="min-w-0 border-t border-[#E6D2B9]/25 pt-4 sm:pt-5"
            >
              <h3 className="text-xl font-semibold leading-tight tracking-[-0.025em] lg:text-[1.5rem]">
                {step.title}
              </h3>
              <p className="mt-3 max-w-[34ch] text-base leading-relaxed text-[#E6D2B9]/90">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>

      <dl className="mx-2 mt-7 grid gap-5 sm:mx-10 sm:grid-cols-2 sm:gap-8 lg:mx-14">
        <div>
          <dt className="text-base font-semibold">Votre rôle</dt>
          <dd className="mt-1 max-w-[36ch] text-base leading-relaxed">
            Partager vos objectifs et réagir aux propositions.
          </dd>
        </div>
        <div>
          <dt className="text-base font-semibold">Mon rôle</dt>
          <dd className="mt-1 max-w-[36ch] text-base leading-relaxed">
            Traduire vos besoins en choix graphiques et expliquer ces choix.
          </dd>
        </div>
      </dl>
    </Container>
  </section>
);

export default AboutCollaboration;
