import SocialIcon from "../ui/SocialIcon";
import { Link } from "react-router-dom";

import { navigation } from "../navigation/Navbar/navigation";
import { contactInfo, socialLinks } from "../../data";

const HomeFooter = () => (
  <footer className="home-footer">
    <div className="manu-shell">
      <div className="home-footer-grid">
        <div className="home-footer-signature">
          <Link to="/" aria-label="Manu, accueil">
            <img src="/media/brand/manu-complet-b-320.webp" alt="" width="320" height="187" loading="lazy" />
          </Link>
          <p>Designer de marque et directeur artistique<br />Kinshasa, RDC</p>
        </div>
        <nav className="home-footer-nav" aria-label="Navigation du pied de page">
          <h2>Navigation</h2>
          <ul>
            {navigation.map(({ href, label }) => <li key={href}><Link to={href}>{label}</Link></li>)}
          </ul>
        </nav>
        <div className="home-footer-socials">
          <h2>Retrouver Manu</h2>
          <ul>
            {socialLinks.map(({ platform, href, label }) => (
              <li key={platform}>
                <a href={href} aria-label={label} target="_blank" rel="noopener noreferrer"><SocialIcon platform={platform} /></a>
              </li>
            ))}
            <li>
              <a href={`https://wa.me/${contactInfo.whatsapp.replace(/\D/g, "")}`} aria-label="WhatsApp" target="_blank" rel="noopener noreferrer">
                <SocialIcon platform="whatsapp" />
              </a>
            </li>
          </ul>
        </div>
      </div>
      <small>© Manu</small>
    </div>
  </footer>
);

export default HomeFooter;

