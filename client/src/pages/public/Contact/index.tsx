import ContactChannels from "../../../components/contact/ContactChannels";
import ContactSocials from "../../../components/contact/ContactSocials";
import ContactStartingPoints from "../../../components/contact/ContactStartingPoints";
import Container from "../../../components/ui/Container";

const ContactPage = () => {
  return (
    <>
      <section aria-labelledby="contact-title" className="-mt-20 bg-[#351909] text-[#E6D2B9]">
        <Container className="grid gap-8 pb-14 pt-28 sm:gap-10 sm:pb-20 sm:pt-36 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.85fr)] lg:items-center lg:gap-16 lg:pb-24">
          <div>
            <h1 id="contact-title" className="text-[clamp(2.75rem,6.3vw,6rem)] font-semibold leading-[0.93] tracking-[-0.065em]">
              Une idée en tête&nbsp;?<br />
              Parlons-en.
            </h1>

            <p className="mt-5 max-w-[42ch] text-base leading-relaxed text-[#E6D2B9]/90 sm:mt-7 sm:text-lg">
              Une identité à créer, un événement à faire connaître ou des contenus
              à imaginer&nbsp;? Racontez-moi ce que vous avez en tête.
            </p>
          </div>
          <ContactChannels />
        </Container>
      </section>
      <ContactStartingPoints />
      <ContactSocials />
    </>
  );
};

export default ContactPage;
