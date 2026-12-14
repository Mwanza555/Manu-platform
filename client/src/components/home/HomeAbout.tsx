import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import Container from "../ui/Container";
import ResponsiveImage from "../ui/ResponsiveImage";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

const HomeAbout = () => {
  return (
    <section className="bg-[#E6D2B9] px-3 py-20 text-[#351909] sm:px-4 sm:py-28 md:py-32">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          {/* Image */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={fadeUp}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-[480px]"
          >
            <div className="relative aspect-square overflow-hidden rounded-[28px] bg-[#351909]">
              <ResponsiveImage
                basePath="/media/profile/manu-home"
                widths={[480, 768, 960]}
                sizes="(min-width: 560px) 480px, calc(100vw - 80px)"
                alt="Manu, designer graphique"
                width={960}
                height={1440}
                loading="lazy"
                pictureClassName="block h-full w-full"
                className="h-full w-full object-cover object-top"
              />
            </div>

          </motion.div>

          {/* Contenu */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={fadeUp}
            transition={{
              duration: 0.65,
              ease: "easeOut",
              delay: 0.1,
            }}
            className="flex flex-col justify-center"
          >
            <h2 className="max-w-3xl text-[clamp(2.6rem,5vw,5.5rem)] font-semibold leading-[0.92] tracking-[-0.065em]">
              Une vision claire,
              <br />
              <span className="text-[#883F1E]">
                une collaboration proche.
              </span>
            </h2>

            <p className="mt-8 max-w-xl text-base leading-8 text-[#351909] md:text-lg">
              Je suis Manu, designer graphique basé à Kinshasa. J’accompagne
              chaque projet avec écoute et intention pour transformer une idée
              en un langage visuel juste, cohérent et facile à faire vivre.
            </p>

            <div className="mt-10 grid max-w-xl grid-cols-2 gap-6">
              <div className="min-w-0">
                <p className="text-2xl font-semibold tracking-[-0.04em]">
                  Écoute
                </p>

                <p className="mt-1 text-xs text-[#883F1E]">
                  Comprendre le besoin
                </p>
              </div>

              <div className="min-w-0">
                <p className="text-2xl font-semibold tracking-[-0.04em]">
                  Intention
                </p>

                <p className="mt-1 text-xs text-[#883F1E]">
                  Donner une direction
                </p>
              </div>
            </div>

            <Link
              to="/about"
              className="mt-9 inline-flex min-h-11 w-fit items-center justify-center rounded-full border border-[#351909]/55 px-5 text-sm font-semibold transition-colors hover:bg-[#351909] hover:text-[#E6D2B9] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#351909]"
            >
              En savoir plus sur mon approche
            </Link>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default HomeAbout;
