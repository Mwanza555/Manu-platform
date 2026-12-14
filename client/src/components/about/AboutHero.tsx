import { motion } from "framer-motion";

import ResponsiveImage from "../ui/ResponsiveImage";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const AboutHero = () => {
  return (
    <section className="-mt-20 overflow-hidden bg-[#351909] text-[#E6D2B9]">
      <div className="relative flex min-h-[100svh] items-center overflow-hidden px-6 pb-8 pt-24 sm:px-8 sm:pb-10 sm:pt-28 md:px-12 lg:px-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[18%] top-[12%] size-[65vw] max-h-[760px] max-w-[760px] rounded-full bg-[#E6D2B9]/[0.025] blur-[110px]"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-5 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="relative z-20"
          >
            <h1 className="max-w-4xl text-[clamp(2.5rem,5.6vw,6rem)] font-semibold leading-[0.85] tracking-[-0.07em]">
              Je donne une
              <br />
              <span className="text-[#E6D2B9]/65">direction claire</span>
              <br />
              aux idées qui méritent d’être vues.
            </h1>

            <p className="mt-5 max-w-[480px] text-base leading-relaxed text-[#E6D2B9]/90">
              Je suis Manu, designer graphique. Je crée des identités
              visuelles, des visuels d’événement et des supports de communication.
            </p>

            <p className="mt-5 text-sm leading-7 text-[#E6D2B9]/80">
              Basé à Kinshasa, RDC. Je travaille sur place et à distance.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.12, ease: "easeOut" }}
            className="relative mx-auto aspect-[4/5] w-full max-w-[448px]"
          >
            <div className="absolute inset-0 overflow-hidden rounded-[28px] bg-[#E6D2B9] shadow-[0_35px_100px_rgba(53,25,9,0.38)]">
              <ResponsiveImage
                basePath="/media/profile/manu-about"
                widths={[480, 768, 960]}
                sizes="(min-width: 1024px) min(40vw, 448px), (min-width: 496px) 448px, calc(100vw - 48px)"
                alt="Portrait de Manu, designer graphique"
                width={960}
                height={1200}
                loading="eager"
                fetchPriority="high"
                pictureClassName="block h-full w-full"
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
