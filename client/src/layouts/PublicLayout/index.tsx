import { matchPath, Outlet, ScrollRestoration, useLocation } from "react-router-dom";

import Navbar from "../../components/navigation/Navbar";
import ScrollToTop from "../../components/navigation/ScrollToTop";
import HomeFooter from "../../components/home/HomeFooter";
import "../../styles/manu-v3.css";
import "../../styles/home-v3.css";

const v3Layouts: Record<string, string> = {
  "/": "home-v3",
  "/about": "about-v3",
  "/services": "services-v3",
  "/portfolio": "portfolio-v3",
  "/contact": "contact-v3",
};

const PublicLayout = ({ loading = false }: { loading?: boolean }) => {
  const { pathname } = useLocation();
  const layout = !loading && (v3Layouts[pathname] ?? (matchPath("/portfolio/:slug", pathname) ? "project-v3" : undefined));

  return (
    <>
      {layout && <a className="manu-skip-link" href="#contenu">Aller au contenu</a>}
      <Navbar integratedHero={Boolean(layout)} />

      <main id="contenu" tabIndex={layout ? -1 : undefined} className={layout ? `manu-v3 ${layout}` : "pt-20"}>
        {loading ? <div className="min-h-[100svh] bg-[#f4f3ef]" /> : <Outlet />}
        {layout && <ScrollToTop />}
      </main>
      {layout && <div className="manu-v3"><HomeFooter /></div>}
      {!loading && <ScrollRestoration />}
    </>
  );
};

export default PublicLayout;
