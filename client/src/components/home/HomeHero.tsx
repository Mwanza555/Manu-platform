import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import { homeHero } from "../../data";

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
};

const HomeHero = () => {
  const titleParts = homeHero.title.split(homeHero.accentWord);

  return (
    <section className="-mt-20 min-h-[100svh] w-full overflow-hidden bg-[#351909] text-[#E6D2B9]">
      <div className="relative flex min-h-[100svh] w-full items-center overflow-hidden px-6 pb-8 pt-28 sm:px-8 sm:pb-10 sm:pt-32 md:px-12 lg:px-16">
        {/* Lumière très subtile */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-[15%] top-1/2 h-[55vw] max-h-[700px] w-[55vw] max-w-[700px] -translate-y-1/2 rounded-full bg-[#E6D2B9]/[0.025] blur-[100px]"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          {/* Contenu */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{
              duration: 0.65,
              ease: "easeOut",
            }}
            className="relative z-20"
          >
            <h1 className="max-w-4xl text-[clamp(3.2rem,8vw,8.5rem)] font-semibold leading-[0.83] tracking-[-0.075em]">
              {titleParts[0]}

              <span className="text-[#E6D2B9]/65">{homeHero.accentWord}</span>

              {titleParts[1]}
            </h1>

            <p className="mt-7 max-w-[460px] text-sm leading-7 text-[#E6D2B9]/85 md:text-base md:leading-8">
              {homeHero.description}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to={homeHero.primaryCta.href}
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#E6D2B9] px-6 text-sm font-semibold text-[#351909] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E6D2B9]/90"
              >
                {homeHero.primaryCta.label}
              </Link>

              <Link
                to={homeHero.secondaryCta.href}
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#E6D2B9]/55 px-6 text-sm font-medium text-[#E6D2B9]/85 transition-all duration-300 hover:border-[#E6D2B9] hover:bg-[#E6D2B9]/[0.05] hover:text-[#E6D2B9]"
              >
                {homeHero.secondaryCta.label}
              </Link>
            </div>
          </motion.div>

          {/* Composition graphique */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.75,
              ease: "easeOut",
              delay: 0.12,
            }}
            className="relative mx-auto h-[260px] w-full max-w-[470px] sm:h-[320px] md:h-[390px] lg:h-[450px]"
          >
            <div className="absolute bottom-[4%] right-0 w-[220px] max-w-full rounded-[20px] border border-[#E6D2B9]/[0.16] bg-[#E6D2B9]/[0.075] p-5 shadow-[0_25px_70px_rgba(53,25,9,0.3)] backdrop-blur-xl sm:w-[250px] sm:p-6">
              <p className="text-sm font-semibold text-[#E6D2B9]/90">
                Manu · Designer graphique
              </p>
              <p className="mt-4 text-2xl font-medium leading-[1.05] tracking-[-0.04em] sm:text-3xl">
                Vos idées prennent forme.
              </p>
              <p className="mt-4 text-xs text-[#E6D2B9]/85">Kinshasa, RDC</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HomeHero;
