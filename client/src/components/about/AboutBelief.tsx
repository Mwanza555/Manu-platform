import Container from "../ui/Container";

const AboutBelief = () => (
  <section
    id="conviction"
    aria-labelledby="conviction-title"
    className="scroll-mt-20 bg-[#E6D2B9] px-5 py-16 text-[#351909] sm:px-8 md:py-24"
  >
    <Container className="!px-0">
      <div className="grid gap-6 md:grid-cols-[1.45fr_0.85fr] md:items-end md:gap-10">
        <h2
          id="conviction-title"
          className="max-w-[16ch] text-[clamp(2.4rem,5.3vw,5.5rem)] font-semibold leading-[0.97] tracking-[-0.06em]"
        >
          Le design rend{" "}
          <span className="text-[#883F1E]">une idée plus claire.</span>
        </h2>

        <p className="max-w-[34ch] text-lg leading-relaxed md:pb-1 md:text-xl">
          Avant de dessiner, je cherche à comprendre votre message,
          à qui il s’adresse et ce que vous voulez qu’on en retienne.
        </p>
      </div>
    </Container>
  </section>
);

export default AboutBelief;
