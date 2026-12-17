import { NavLink } from "react-router-dom";

type NavActionsProps = {
  mobile?: boolean;
  onClick?: () => void;
};

const NavActions = ({ mobile, onClick }: NavActionsProps) => (
  <NavLink
    className={`manu-button manu-nav-action${mobile ? " manu-nav-action-mobile manu-button-copper" : ""}`}
    to="/contact"
    onClick={onClick}
  >
    <span>Parlons de votre projet</span>
    <span className="manu-nav-action-icon">
      <img src="/media/brand/manu-sans-titre-n-96.webp" alt="" width="96" height="105" />
    </span>
  </NavLink>
);

export default NavActions;
