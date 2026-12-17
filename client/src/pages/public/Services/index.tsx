import ServicesClosing from "../../../components/services/ServicesClosing";
import ServicesHero from "../../../components/services/ServicesHero";
import ServicesOverview from "../../../components/services/ServicesOverview";
import VisualIdentity from "../../../components/services/VisualIdentity";
import "../../../styles/services-v3.css";

const ServicesPage = () => (
  <>
    <ServicesHero />
    <VisualIdentity />
    <ServicesOverview />
    <ServicesClosing />
  </>
);

export default ServicesPage;
