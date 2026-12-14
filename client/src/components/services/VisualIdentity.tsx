import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import Container from "../ui/Container";

const foundations = [
  {
    title: "Comprendre",
    description:
      "Ce qui vous distingue, ce que vous défendez et la façon dont vous voulez être perçu.",
  },
  {
    title: "Donner forme",
    description:
      "Transformer cette direction en un langage visuel reconnaissable, expressif et juste.",
  },
  {
    title: "Faire durer",
    description:
      "Créer des repères assez cohérents pour rester familiers sur différents supports.",
  },
];

const VisualIdentity = () => {
  return (
    <section
      id="identite-visuelle"
      className="scroll-mt-20 overflow-hidden bg-[#e9e8e3] px-3 py-20 text-[#351909] sm:px-4 sm:py-24 md:py-28"
    >
      <Container>
        <p className="text-sm font-semibold">
          Identité visuelle
        </p>

        <div className="grid gap-6 pb-10 pt-5 sm:pb-14 sm:pt-7 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
          >
            <h2 className="max-w-[820px] text-[clamp(2.5rem,5.4vw,5.75rem)] font-semibold leading-[0.87] tracking-[-0.075em]">
              Être reconnu
              <span className="block text-[#351909]/75">avant d’être lu.</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
            className="max-w-lg lg:justify-self-end lg:pb-2"
          >
            <p className="text-base leading-relaxed sm:text-lg">
              Je crée des logos, palettes, typographies et règles d’usage pour que votre entreprise, votre organisation ou votre activité soit reconnaissable sur ses différents supports.
            </p>
            <Link
              to="/contact"
              className="mt-6 inline-flex min-h-11 items-center rounded-full border border-[#351909]/55 px-5 text-sm font-semibold transition-colors hover:bg-[#351909] hover:text-[#E6D2B9] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#351909]"
            >
              Parlons de votre identité
            </Link>
          </motion.div>
        </div>

        <div className="grid border-t border-[#351909]/15 md:grid-cols-3">
          {foundations.map((foundation, index) => (
            <motion.div
              key={foundation.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.55,
                delay: index * 0.06,
                ease: "easeOut",
              }}
              className={`border-b border-[#351909]/15 py-7 sm:py-9 md:border-b-0 ${index > 0 ? "md:border-l md:pl-8 lg:pl-12" : "md:pr-8 lg:pr-12"}`}
            >
              <h3 className="text-[clamp(1.8rem,3vw,3rem)] font-medium leading-none tracking-[-0.055em]">
                {foundation.title}
              </h3>
              <p className="mt-4 max-w-sm text-sm leading-7 text-[#351909]/85">
                {foundation.description}
              </p>
            </motion.div>
          ))}
        </div>

      </Container>
    </section>
  );
};

export default VisualIdentity;
