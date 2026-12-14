import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const offerings = [
  { title: "Identité visuelle", id: "identite-visuelle" },
  { title: "Visuels événementiels", id: "visuels-evenementiels" },
  { title: "Création de contenu", id: "creation-de-contenu" },
];

const ServicesHero = () => {
  return (
    <section className="-mt-20 min-h-[100svh] overflow-hidden bg-[#351909] text-[#E6D2B9]">
      <div className="relative flex min-h-[100svh] items-center overflow-hidden px-6 pb-5 pt-24 sm:px-8 sm:pb-8 sm:pt-28 md:px-12 lg:px-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[16%] top-[10%] size-[65vw] max-h-[760px] max-w-[760px] rounded-full bg-[#E6D2B9]/[0.025] blur-[110px]"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-5 sm:gap-8 lg:grid-cols-[1.12fr_0.88fr] lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
          >
            <h1 className="max-w-[16ch] text-[clamp(2.75rem,6vw,6.3rem)] font-semibold leading-[0.93] tracking-[-0.065em]">
              Une image
              <span className="block text-[#E6D2B9]/75">qui vous ressemble.</span>
            </h1>

            <p className="mt-5 max-w-[510px] text-base leading-relaxed text-[#E6D2B9]/90 sm:mt-6 md:text-lg">
              Je crée des identités visuelles, des supports pour vos événements
              et des contenus pour vos prises de parole.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-8">
              <Link
                to="/contact"
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#E6D2B9] px-6 text-sm font-semibold text-[#351909] transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E6D2B9]"
              >
                Parler de votre projet
              </Link>

              <Link
                to="/portfolio"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#E6D2B9]/20 px-6 text-sm font-medium text-[#E6D2B9]/85 transition-colors duration-300 hover:border-[#E6D2B9]/40 hover:bg-[#E6D2B9]/[0.06] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E6D2B9]"
              >
                Voir les réalisations
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: "easeOut" }}
            className="relative w-full max-w-[530px] lg:ml-auto"
          >
            <nav aria-label="Accès direct aux services">
              <ul className="divide-y divide-[#E6D2B9]/25">
                {offerings.map(({ title, id }) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      className="flex min-h-12 items-center py-3 text-lg font-semibold leading-tight underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E6D2B9] sm:py-5 sm:text-2xl"
                    >
                      {title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ServicesHero;
