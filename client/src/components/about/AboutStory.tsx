import { motion } from "framer-motion";

import Container from "../ui/Container";
import ResponsiveImage from "../ui/ResponsiveImage";

const chapters = [
  {
    title: "Observer",
    description:
      "Avant de créer, il faut apprendre à regarder : comprendre pourquoi une image attire, pourquoi un message reste et ce qui rend une identité juste.",
  },
  {
    title: "Expérimenter",
    description:
      "Le regard se précise dans la recherche, les essais et les choix. Chaque projet devient une occasion d’affiner une manière de composer, de hiérarchiser et de raconter.",
  },
  {
    title: "Accompagner",
    description:
      "Aujourd’hui, cette pratique sert un objectif simple : aider les marques à trouver une direction visuelle qui leur ressemble et qu’elles peuvent faire vivre durablement.",
  },
];

const AboutStory = () => {
  return (
    <section
      id="parcours"
      className="scroll-mt-20 overflow-hidden bg-[#351909] px-3 py-20 text-[#E6D2B9] sm:px-4 sm:py-24 md:py-28"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="relative flex min-h-[300px] flex-col justify-between gap-8 overflow-hidden rounded-[28px] border border-[#E6D2B9]/10 bg-[#E6D2B9]/[0.045] p-7 sm:min-h-[380px] sm:p-9 lg:min-h-[480px]"
          >
            <div className="relative z-10">
              <h2 className="max-w-2xl text-[clamp(3rem,5.5vw,6rem)] font-semibold leading-[0.88] tracking-[-0.07em]">
                Le regard se construit
                <span className="block text-[#E6D2B9]/65">
                  projet après projet.
                </span>
              </h2>
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -right-14 w-[78%] opacity-[0.075]"
            >
              <ResponsiveImage
                basePath="/media/brand/manu-sans-titre-b"
                widths={[96, 512, 1200]}
                sizes="500px"
                alt=""
                width={1200}
                height={1309}
                loading="lazy"
                pictureClassName="block w-full"
                className="h-auto w-full object-contain grayscale"
              />
            </div>

            <p className="relative z-10 max-w-md text-sm leading-7 text-[#E6D2B9]/80">
              J’ai développé mon regard en observant, en expérimentant et
              en cherchant la forme la plus claire pour chaque idée.
            </p>
          </motion.div>

          <div className="border-t border-[#E6D2B9]/10">
            {chapters.map((chapter, index) => (
              <motion.article
                key={chapter.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                  ease: "easeOut",
                }}
                className="border-b border-[#E6D2B9]/10 py-7 last:border-b-0 sm:py-9"
              >
                <div>
                  <h3 className="text-[clamp(2.2rem,4vw,4.2rem)] font-medium leading-none tracking-[-0.06em]">
                    {chapter.title}
                  </h3>
                  <p className="mt-5 max-w-xl text-sm leading-7 text-[#E6D2B9]/80 md:text-base md:leading-8">
                    {chapter.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default AboutStory;
