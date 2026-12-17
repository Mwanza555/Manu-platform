import { NavLink } from "react-router-dom";

import { navigation } from "./navigation";

const NavLinks = () => (
  <ul className="manu-nav-links">
    {navigation.filter(({ href }) => href !== "/contact").map(({ href, label }) => (
      <li key={href}><NavLink to={href} end={href === "/"}>{label}</NavLink></li>
    ))}
  </ul>
);

export default NavLinks;
