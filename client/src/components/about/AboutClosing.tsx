import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import Container from "../ui/Container";

const AboutClosing = () => {
  return (
    <section
      id="suite"
      className="relative overflow-hidden bg-[#351909] px-3 py-20 text-[#E6D2B9] sm:px-4 sm:py-24 md:py-28"
    >
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
        >
          <h2 className="max-w-6xl text-[clamp(2.7rem,6vw,6rem)] font-semibold leading-[0.86] tracking-[-0.075em]">
            Donnons une direction
            <span className="block text-[#E6D2B9]/65">à votre idée.</span>
          </h2>

          <p className="mt-7 max-w-xl text-sm leading-7 text-[#E6D2B9]/80 md:text-base md:leading-8">
            Parlez-moi de votre projet, de son contexte et de ce qu’il doit
            accomplir. Nous verrons ensemble comment lui donner une présence
            visuelle juste et forte.
          </p>

          <div className="mt-9 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <Link
              to="/contact"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#E6D2B9] px-6 text-sm font-semibold text-[#351909] transition-transform duration-300 hover:-translate-y-0.5"
            >
              Parler de votre projet
            </Link>

            <Link
              to="/portfolio"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#E6D2B9]/55 px-6 text-sm font-medium text-[#E6D2B9]/80 transition-colors duration-300 hover:border-[#E6D2B9] hover:bg-[#E6D2B9]/[0.06] hover:text-[#E6D2B9]"
            >
              Découvrir les projets
            </Link>
          </div>
        </motion.div>

      </Container>
    </section>
  );
};

export default AboutClosing;
