import { Link } from "react-router-dom";

import Container from "../ui/Container";

const PortfolioClosing = () => {
  return (
    <section className="bg-[#E6D2B9] px-3 py-20 text-[#351909] sm:px-4 sm:py-24 md:py-28">
      <Container>
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="max-w-4xl text-[clamp(3rem,6.5vw,7rem)] font-semibold leading-[0.88] tracking-[-0.07em]">
            La prochaine idée
            <span className="block text-[#351909]/75">pourrait être la vôtre.</span>
          </h2>
          <Link
            to="/contact"
            className="inline-flex min-h-12 w-fit shrink-0 items-center justify-center rounded-full bg-[#351909] px-6 text-sm font-semibold text-[#E6D2B9] transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#351909]"
          >
            Parler de votre projet
          </Link>
        </div>
      </Container>
    </section>
  );
};

export default PortfolioClosing;
