import { motion } from "framer-motion";

import Container from "../ui/Container";

const services = [
  {
    title: "Identité visuelle",
    description:
      "Une image reconnaissable et cohérente pour donner forme à la personnalité d’une entreprise, d’une organisation ou d’une personne.",
  },
  {
    title: "Visuels événementiels",
    description:
      "Des visuels qui donnent le ton, attirent l’attention et accompagnent la communication d’un événement.",
  },
  {
    title: "Création de contenu",
    description:
      "Des contenus visuels pensés pour porter un message et faire vivre une présence reconnaissable au fil du temps.",
  },
];

const ServicesOverview = () => {
  return (
    <section
      id="expertises"
      className="scroll-mt-20 overflow-hidden bg-[#f4f3ef] px-3 py-20 text-[#351909] sm:px-4 sm:py-24 md:py-28"
    >
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
        >
          <div className="grid gap-5 lg:grid-cols-[1.3fr_0.7fr] lg:items-end lg:gap-16">
            <h2 className="max-w-4xl text-[clamp(2.6rem,5.4vw,5.5rem)] font-semibold leading-[0.9] tracking-[-0.07em]">
              Les services.
            </h2>
            <p className="max-w-md text-sm leading-7 text-[#351909]/85 md:text-base md:leading-8 lg:justify-self-end lg:pb-2">
              Une identité à créer, un événement à annoncer ou des supports
              à faire vivre au quotidien.
            </p>
          </div>
        </motion.div>

        <div className="mt-8 grid gap-5 sm:mt-10 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.55,
                delay: index * 0.06,
                ease: "easeOut",
              }}
              className="min-w-0 rounded-[24px] bg-[#E6D2B9] p-6 sm:p-8"
            >
              <div className="min-w-0">
                <h3 className="max-w-[520px] text-[clamp(1.8rem,2.8vw,3rem)] font-medium leading-[0.94] tracking-[-0.065em]">
                  {service.title}
                </h3>
                <p className="mt-5 max-w-[430px] text-sm leading-7 text-[#351909]/85 sm:text-base sm:leading-8">
                  {service.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

      </Container>
    </section>
  );
};

export default ServicesOverview;
