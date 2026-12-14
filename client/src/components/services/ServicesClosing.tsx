import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import Container from "../ui/Container";

const ServicesClosing = () => {
  return (
    <section
      id="parlons-de-votre-projet"
      className="relative overflow-hidden bg-[#E6D2B9] px-3 py-20 text-[#351909] sm:px-4 sm:py-24 md:py-28"
    >
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
        >
          <p className="text-xs font-medium leading-6 text-[#351909]/85 md:text-sm">
            Un besoin précis ou une idée encore en construction&nbsp;?
          </p>

          <h2 className="mt-6 max-w-6xl text-[clamp(2.5rem,6vw,6rem)] font-semibold leading-[0.86] tracking-[-0.075em]">
            Parlons de ce que vous voulez
            <span className="block text-[#351909]/75">rendre visible.</span>
          </h2>

          <p className="mt-7 max-w-2xl text-sm leading-7 text-[#351909]/85 md:text-base md:leading-8">
            Racontez-moi votre projet et ce que vous souhaitez transmettre. Nous
            verrons ensemble quelle direction graphique — identité, visuels
            événementiels ou contenus — lui convient vraiment.
          </p>

          <div className="mt-9 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <Link
              to="/contact"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#351909] px-6 text-sm font-semibold text-[#E6D2B9] transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#351909]"
            >
              Parler de mon projet
            </Link>

            <Link
              to="/portfolio"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#351909]/20 px-6 text-sm font-medium text-[#351909]/85 transition-colors duration-300 hover:border-[#351909]/40 hover:bg-[#351909]/[0.06] hover:text-[#883F1E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#351909]"
            >
              Voir les réalisations
            </Link>
          </div>
        </motion.div>

      </Container>
    </section>
  );
};

export default ServicesClosing;
