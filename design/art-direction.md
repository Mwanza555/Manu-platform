# Manu · Direction artistique de l’accueil

**Version 0.1 · 8 décembre 2026 · Proposition soumise à validation**

Référence identitaire [Manu · Identité visuelle](brand-guidelines.md). Le client demande le portrait de Manu au centre, la palette chaude et une navigation intégrée à l’arrivée. Le concept, les proportions et leurs adaptations ci-dessous sont des propositions.

## Le portrait à la jonction des aplats

Le visiteur doit saisir la promesse de Manu, reconnaître la personne qui porte le travail et pouvoir ouvrir le portfolio ou le contacter. Le portrait détouré occupe l’axe de la composition. Son regard vers la gauche conduit vers le titre. Le beige dégage le visage et l’épaule sombre. Le brun profond donne au texte une surface stable. Le point où les aplats se rencontrent donne au portrait sa profondeur et rend visible le travail de composition propre au métier de Manu.

| Référence consultée | Principe exploité | Limite de la transposition |
|---|---|---|
| Visuel fourni, OMNIC Studio / Semaan | Sujet central qui traverse la frontière de deux masses. Texte d’un côté, respiration autour du regard et de la silhouette. | L’orange saturé, la grande inscription condensée, les chiffres, avatars, témoignages, cadres et autres accessoires restent propres à la référence. |
| Irving Penn, *Portraits in a Corner, 1948* | La rencontre de deux surfaces simples donne un contexte au sujet et met en évidence sa posture. | Le portrait de Manu garde son propre cadrage et ses couleurs. Le dispositif de studio de Penn sert de référence de composition. [Fraenkel Gallery](https://fraenkelgallery.com/exhibitions/irving-penn-portraits-in-a-corner-1948) |

## Composition du Hero

| Élément | Ordinateur | Smartphone |
|---|---|---|
| Surfaces | Deux aplats sous une bande haute beige continue avec la navigation. Environ 44 % de brun profond à gauche et 56 % de beige à droite. À ajuster selon l’espace réel du titre et du portrait. | Les masses se succèdent verticalement. Bande de navigation beige, titre sur brun, portrait centré sur beige, puis bloc de lecture et d’actions sur brun. |
| Portrait | Axe du visage proche du centre du Hero. La silhouette chevauche la jonction, avec le regard orienté vers le texte. Le bas du buste rejoint la base du Hero. La masse à droite donne de l’air autour de l’épaule. | Le front, les lunettes et les deux épaules restent lisibles. Le crop inférieur peut remonter vers le buste pour réduire la hauteur. Un chevauchement discret en bas du bloc titre relie les aplats si le texte reste dégagé. |
| Titre et lecture | Titre existant aligné sur la grille de la vitrine, à gauche, sur deux ou trois lignes selon la largeur. Garder un seul H1. Texte d’introduction directement dessous, de largeur courte. Le portrait mord sur l’aplat, avec un espace stable autour de tous les mots. | Ordre de lecture H1, portrait, texte d’introduction, actions. H1 visible dès l’arrivée. Les actions suivent le portrait de près. Autoriser la hauteur naturelle pour préserver l’ordre de lecture, le zoom et les petits écrans. |
| Actions | « Découvrir les projets → » en bouton beige plein, texte brun. « Parler de ma marque » en bouton secondaire avec contour et texte beige sur brun. Les destinations actuelles restent `/portfolio` et `/contact`. | Même priorité. Empiler les deux actions si l’espace est court, avec une zone tactile confortable. Garder la première action proche du premier écran lorsque sa hauteur le permet. |

Entre mobile et grand écran, basculer vers la composition empilée dès que la largeur manque pour isoler le texte du visage. Les proportions et le cadrage sont ajustables. Préserver le visage, l’ordre de lecture et la hiérarchie des actions prime sur une hauteur de plein écran imposée.

Le texte garde la sans-serif et le caractère de la vitrine. « marque » peut garder son accent typographique via la graisse ou la césure visuelle, avec un beige opaque. La profondeur vient des surfaces et du détourage. Le projet propose de retirer du Hero le numéro « 01 », le halo, le trait décoratif et l’ancienne carte en verre. La mention « Kinshasa — RDC » et la discipline figurent déjà ailleurs sur la vitrine. Le titre, l’introduction et les deux actions portent le message de l’accueil.

Le dernier aplat arrive au bord de la section Portfolio sur le fond clair existant. Le changement de fond marque la sortie du portrait. Les marges et l’alignement commun aux deux sections assurent le raccord. La photo et le titre apparaissent dès le rendu. Le mouvement porte surtout la transition de navigation. En mode de réduction des animations, les changements d’état sont immédiats.

## Navigation

| État | Aspect | Comportement |
|---|---|---|
| Accueil en haut de page | Bande beige opaque dans la continuité du Hero, logotype sombre existant, liens brun profond. Lien actif souligné en terre cuite, CTA de contact brun profond avec texte beige. Sur mobile, bouton de menu sombre et lisible sur beige. | Conserver la position fixe, les hauteurs (64 px / 68 px), l’ordre des liens et les zones interactives existantes. Le logo et les commandes restent au-dessus du portrait et disposent de leurs propres surfaces de lecture. |
| Accueil après défilement | Retrouver la barre flottante actuelle avec marges latérales, angles arrondis, blanc translucide, bordure, ombre et flou du fond. | Conserver la position fixe et le seuil actuel à plus de 20 px. Retrouver l’état intégré au retour dans les premiers 20 px. L’emprise de l’en-tête reste stable. |
| Autres pages | Les deux apparences actuelles de la barre, selon le défilement de la page. | L’intégration au Hero dépend de la route d’accueil et de la position réelle, y compris en cas d’ancre ou de retour via l’historique. |
| Menu mobile ouvert | Panneau lisible au-dessus du portrait et des autres sections. Conserver le panneau et les liens actuels. | Garder le bouton et son état `aria-expanded`, le parcours de navigation, la fermeture après sélection et l’accès au contact. Tester la superposition sur les deux états de barre. |

La transition porte sur la couleur de surface, la bordure et l’ombre. Les dimensions, les alignements et les zones de clic gardent leur position. La préférence de réduction du mouvement s’applique à cette transition. À l’arrivée sur une position restaurée, l’état de la barre doit correspondre au défilement effectif. Le routeur continue de gérer les arrivées en haut, les ancres et l’historique. Examiner le focus visible, le lien actif et le contraste sur chaque surface de navigation.

## Incidences sur les sections et pages

L’examen du code a couvert le portfolio d’accueil et son carrousel, Services, Méthode, À propos, Contact, ainsi que la galerie et les fiches du portfolio. Les surfaces blanches, gris chauds et presque noires y servent de neutres éditoriaux. Leurs mélanges avec les couleurs des réalisations font partie de la présentation des travaux. **Aucune incompatibilité avec la direction proposée ne justifie une intervention hors Hero et navigation dans le périmètre inspecté.**

| Élément concerné | Incompatibilité constatée | Intervention minimale proposée | Justification |
|---|---|---|---|
| Hero d’accueil · `HomeHero` | La grille actuelle place une carte translucide et un numéro dans l’espace destiné au sujet. Le portrait client est absent. | Remplacer le bloc graphique par le portrait et refaire les aplats et l’équilibre du Hero. | Le portrait devient le centre de la composition, tandis que la promesse et les liens existants restent lisibles. |
| Navigation · `Navbar`, `NavLogo`, `NavLinks`, `NavActions`, `MobileMenu` | Le blanc translucide flotte au-dessus de la page dès l’arrivée. Les liens secondaires emploient du sombre à opacité réduite. | Créer une variante d’arrivée propre à l’accueil, avec beige opaque et liens contrastés. Conserver les styles actuels de défilement et les composants de navigation. | La bande appartient à la composition tout en gardant des commandes stables et repérables. |

Le raccord Hero–Portfolio se traite au bord du Hero. La galerie, ses médias et ses parcours suivent leur propre composition. Le ton des photos et les couleurs des études restent ceux des ressources existantes. Les corrections éditoriales ou l’intégration de vrais projets relèvent d’un chantier distinct.

## Critères de validation après réalisation

- Le portrait est le premier élément visuel repéré au centre. Le regard, les lunettes et le contour des épaules restent lisibles sur desktop et mobile. Les textes et commandes restent dégagés à 320 px, sur un écran court et au zoom.
- La navbar se fond dans le beige à l’arrivée sur l’accueil, puis retrouve son apparence et sa position actuelles au défilement. Contrôler la transition dans les deux sens, les liens actifs, le focus, l’ouverture du menu et les positions restaurées.
- Le Hero garde le titre, le texte d’introduction et les deux destinations de CTA. Les parcours de contact, les liens de menu, le carrousel, les fiches et leur retour à la galerie sont rejoués. Vérifier les ancres en ouverture directe et le défilement lors des retours Précédent et Suivant.
- Contrôler les contrastes réels, y compris les états interactifs, les superpositions et le rendu des variantes web du portrait. Vérifier la netteté du détourage et le poids du média aux tailles effectivement servies.

## Décisions à valider

| Décision | Origine | Statut |
|---|---|---|
| Portrait central, présence des trois couleurs, navigation intégrée puis flottante | Officielle, brief client | Exigences explicites. |
| Composition à deux aplats avec leur jonction sous le portrait, suppression de la carte en verre dans le Hero | Nouvelle proposition | En attente de validation. |
| Lecture empilée sur smartphone, CTA principal vers les projets, contact en second | Héritée pour les destinations et la priorité. Nouvelle proposition pour la composition. | Composition à valider. |
| Bande beige et logo sombre à l’arrivée, accent terre cuite, retour aux styles flottants existants | Nouvelle proposition pour l’état d’arrivée. Héritée pour les styles au défilement. | Variante d’arrivée à valider. |
| Master du portrait et droit de publication | Portrait fourni par le client | Source de production et autorisation à confirmer. |

**Évaluation de la proposition · Satisfaisante sous réserve.** Les choix sont documentés et les paires de couleurs sont mesurées. Le cadrage, la transition et le contraste effectif nécessitent une validation sur interface. La mise en œuvre attend l’approbation de l’identité actualisée et de cette direction artistique.
