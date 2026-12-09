import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import Container from "../ui/Container";

const ServicesClosing = () => {
  return (
    <section
      id="parlons-de-votre-projet"
      className="relative flex min-h-[min(760px,100svh)] overflow-hidden bg-[#E6D2B9] px-3 py-20 text-[#351909] sm:px-4 sm:py-24 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[8%] top-0 h-full w-px bg-[#351909]/[0.08]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[9%] top-0 h-full w-px bg-[#351909]/[0.08]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-[3%] bottom-0 select-none text-[clamp(16rem,38vw,36rem)] font-semibold leading-none tracking-[-0.1em] text-[#351909]/[0.045]"
      >
        03
      </span>

      <Container className="relative z-10 flex flex-col justify-between">
        <div className="flex items-center justify-between gap-6 border-b border-[#351909]/10 pb-5">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#883F1E]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#883F1E]">
              La suite
            </span>
          </div>
          <span className="text-[10px] font-medium tracking-[0.18em] text-[#351909]/75">
            07
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="py-14 md:py-20"
        >
          <p className="text-xs font-medium leading-6 text-[#351909]/85 md:text-sm">
            Un besoin précis ou une idée encore en construction&nbsp;?
          </p>

          <h2 className="mt-6 max-w-6xl text-[clamp(3rem,7.3vw,8rem)] font-semibold leading-[0.86] tracking-[-0.075em]">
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
              className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#351909] px-6 text-sm font-semibold text-[#E6D2B9] transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#351909]"
            >
              Parler de mon projet
              <ArrowUpRight
                size={17}
                strokeWidth={1.8}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>

            <Link
              to="/portfolio"
              className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-[#351909]/20 px-6 text-sm font-medium text-[#351909]/85 transition-colors duration-300 hover:border-[#351909]/40 hover:bg-[#351909]/[0.06] hover:text-[#883F1E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#351909]"
            >
              Voir les réalisations
              <ArrowRight
                size={17}
                strokeWidth={1.8}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </motion.div>

        <div className="flex flex-col gap-3 border-t border-[#351909]/10 pt-5 text-[10px] font-medium uppercase tracking-[0.17em] text-[#351909]/75 sm:flex-row sm:items-center sm:justify-between">
          <span>Manu · Designer graphique</span>
          <span>Identité · Événements · Contenus visuels</span>
        </div>
      </Container>
    </section>
  );
};

export default ServicesClosing;
