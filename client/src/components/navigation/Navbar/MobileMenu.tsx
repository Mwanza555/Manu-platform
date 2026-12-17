import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";

import NavActions from "./NavActions";
import { navigation } from "./navigation";

const MobileMenu = () => {
  const [open, setOpen] = useState(false);
  const group = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 768px)");
    const close = () => setOpen(false);
    const onOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !group.current?.contains(event.target)) close();
    };
    const onEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      close();
      toggle.current?.focus();
    };

    desktop.addEventListener("change", close);
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("keydown", onEscape);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("keydown", onEscape);
    };
  }, [open]);

  return (
    <div className="manu-mobile-nav" ref={group}>
      <button
        ref={toggle}
        type="button"
        aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        aria-expanded={open}
        aria-controls="manu-mobile-panel"
        className="manu-nav-toggle"
        onClick={() => setOpen((current) => !current)}
      >
        <span className="manu-nav-toggle-icon" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>
      <div id="manu-mobile-panel" className="manu-mobile-panel" inert={!open}>
        <ul>
          {navigation.map(({ href, label }) => (
            <li key={href}>
              <NavLink to={href} end={href === "/"} onClick={() => setOpen(false)}>{label}</NavLink>
            </li>
          ))}
        </ul>
        <NavActions mobile onClick={() => setOpen(false)} />
      </div>
    </div>
  );
};

export default MobileMenu;
