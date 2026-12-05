# 5. Directions artistiques (en choix)

Trois pistes, chacune avec une idée visuelle forte. Les maquettes sont dans le canevas de design, hors du dépôt.

## A · Parchemin — le rouleau de la semaine
**Idée :** la semaine est un rouleau de Torah avec ses rouleaux de bois ; les 7 colonnes se lisent de droite à gauche et chaque alya lue est encrée.
- **Lecteur :** inspiré d'une page de Mikraot Gedolot, Targoum encadré de filets dorés, ligne de lecture marquée d'un losange.
- **Matière :** parchemin texturé (marbrures, fibres, grain, taches, bords brunis), titres dorés, double filet et ornements d'angle.
- **Couleurs :** Vélin `#F4EAD3` · Encre `#2A2119` · Or `#8C6114` · Grenat `#7A2E2E` · Cèdre `#6B4423`
- **Typo :** Frank Ruhl Libre (texte sacré) · Cormorant Garamond (titres) · Inter (interface)
- **Pour :** très respectueux, parle au public traditionnel. **Contre :** plus chargé, peut sembler vieillot à un public jeune.

## B · Nuit — la ménorah qui s'allume
**Idée :** une ménorah à 7 branches sous un ciel étoilé au-dessus de la silhouette de Jérusalem ; chaque alya lue allume une branche, la flamme du jour clignote.
- **Lecteur :** prompteur, le passage en cours en pleine lumière, le reste s'efface.
- **Couleurs :** Nuit `#070C17` · Surface `#182338` · Pierre `#EEE7D8` · Lampe `#E8B04B` · Ciel `#7FB2E5`
- **Typo :** Heebo (interface, latin et hébreu) · Noto Serif Hebrew (texte)
- **Pour :** image forte, compréhensible d'un coup d'œil, idéale le soir. **Contre :** le mode sombre par défaut ne plaît pas à tous.

## C · Lumière — le parcours en 7 étapes
**Idée :** la semaine est un chemin de jeu jusqu'à Shabbat, avec les avatars de la famille sur le parcours et des badges façon autocollants.
- **Lecteur :** cartes une par une avec barre de temps et avance automatique.
- **Style :** contours noirs épais, ombres décalées, formes organiques colorées.
- **Couleurs :** Tekhelet `#2347C6` · Soleil `#FFD45C` · Corail `#FF8A65` · Menthe `#7ED9B0` · Lilas `#C9B6FF` · Encre `#14213D`
- **Typo :** Rubik (interface) · David Libre (texte)
- **Pour :** très motivant pour familles, débutants, enfants. **Contre :** moins solennel.

## Orientation retenue : « Pratique »
Retour du 17/11 : priorité à ce qui est **pratique et utile**, pas aux symboles décoratifs.
- Écartés : la ménorah (sans rapport avec Shnayim Mikra) et une direction calligraphique (difficile à lire).
- Accueil : temps de lecture restant avant Shabbat, heure d'allumage selon la ville, liste des 7 alyot (jour, versets, durée, état), bouton « Lire l'alya du jour », bouton « Imprimer pour Shabbat ».
- Trois modes : clair, sombre, texte (voir [03-lecteur-v1.md](03-lecteur-v1.md)).
- Style sobre et très lisible, une seule couleur d'action ; des pistes A, B, C ne restent que couleurs et typographie si besoin.

## V2 — d'après les références envoyées (18/11)
- **Suivi des alyot** (réf. appli d'humidité) : échelle verticale des 7 alyot, une ligne qui se courbe en vague à l'alya choisie, poignée ronde, grand nom de l'alya, quelques valeurs étiquetées (versets, durée, reste avant Shabbat). On touche une alya pour voir son détail.
- **Lecture** (réf. MidnightReads et « AI Book Reader ») : titres en serif éditorial (Newsreader), bloc en cours surligné, barre flottante en pilule (− / Auto / +), bouton Targoum (= / −20 % / −40 %), panneau « Aa » en verre dépoli.
- **Clair** : fond crème chaud avec halo pêche discret. **Sombre** : brun-noir chaud, accents dorés. **Texte** : papier, interface masquée.
- Mise en page fluide, testée à 320×568, 360×640, 360×800, 390×844, 430×932, 480×854, 768×1024 et 854×480.

## Pages de la V2 (18/11)
- Bienvenue en 3 étapes : langue, lieu (Israël / diaspora + ville), rythme + heure du rappel.
- Accueil, Lecteur, **Année** (54 parachiyot par livre), **Groupes** (famille nominative, synagogue en vue anonyme), **Réglages** (4 apparences, 6 langues, 5 polices, taille, lieu, rappel, lecture), **Imprimer pour Shabbat**.
- Quatre apparences : Clair, Sombre, Texte et **Parchemin** (texture de la direction A, titres dorés), validée par l'utilisateur.

## À faire
- Choisir une direction (ou un mélange, par ex. la ménorah de B avec le côté communautaire de C).
- Vérifier le texte hébreu et araméen des maquettes (Béréchit 29:18–22) contre Sefaria.

## Passe de design du 05/12/2026
Demande du propriétaire : « Améliore le design de la progression et de la page d'entrée », sur toutes les pages.
- **Accueil** : une bande « Avancée de la semaine » en 7 segments (lues, en cours, à venir) avec le temps restant ; sur l'échelle des Alyot, une coche devant chaque Alya lue et un point devant celle du jour.
- **Année** : un anneau de progression (Parachiyot terminées sur 54), la série, les Parachiyot à compléter, et un repère « Semaine n sur 54 » sur la barre jusqu'à Sim'hat Torah. Les tuiles terminées gardent leur couleur claire avec une coche ; celles en cours ou à compléter montrent une petite barre n/7 ; chaque livre affiche son compte (6/12).
- **Bienvenue** : une phrase d'accroche et trois points forts avec icônes ; l'étape du lieu donne l'heure d'allumage et le choix du rite en 4 cartes ; l'étape du rythme montre un aperçu des jours de lecture.
- **Réglages** : les réglages sont rangés en quatre groupes (Affichage, Lieu et rappel, Lecture, À propos), avec une barre de raccourcis qui reste en haut.
- **Lecteur** : un trait et un espace séparent deux versets, pour voir où commence le suivant.
- **Imprimer** : la feuille annonce la Haftara qu'elle contient.
- Vérifié en clair, en sombre et en hébreu (sens de droite à gauche), à 390×844.
