import type { Project, ProjectImage } from "../../types/project";

const image = (folder: string, file: string, alt: string, caption?: string): ProjectImage => ({
  src: "/portfolio/" + encodeURIComponent(folder) + "/" + encodeURIComponent(file),
  alt,
  caption,
});

const artboard = (folder: string, suffix: string, alt: string) =>
  image(folder, "Plan de travail 1" + suffix + ".png", alt);

const cover = (slug: string, height = 2000) => ({
  basePath: "/media/portfolio/real/" + slug,
  widths: [480, 768, 1200, 1600],
  width: 1600,
  height,
});

const project = (
  slug: string,
  title: string,
  category: string,
  shortDescription: string,
  description: string,
  gallery: ProjectImage[],
  height?: number,
): Project => ({
  id: slug,
  slug,
  title,
  category,
  shortDescription,
  description,
  coverImage: "/media/portfolio/real/" + slug + "-1600.webp",
  responsiveCover: cover(slug, height),
  gallery: gallery.map((asset, index) => (
    index > 0 && asset.src.startsWith("/portfolio/")
      ? {
          ...asset,
          src: asset.src.replace("/portfolio/", "/media/portfolio/real/details/").replace(/\.png$/, ".webp"),
        }
      : asset
  )),
  services: [category],
});

const africaTechDetail = (
  alt: string, x: number, y: number, width: number, height: number,
): ProjectImage => ({
  src: "/media/portfolio/real/africatech-1600.webp",
  alt,
  detail: { x, y, width, height, sourceWidth: 768, sourceHeight: 989 },
});

// Textes provisoires à faire relire par Manu.
// Descriptions limitées aux éléments observables, sans attribution de contexte
// ou de résultats non communiqués. Les études historiques restent séparées.
export const realProjects: Project[] = [
  project(
    "uzima",
    "UZIMA Fashion",
    "Identité visuelle",
    "Une identité visuelle pour UZIMA Fashion, déclinée sur les vêtements, les étiquettes, le packaging et les supports de communication.",
    "La planche de construction présente le signe UZIMA aux côtés d’une palette olive et beige. Les mises en situation montrent comment ce signe passe du vêtement aux étiquettes et au sac en toile, puis aux cartes et à l’affichage. Les supports changent, tandis que le signe et les couleurs permettent de reconnaître la marque.",
    [
      image("UZIMA", "U1.png", "Logotype UZIMA Fashion sur une scène de boutique aux tons olive"),
      image("UZIMA", "U6.png", "Construction du logotype UZIMA et présentation du concept", "Construction du logotype"),
      image("UZIMA", "U2.png", "Palette chromatique olive et beige", "Palette olive et beige"),
      image("UZIMA", "U3.png", "Vêtement vert olive portant le signe UZIMA", "Le signe sur un vêtement"),
      image("UZIMA", "U4.png", "Déclinaisons des étiquettes UZIMA"),
      image("UZIMA", "U5.png", "Sac en toile aux couleurs UZIMA", "Sac en toile"),
      image("UZIMA", "U7.png", "Affiche UZIMA présentant un vêtement", "Affichage · vêtement"),
      image("UZIMA", "U8.png", "Affiche typographique UZIMA", "Affichage · visuel typographique"),
      image("UZIMA", "U9.png", "Cartes UZIMA sur fond minéral", "Cartes UZIMA"),
    ],
  ),
  project(
    "i-tech",
    "Lancement officiel I-TECH",
    "Communication événementielle",
    "Une série de supports pour le lancement I-TECH, associant visuels d'information et mises en situation de signalétique événementielle.",
    "Le dossier réunit deux types de supports. Les fonds de scène et le roll-up montrent la signalétique du lancement. La bannière et les visuels sur la participation, les critères d’éligibilité et l’inscription transmettent les informations pratiques. Les mises en situation présentent également des versions en bleu et en magenta.",
    [
      artboard("LANCEMENT OFFICIEL I-TECH", "", "Fond de scène I-TECH bleu et blanc en mise en situation"),
      artboard("LANCEMENT OFFICIEL I-TECH", " copie 3", "Bannière bleue I-TECH"),
      artboard("LANCEMENT OFFICIEL I-TECH", " copie 4", "Visuel Pourquoi participer ?"),
      artboard("LANCEMENT OFFICIEL I-TECH", " copie 5", "Visuel Critères d'éligibilité"),
      artboard("LANCEMENT OFFICIEL I-TECH", " copie 6", "Visuel Inscrivez-vous"),
      artboard("LANCEMENT OFFICIEL I-TECH", " copie", "Fond de scène magenta en mise en situation"),
      artboard("LANCEMENT OFFICIEL I-TECH", " copie 2", "Roll-up magenta en mise en situation"),
    ], 1600,
  ),
  project(
    "webtrade",
    "WebTrade",
    "Identité visuelle",
    "Un univers graphique violet articulé autour du logotype WebTrade, présenté à travers ses variantes et plusieurs applications numériques et imprimées.",
    "Les planches montrent la construction géométrique du signe et les variantes du logotype sur fond clair, sombre et violet. Les mises en situation sur téléphone, affiche suspendue et support translucide montrent comment le signe peut s’intégrer à des formats différents.",
    [
      image("WEB TRADE", "WT 10.png", "Logotype WebTrade sur une silhouette graphique violette"),
      image("WEB TRADE", "WT 1.png", "Construction géométrique du signe WebTrade"),
      image("WEB TRADE", "WT 2.png", "Palette de couleurs WebTrade"),
      image("WEB TRADE", "WT 3.png", "Logotype blanc sur violet profond"),
      image("WEB TRADE", "WT 4.png", "Logotype blanc sur violet vif"),
      image("WEB TRADE", "WT 5.png", "Logotype sombre sur blanc"),
      image("WEB TRADE", "WT 6.png", "Logotype blanc sur fond sombre"),
      image("WEB TRADE", "WT 7.png", "Mise en situation du signe sur un téléphone"),
      image("WEB TRADE", "WT 8.png", "Mise en situation d'une affiche suspendue WebTrade"),
      image("WEB TRADE", "WT 9.png", "Application du signe WebTrade sur un support translucide"),
    ],
  ),
  project(
    "yimatey-online",
    "YIMATEY Online",
    "Identité visuelle",
    "Une identité visuelle aux nuances de bleu, comprenant un système de logotypes, une palette, une typographie et des déclinaisons sur plusieurs supports.",
    "La présentation réunit une planche de concept, deux compositions du logotype et plusieurs variantes de couleurs. La palette bleue et la typographie Benzin servent de repères communs. Les mises en situation montrent le signe sur un téléphone, une casquette et un visuel de présentation des services.",
    [
      artboard("YIMATEY", "", "Logotype YIMATEY Online sur fond graphique bleu"),
      artboard("YIMATEY", " copie 7", "Planche de présentation du concept du logo"),
      artboard("YIMATEY", " copie 5", "Variantes horizontale et empilée du logotype"),
      artboard("YIMATEY", " copie 6", "Typographie Benzin et palette chromatique bleue"),
      artboard("YIMATEY", " copie 8", "Logotype blanc sur bleu cobalt"),
      artboard("YIMATEY", " copie 9", "Logotype blanc sur bleu roi"),
      artboard("YIMATEY", " copie 10", "Logotype sombre sur fond blanc"),
      artboard("YIMATEY", " copie", "Signe YIMATEY sur un téléphone"),
      artboard("YIMATEY", " copie 2", "Casquette avec le signe YIMATEY"),
      artboard("YIMATEY", " copie 3", "Téléphone dans une composition bleue"),
      artboard("YIMATEY", " copie 4", "Visuel de présentation des services"),
    ],
  ),
  project(
    "africatech",
    "AfricaTech",
    "Présentation d'identité",
    "Une planche de présentation de l'identité AfricaTech, réunissant signe graphique, couleurs et mises en situation sur différents supports.",
    "La planche rassemble le logotype AfricaTech Innovations, un signe inspiré de la silhouette du continent africain et une palette associant bleu nuit, magenta et blanc. Elle présente aussi l’identité sur une enseigne, des vêtements et des accessoires. Les détails ci-dessous sont des agrandissements de cette même planche.",
    [
      image("MOCKUP AFRICATECH", "MOCKUP AFRICATECH.png", "Planche AfricaTech avec logotype, palette, enseigne, vêtements et autres applications"),
      africaTechDetail("Détail du logotype AfricaTech Innovations", 20, 18, 732, 263),
      africaTechDetail("Détail du signe et de la palette AfricaTech", 20, 284, 277, 418),
      africaTechDetail("Détail de l’enseigne AfricaTech en situation", 301, 554, 451, 247),
    ], 2060,
  ),
];
