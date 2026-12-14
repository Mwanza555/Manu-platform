import { motion } from "framer-motion";

import Container from "../ui/Container";
import ResponsiveImage from "../ui/ResponsiveImage";

const AboutHuman = () => {
  return (
    <section
      id="regard"
      className="scroll-mt-20 overflow-hidden bg-[#E6D2B9] px-3 pb-20 pt-8 text-[#351909] sm:px-4 sm:pb-24 md:pb-28 md:pt-12"
    >
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-[28px] bg-[#351909]">
              <ResponsiveImage
                basePath="/media/profile/manu-about"
                widths={[480, 768, 960]}
                sizes="(min-width: 1024px) 45vw, (min-width: 640px) 70vw, calc(100vw - 76px)"
                alt="Portrait de Manu, le regard tourné vers la gauche"
                width={960}
                height={1200}
                loading="lazy"
                pictureClassName="block"
                className="aspect-square w-full object-cover object-top"
              />
            </div>

          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: "easeOut" }}
            className="flex flex-col justify-center"
          >
            <h2 className="max-w-3xl text-[clamp(2.8rem,5.3vw,5.7rem)] font-semibold leading-[0.93] tracking-[-0.065em]">
              Le design commence aussi
              <span className="block text-[#883F1E]">par l’humain.</span>
            </h2>

            <p className="mt-7 max-w-lg text-sm leading-7 text-[#351909] md:text-base md:leading-8">
              Derrière une identité, il y a des personnes, des échanges et une
              idée qui cherche sa forme. C’est cette matière vivante qui nourrit
              mon regard et guide mon travail.
            </p>

          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default AboutHuman;
