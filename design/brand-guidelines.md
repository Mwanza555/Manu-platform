# Manu · Identité visuelle

**Version 0.1 · 8 décembre 2026 · En attente de validation des règles d’application**

Charte de la vitrine de Manu, designer graphique basé à Kinshasa. Les couleurs et le portrait proviennent du brief client. Le nouveau Hero et l’état d’arrivée de la navigation constituent leur première expression. Précieux soumet les décisions proposées à validation avant leur application.

## Fondements et usages

La vitrine permet de comprendre l’offre de Manu, de découvrir ses projets et de prendre contact. La présentation actuelle met l’accent sur l’écoute, l’intention et la construction d’identités visuelles claires et cohérentes. Le profil cite les marques, les entrepreneurs et les équipes créatives. Une découverte rapide sur téléphone et un examen plus détaillé des travaux sur ordinateur sont des usages à couvrir, sans prétendre connaître la part de chacun.

La personnalité recherchée associe présence et précision. Le portrait établit la relation avec Manu. Les alignements, le contraste typographique et le soin apporté aux images expriment son métier. La palette réchauffe la présentation tandis que les fonds neutres laissent les travaux garder leurs propres univers.

## Ressources vérifiées

| Ressource | Caractéristiques et usage |
|---|---|
| `BRAND COLOR MANU.png` | Copie locale dans `client/public`. PNG sRGB, 2 160 × 2 700 px, 46 642 octets, opaque. Les trois valeurs ont été confirmées par échantillonnage au centre des aplats. |
| `POUR SITE.png` | Copie locale dans `client/public`. PNG sRGB, 2 160 × 2 700 px, 4 337 822 octets, rapport 4:5 et canal alpha effectif de 0 à 255. Portrait détouré, regard vers la gauche, vêtements sombres. Source du Hero. |
| Référence de composition | Visuel OMNIC Studio / Semaan fourni en pièce jointe. JPEG de 736 × 920 px et 56 707 octets. La composition sert de référence d’étude. |
| Logotypes Manu | Variantes complètes et pictogrammes clairs/sombres présents dans `client/public`. Variantes web existantes dans `client/public/media/brand`. Usage établi dans la navigation et les ressources du site. |

Les deux pièces jointes PNG ont été vérifiées séparément. Le portrait joint et l’image de palette jointe mesurent chacun 1 638 × 2 048 px. La copie locale de `POUR SITE.png`, plus grande et dotée d’un canal alpha vérifié, est proposée comme master. Manu doit confirmer la version de production et les droits de publication. Lors de l’intégration, prévoir des dérivés responsifs avec transparence. Évaluer les contours, la fidélité des tons de peau et le poids avant de choisir les exports.

## Palette et rôles

| Couleur | HEX | Rôle proposé | Origine de la couleur | Approbation |
|---|---|---|---|---|
| Brun profond | `#351909` | Aplat sombre du Hero. Texte, commandes et focus sur beige. | Officielle, palette du brief | Valeur demandée. Rôle à valider. |
| Beige chaud | `#E6D2B9` | Fond clair du portrait et de l’en-tête initial. Texte et bouton principal sur brun profond. | Officielle, palette du brief | Valeur demandée. Rôle à valider. |
| Brun terre cuite | `#883F1E` | Accent limité sur beige, par exemple le trait du lien actif de la navigation initiale. | Officielle, palette du brief | Valeur demandée. Rôle à valider. |
| Neutres existants | `#111111`, `#FFFFFF`, `#F4F3EF`, `#F4F3F0`, `#E9E8E3` | Fonds éditoriaux, texte, supports de portfolio et navigation standard selon leurs usages actuels. | Héritée, composants et styles de la vitrine | Conservation prescrite par le brief. Approbation historique des valeurs non vérifiée. |

Le beige et le brun profond portent la composition en aplats. La terre cuite intervient à l’échelle d’un signe ou d’un état interactif. Les neutres continuent de servir les pages existantes, la navigation après défilement et la présentation des réalisations. Garder les textes et les actions sur des fonds stables et mesurer leur contraste après tout usage d’opacité.

### Contrastes mesurés

Calcul sur couleurs sRGB opaques, sans image ni transparence. Seuils WCAG 2.2 AA de 4,5:1 pour le texte courant, 3:1 pour le texte de grande taille et 3:1 pour les informations visuelles nécessaires des commandes et de leurs états. Ces mesures qualifient les paires de couleurs. La vérification sur l’interface rendue reste à faire.

| Paire | Ratio | Usage |
|---|---:|---|
| Brun profond et beige | 11,04:1 | Texte, boutons et focus. Paire principale. |
| Terre cuite et beige | 5,14:1 | Accent, texte courant et contour sur beige. Employer à pleine opacité. |
| Brun profond et terre cuite | 2,15:1 | Aplats décoratifs uniquement lorsqu’ils sont adjacents. |
| Blanc et brun profond | 16,22:1 | Texte sur surface sombre si un élément existant l’exige. |
| Blanc et terre cuite | 7,56:1 | Association lisible si une commande requiert exceptionnellement ce fond. |
| Blanc et beige | 1,47:1 | Surfaces distinctes. Pour un contrôle ou du texte sur beige, employer le brun profond. |
| Beige et fond du portfolio d’accueil `#F4F3F0` | 1,32:1 | Raccord de surfaces. Assurer la séparation par l’espacement et la hiérarchie de section. |

Le lien actif garde un signe de forme comme le soulignement et son indication sémantique. Les états au clavier restent visibles en brun sur beige ou en beige sur brun. Pour une bordure indispensable à l’identification du bouton secondaire, utiliser la paire brun/beige à contraste mesuré.

## Typographie et langage graphique

La vitrine hérite de la sans-serif système de Tailwind. Les fichiers `constants/typography.ts` et `constants/colors.ts` sont vides, et le code inspecté ne charge aucune police de marque. Conserver la famille système et ses substitutions natives. Les titres utilisent couramment la graisse 600 et un interlettrage serré, le texte courant la graisse normale et les commandes les graisses 500 à 600. Adapter les retours de ligne et l’interligne à la largeur disponible. Préserver la lisibilité des accents et le texte au zoom. Aucune nouvelle licence typographique à prévoir pour cette proposition.

Les sections existantes alternent surfaces claires et sombres, titres de grande taille, séparateurs fins et images cadrées. Les arrondis servent notamment les commandes et les cadres d’image. La proposition conserve ces règles héritées là où elles restent utiles. Les aplats du Hero donnent la priorité à la découpe du portrait.

## Logo, pictogrammes et images

- Garder le logotype complet sombre servi aujourd’hui par `NavLogo` sur le beige d’arrivée et sur la barre claire standard. La variante claire existante reste réservée aux fonds sombres compatibles, si un usage est approuvé. Respecter les proportions, l’intégrité des fichiers et leur dégagement autour des liens. La zone de protection officielle et la taille minimale restent à confirmer. Les dimensions actuelles en navigation servent de repère de lisibilité.
- Garder l’iconographie linéaire Lucide, les traits de poids comparables à l’existant et le symbole Manu employé par les CTA de navigation. Maintenir les noms accessibles des boutons et les indices d’état lisibles au clavier.
- Garder les tons naturels du portrait, son sens de regard et les détails des lunettes. Le détourage permet de le poser entre deux aplats. Surveiller les franges du fichier sur beige et la séparation du vêtement sombre sur le brun. Préserver l’étalonnage des projets, des visuels de services et de la photographie déjà utilisée dans À propos.

## Registre et validation

| Décision | Origine | Statut | Source ou preuve |
|---|---|---|---|
| Les trois couleurs, le portrait fourni et les limites du chantier | Officielle | Exigences explicites | Brief du 8 décembre. |
| Typographie système, logotype actuel, iconographie et neutres des autres pages | Héritée | Conservation prescrite. Approbation historique des détails non vérifiée. | `styles/global.css`, composants publics et `Navbar`. |
| Brun et beige en aplats, terre cuite en accent, traitement du focus et dérivés du portrait | Nouvelle proposition | En attente de validation | Mesures ci-dessus et [direction artistique](art-direction.md). |

Valider les rôles chromatiques et l’usage du logotype sombre sur beige. Confirmer le master du portrait à publier et l’autorisation de l’utiliser. Le document établit une première charte dans le dépôt. Les contrastes rendus, le cadrage et la lisibilité du logo à petite taille seront contrôlés après réalisation.

Références [WCAG 2.2, contraste du texte](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [Contraste des éléments non textuels](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast)
