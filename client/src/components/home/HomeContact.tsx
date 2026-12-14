import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import Container from "../ui/Container";

const HomeContact = () => {
  return (
    <section className="relative overflow-hidden bg-[#351909] px-3 py-20 text-[#E6D2B9] sm:px-4 sm:py-24 md:py-28">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="relative z-10"
        >
          {/* Titre */}
          <h2 className="max-w-5xl text-[clamp(3.2rem,8vw,8rem)] font-semibold leading-[0.84] tracking-[-0.075em]">
            Construisons
            <br />
            <span className="text-[#E6D2B9]/65">la suite ensemble.</span>
          </h2>

          <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <p className="max-w-md text-sm leading-7 text-[#E6D2B9]/85 md:text-base md:leading-8">
              Présentez-moi votre idée, votre contexte ou le défi que rencontre
              votre marque. Nous verrons ensemble comment lui donner une
              direction visuelle forte et cohérente.
            </p>

            <Link
              to="/contact"
              className="group flex size-36 shrink-0 items-center justify-center rounded-full border border-[#E6D2B9]/55 bg-[#E6D2B9]/[0.04] text-center text-sm font-semibold backdrop-blur-md transition-all duration-500 hover:scale-105 hover:border-[#E6D2B9] hover:bg-[#E6D2B9] hover:text-[#351909] sm:size-40"
            >
              <span className="leading-5">
                Parlons
                <br />
                de votre projet
              </span>
            </Link>
          </div>

        </motion.div>
      </Container>
    </section>
  );
};

export default HomeContact;
