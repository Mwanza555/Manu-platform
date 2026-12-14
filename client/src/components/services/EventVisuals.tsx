import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import Container from "../ui/Container";

const moments = [
  {
    title: "Attirer",
    description: "Donner le ton et susciter l’envie dès la première annonce.",
  },
  {
    title: "Accompagner",
    description:
      "Garder une même direction visuelle sur les différents formats de communication.",
  },
  {
    title: "Marquer",
    description: "Laisser une image qui prolonge le souvenir du moment.",
  },
];

const EventVisuals = () => {
  return (
    <section
      id="visuels-evenementiels"
      className="scroll-mt-20 overflow-hidden bg-[#351909] px-3 py-20 text-[#E6D2B9] sm:px-4 sm:py-24 md:py-28"
    >
      <Container>
        <p className="text-sm font-semibold">
          Visuels événementiels
        </p>

        <div className="grid gap-6 pb-10 pt-5 sm:pb-14 sm:pt-7 lg:grid-cols-[1.22fr_0.78fr] lg:items-end lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
          >
            <h2 className="max-w-[850px] text-[clamp(2.5rem,5.4vw,5.75rem)] font-semibold leading-[0.88] tracking-[-0.075em]">
              Faire vivre
              <span className="block">l’énergie d’un</span>
              <span className="block text-[#E6D2B9]/75">événement.</span>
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
              Je conçois les annonces, couvertures et supports de signalétique qui donnent une image cohérente à votre événement.
            </p>
            <Link
              to="/contact"
              className="mt-6 inline-flex min-h-11 items-center rounded-full border border-[#E6D2B9]/55 px-5 text-sm font-semibold transition-colors hover:bg-[#E6D2B9] hover:text-[#351909] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E6D2B9]"
            >
              Parlons de votre événement
            </Link>
          </motion.div>
        </div>

        <div className="grid border-t border-[#E6D2B9]/15 lg:grid-cols-[1.2fr_0.8fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative flex min-h-[220px] items-center overflow-hidden border-b border-[#E6D2B9]/15 py-9 pr-8 sm:min-h-[290px] lg:min-h-[360px] lg:border-b-0 lg:border-r lg:py-11 lg:pr-12"
          >
            <p className="max-w-[750px] text-[clamp(2.7rem,7.3vw,7.2rem)] font-semibold uppercase leading-[0.79] tracking-[-0.085em]">
              Le moment
              <span className="block text-[#E6D2B9]/75">devient</span>
              visible.
            </p>
          </motion.div>

          <div className="lg:pl-10 xl:pl-14">
            {moments.map((moment, index) => (
              <motion.div
                key={moment.title}
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.07,
                  ease: "easeOut",
                }}
                className="border-b border-[#E6D2B9]/15 py-6 last:border-b-0 sm:py-8"
              >
                <div>
                  <h3 className="text-[clamp(1.75rem,3vw,3rem)] font-medium leading-none tracking-[-0.055em]">
                    {moment.title}
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-7 text-[#E6D2B9]/80">
                    {moment.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default EventVisuals;
