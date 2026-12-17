import { Link } from "react-router-dom";

const references = [
  ["desa", "Desa FX"],
  ["elus", "Élus"],
  ["cleanshasa", "Cleanshasa"],
  ["yimatey", "YIMATEY Online"],
  ["ethia", "Ethia Business"],
  ["jeunesse", "Jeunesse de 26 provinces"],
  ["ekonal", "Ekonal Group"],
  ["africa", "AfricaTech Innovations"],
  ["webtrade", "WebTrade"],
];

const HomeAbout = () => (
  <>
    <section className="manu-shell home-about" aria-labelledby="presentation-titre">
      <div className="home-about-copy" data-home-reveal>
        <h2 id="presentation-titre">Un regard créatif.<br />Une vision à partager.</h2>
        <p>
          Moi, c’est Manu, designer de marque et directeur artistique basé à Kinshasa.
          <span className="home-desktop-detail"> J’associe stratégie, créativité et attention aux détails pour donner une personnalité aux marques.</span>
        </p>
        <Link className="manu-button manu-button-black" to="/about">En savoir plus sur moi</Link>
      </div>
      <img className="home-about-portrait" data-home-reveal src="/media/manu-v3/portrait-about.png" alt="Manu, portrait de face" loading="lazy" decoding="async" />
    </section>
    <section className="manu-shell home-references" data-home-reveal aria-labelledby="references-titre">
      <h2 id="references-titre">Références</h2>
      <ul>
        {references.map(([slug, title]) => (
          <li key={slug}><img src={`/media/manu-v3/ref-${slug}.webp`} alt={title} loading="lazy" decoding="async" /></li>
        ))}
      </ul>
    </section>
  </>
);

export default HomeAbout;
