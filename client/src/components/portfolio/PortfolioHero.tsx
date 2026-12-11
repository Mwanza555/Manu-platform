import Container from "../ui/Container";

const PortfolioHero = () => {
  return (
    <section className="-mt-20 bg-[#351909] text-[#E6D2B9]">
      <Container className="grid gap-5 pb-10 pt-28 sm:gap-7 sm:pb-12 lg:min-h-[340px] lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:items-end lg:gap-14 lg:pb-14">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.14em]">
            Portfolio / Design graphique
          </p>
          <h1 className="mt-5 max-w-[760px] text-[clamp(2.25rem,5.2vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.055em] sm:mt-6">
            Chaque projet, une identit&eacute;.
          </h1>
        </div>

        <p className="max-w-[420px] text-base leading-relaxed lg:justify-self-end lg:pb-1 lg:text-lg">
          D&eacute;couvrez une s&eacute;lection de mes r&eacute;alisations, de l'identit&eacute; visuelle &agrave; ses d&eacute;clinaisons sur diff&eacute;rents supports.
        </p>
      </Container>
    </section>
  );
};

export default PortfolioHero;
