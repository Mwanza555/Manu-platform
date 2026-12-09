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

            {/* Élément graphique */}
            <div className="absolute -bottom-5 -right-5 flex size-24 items-center justify-center rounded-full border border-[#351909]/10 bg-[#E6D2B9]/70 shadow-[0_15px_40px_rgba(53,25,9,0.08)] backdrop-blur-xl sm:size-28">
              <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#883F1E]">
                Manu
              </span>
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
            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-8 bg-[#351909]/30" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#883F1E]">
                À propos
              </span>
            </div>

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

            <div className="mt-10 grid max-w-xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[#351909]/10 bg-[#351909]/10">
              <div className="bg-[#E6D2B9] p-5 sm:p-6">
                <p className="text-2xl font-semibold tracking-[-0.04em]">
                  Écoute
                </p>

                <p className="mt-1 text-xs text-[#883F1E]">
                  Comprendre le besoin
                </p>
              </div>

              <div className="bg-[#E6D2B9] p-5 sm:p-6">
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
              className="group mt-9 inline-flex w-fit items-center gap-3 text-sm font-semibold"
            >
              <span className="border-b border-[#883F1E] pb-1 transition-colors group-hover:border-[#351909]">
                En savoir plus sur mon approche
              </span>
            </Link>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default HomeAbout;
