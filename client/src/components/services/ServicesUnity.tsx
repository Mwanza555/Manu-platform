import { motion } from "framer-motion";

import Container from "../ui/Container";

const expressions = [
  {
    title: "L’identité",
    description: "pose les repères qui rendent votre univers reconnaissable.",
  },
  {
    title: "L’événement",
    description: "leur donne une expression forte dans un moment précis.",
  },
  {
    title: "Le contenu",
    description: "les fait vivre au fil de vos prises de parole.",
  },
];

const ServicesUnity = () => {
  return (
    <section
      id="une-direction"
      className="scroll-mt-20 overflow-hidden bg-[#e9e8e3] px-3 py-20 text-[#351909] sm:px-4 sm:py-24 md:py-28"
    >
      <Container>
        <div className="grid gap-6 pb-9 sm:pb-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-20">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="max-w-[830px] text-[clamp(2.5rem,5.4vw,5.5rem)] font-semibold leading-[0.88] tracking-[-0.075em]"
          >
            Une direction.
            <span className="block text-[#351909]/75">
              Plusieurs façons de la faire vivre.
            </span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
            className="max-w-lg lg:justify-self-end lg:pb-2"
          >
            <p className="text-lg font-medium leading-7 tracking-[-0.025em] sm:text-xl sm:leading-8">
              Un projet peut avoir besoin d’un seul de ces services, ou de
              plusieurs qui se répondent.
            </p>
            <p className="mt-5 text-sm leading-7 text-[#351909]/85 sm:text-base sm:leading-8">
              Dans les deux cas, le fil reste le même&nbsp;: comprendre ce que
              vous voulez exprimer et lui donner une présence visuelle
              cohérente, quel que soit le format.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
        >
          <div className="grid border-t border-[#351909]/15 lg:grid-cols-3">
            {expressions.map((expression, index) => (
              <div
                key={expression.title}
                className={`relative border-b border-[#351909]/15 py-8 lg:border-b-0 lg:py-9 ${index === 0 ? "lg:pr-9" : "lg:border-l lg:border-[#351909]/15 lg:pl-9"} ${index === 1 ? "lg:pr-9" : ""}`}
              >
                <h3 className="text-[clamp(1.8rem,3vw,3rem)] font-medium leading-none tracking-[-0.06em]">
                  {expression.title}
                </h3>
                <p className="mt-4 max-w-sm text-sm leading-7 text-[#351909]/85 sm:text-base sm:leading-8">
                  {expression.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

      </Container>
    </section>
  );
};

export default ServicesUnity;
