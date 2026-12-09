import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const offerings = [
  "Identité visuelle",
  "Visuels événementiels",
  "Création de contenu",
];

const ServicesHero = () => {
  return (
    <section className="-mt-20 min-h-[100svh] overflow-hidden bg-[#351909] text-[#E6D2B9]">
      <div className="relative flex min-h-[100svh] items-center overflow-hidden px-6 pb-5 pt-24 sm:px-8 sm:pb-8 sm:pt-28 md:px-12 lg:px-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[16%] top-[10%] size-[65vw] max-h-[760px] max-w-[760px] rounded-full bg-[#E6D2B9]/[0.025] blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[8%] top-0 h-full w-px bg-[#E6D2B9]/[0.055]"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-5 sm:gap-8 lg:grid-cols-[1.12fr_0.88fr] lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
          >
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#E6D2B9]/25" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E6D2B9]/80">
                Services
              </span>
            </div>

            <h1 className="mt-4 max-w-4xl text-[clamp(2.65rem,6vw,6.3rem)] font-semibold leading-[0.86] tracking-[-0.07em] sm:mt-6">
              Une vision,
              <br />
              plusieurs façons de la rendre
              <span className="block text-[#E6D2B9]/75">visible.</span>
            </h1>

            <p className="mt-4 max-w-[510px] text-xs leading-6 text-[#E6D2B9]/85 sm:mt-6 sm:text-sm sm:leading-7 md:text-base md:leading-8">
              Je conçois des identités et des visuels qui rendent vos idées
              claires, reconnaissables et mémorables.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-8">
              <Link
                to="/contact"
                className="group inline-flex min-h-11 items-center justify-center gap-3 rounded-full bg-[#E6D2B9] px-6 text-sm font-semibold text-[#351909] transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E6D2B9]"
              >
                Parler de votre projet
                <ArrowUpRight
                  size={16}
                  strokeWidth={1.8}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>

              <Link
                to="/portfolio"
                className="group inline-flex min-h-11 items-center justify-center gap-3 rounded-full border border-[#E6D2B9]/20 px-6 text-sm font-medium text-[#E6D2B9]/85 transition-colors duration-300 hover:border-[#E6D2B9]/40 hover:bg-[#E6D2B9]/[0.06] hover:text-white max-sm:min-h-8 max-sm:border-0 max-sm:px-1 max-sm:text-xs focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E6D2B9]"
              >
                Voir les réalisations
                <ArrowRight
                  size={16}
                  strokeWidth={1.8}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: "easeOut" }}
            className="relative w-full max-w-[530px] lg:ml-auto"
          >
            <div className="flex items-center justify-between gap-5 border-b border-[#E6D2B9]/15 pb-3 sm:pb-5">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E6D2B9]/80">
                Trois façons de créer
              </span>
              <span className="text-[10px] font-medium tracking-[0.16em] text-[#E6D2B9]/75">
                01 — 03
              </span>
            </div>

            <ol aria-label="Services proposés" className="mt-2">
              {offerings.map((offering, index) => (
                <li
                  key={offering}
                  className={`grid grid-cols-[32px_1fr] items-center gap-2 border-b border-[#E6D2B9]/10 py-3 sm:grid-cols-[42px_1fr] sm:py-5 lg:py-6 ${index % 2 === 1 ? "lg:pl-7" : ""}`}
                >
                  <span className="text-[10px] font-semibold tracking-[0.18em] text-[#E6D2B9]/75">
                    0{index + 1}
                  </span>
                  <span className="text-[clamp(1.35rem,2.7vw,2.8rem)] font-medium leading-tight tracking-[-0.05em] text-[#E6D2B9]/85">
                    {offering}
                  </span>
                </li>
              ))}
            </ol>

            <div className="mt-4 flex items-center justify-between text-[9px] font-semibold uppercase tracking-[0.18em] text-[#E6D2B9]/75 sm:mt-6">
              <span>De l’identité aux contenus visuels</span>
              <span
                aria-hidden="true"
                className="size-2 rounded-full bg-[#E6D2B9]/35"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ServicesHero;
