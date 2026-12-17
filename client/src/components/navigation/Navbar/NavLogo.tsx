import { Link } from "react-router-dom";

const NavLogo = ({ light }: { light: boolean }) => (
  <Link to="/" className="manu-nav-logo" aria-label="Manu, accueil">
    <img src={`/media/brand/manu-complet-${light ? "b" : "n"}-320.webp`} width="320" height="187" alt="" fetchPriority="low" />
  </Link>
);

export default NavLogo;
