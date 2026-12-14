import { motion } from "framer-motion";

import Container from "../ui/Container";

const principles = [
  {
    title: "Clarté",
    description:
      "Une identité doit aider à comprendre. Je hiérarchise les messages et simplifie les choix pour que l’essentiel soit immédiatement perceptible.",
  },
  {
    title: "Intention",
    description:
      "Chaque couleur, forme et rythme doit servir une idée. Rien n’est ajouté uniquement pour remplir l’espace ou suivre une tendance.",
  },
  {
    title: "Cohérence",
    description:
      "Le système doit rester reconnaissable d’un support à l’autre, suffisamment solide pour durer et assez souple pour évoluer.",
  },
];

const AboutPrinciples = () => {
  return (
    <section
      id="principes"
      className="scroll-mt-20 overflow-hidden bg-[#e9e8e3] px-3 py-20 text-[#351909] sm:px-4 sm:py-24 md:py-28"
    >
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="flex flex-col justify-between gap-8 md:flex-row md:items-end"
        >
          <div>
            <h2 className="max-w-4xl text-[clamp(3.1rem,6vw,6.5rem)] font-semibold leading-[0.88] tracking-[-0.07em]">
              Ce qui guide
              <span className="block text-[#883F1E]">chaque projet.</span>
            </h2>
          </div>

          <div className="max-w-sm md:pb-2 md:text-right">
            <p className="text-sm leading-7 text-[#351909]">
              Trois repères pour transformer une intuition en une direction
              visuelle solide, compréhensible et capable de durer.
            </p>
          </div>
        </motion.div>

        <div className="mt-14 border-t border-[#351909]/14 md:mt-16">
          {principles.map((principle, index) => (
            <motion.article
              key={principle.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{
                duration: 0.55,
                delay: index * 0.06,
                ease: "easeOut",
              }}
              className="grid gap-3 border-b border-[#351909]/14 py-7 last:border-b-0 sm:py-8 md:grid-cols-[1fr_0.72fr] md:items-center md:gap-8"
            >
              <h3 className="text-[clamp(2rem,4vw,4.25rem)] font-medium leading-none tracking-[-0.05em]">
                {principle.title}
              </h3>

              <p className="max-w-md text-sm leading-7 text-[#351909] md:justify-self-end md:text-base md:leading-8">
                {principle.description}
              </p>
            </motion.article>
          ))}
        </div>

      </Container>
    </section>
  );
};

export default AboutPrinciples;
