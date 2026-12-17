import ContactChannels from "../../../components/contact/ContactChannels";
import ContactStartingPoints from "../../../components/contact/ContactStartingPoints";
import "../../../styles/contact-v3.css";

const ContactPage = () => (
  <>
    <section className="contact-v3-hero" aria-labelledby="contact-title">
      <div className="manu-shell contact-v3-hero-inner">
        <div className="contact-v3-intro">
          <p className="contact-v3-label">Contact</p>
          <h1 id="contact-title">
            Une idée en tête&nbsp;?<br />
            <em>Parlons-en.</em>
          </h1>
          <p className="contact-v3-description">
            Vous lancez une marque, vous repensez son image ou vous préparez un projet créatif&nbsp;?
            Racontez-moi ce que vous avez en tête.
          </p>
        </div>
        <ContactChannels />
        <p className="contact-v3-location">Kinshasa, RDC · Sur place et à distance</p>
      </div>
    </section>
    <ContactStartingPoints />
  </>
);

export default ContactPage;
