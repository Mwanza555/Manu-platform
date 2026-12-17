import { useLocation } from "react-router-dom";

import NavLogo from "./NavLogo";
import NavLinks from "./NavLinks";
import NavActions from "./NavActions";
import MobileMenu from "./MobileMenu";
import useScroll from "../../../hooks/useScroll";
import "./navbar.css";

const Navbar = ({ integratedHero }: { integratedHero: boolean }) => {
  const { pathname } = useLocation();
  const isScrolled = useScroll(50);
  const integrated = integratedHero && !isScrolled;

  return (
    <header className={`manu-navbar manu-v3${integrated ? " manu-navbar-integrated" : ""}`}>
      <nav className="manu-nav-surface" aria-label="Navigation principale">
        <NavLogo light={integrated} />
        <NavLinks />
        <NavActions />
        <MobileMenu key={pathname} />
      </nav>
    </header>
  );
};

export default Navbar;
