import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import Container from "../ui/Container";

const ContentCreation = () => {
  return (
    <section
      id="creation-de-contenu"
      className="scroll-mt-20 overflow-hidden bg-[#f4f3ef] px-3 py-20 text-[#351909] sm:px-4 sm:py-24 md:py-28"
    >
      <Container>
        <p className="text-sm font-semibold">
          Création de contenu
        </p>

        <div className="grid gap-6 pb-10 pt-5 sm:pb-14 sm:pt-7 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
          >
            <h2 className="max-w-[850px] text-[clamp(2.5rem,5.4vw,5.75rem)] font-semibold leading-[0.88] tracking-[-0.075em]">
              Du contenu qui
              <span className="block">donne une suite</span>
              <span className="block text-[#351909]/75">à votre histoire.</span>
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
              Je crée des visuels adaptés à vos canaux de communication, pour que vos messages restent reconnaissables d’une publication à l’autre.
            </p>
            <Link
              to="/contact"
              className="mt-6 inline-flex min-h-11 items-center rounded-full border border-[#351909]/55 px-5 text-sm font-semibold transition-colors hover:bg-[#351909] hover:text-[#E6D2B9] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#351909]"
            >
              Parlons de vos contenus
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="rounded-[24px] bg-[#E6D2B9] p-6 sm:p-9"
        >
          <div className="flex items-baseline justify-between gap-4 border-b border-[#351909]/10 pb-4 sm:pb-6">
            <span className="text-[clamp(2.1rem,6vw,6.5rem)] font-semibold leading-[0.9] tracking-[-0.075em]">
              Une idée.
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-4 border-b border-[#351909]/10 py-4 sm:py-6">
            <span className="pl-[7%] text-[clamp(2.1rem,6vw,6.5rem)] font-semibold leading-[0.9] tracking-[-0.075em] text-[#351909]/75 sm:pl-[15%]">
              Une forme.
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-4 pt-4 sm:pt-6">
            <span className="text-[clamp(2.1rem,6vw,6.5rem)] font-semibold leading-[0.9] tracking-[-0.075em] sm:pl-[30%]">
              Une présence.
            </span>
          </div>
        </motion.div>

      </Container>
    </section>
  );
};

export default ContentCreation;
