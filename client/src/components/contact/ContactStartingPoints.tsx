const startingPoints = [
  {
    title: "Lancer ou repenser une marque",
    detail: "Une nouvelle activité, un changement de cap ou une identité à faire évoluer.",
  },
  {
    title: "Préparer un événement ou une campagne",
    detail: "Des visuels pour annoncer, informer et accompagner le projet.",
  },
  {
    title: "Créer des contenus",
    detail: "Des supports adaptés aux canaux où votre marque s’exprime.",
  },
];

const ContactStartingPoints = () => (
  <section className="contact-v3-topics" aria-labelledby="contact-starting-points-title">
    <div className="manu-shell contact-v3-topics-inner">
      <div className="contact-v3-topics-intro">
        <h2 id="contact-starting-points-title">De quoi peut-on<br /> <em>parler&nbsp;?</em></h2>
        <p>Une idée, un objectif ou une question suffisent pour commencer.</p>
      </div>
      <ul className="contact-v3-topic-list">
        {startingPoints.map(({ title, detail }) => (
          <li key={title}>
            <h3>{title}</h3>
            <p>{detail}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default ContactStartingPoints;
