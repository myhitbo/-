# Shnayim Mikra — שניים מקרא

Application (et bot) pour encourager à faire **Shnayim Mikra ve'Ehad Targoum** chaque semaine : lire la Paracha deux fois et une fois le Targoum Onkelos.

> « Celui qui termine ses Parachiyot avec la communauté, ses jours et ses années sont prolongés. » — d'après Berakhot 8a

## Statut

Application Android en version de test (lecteur seul), en préparation pour Google Play. Des chaînes WhatsApp (une par langue) accompagnent l'app ; les comptes, les groupes et un éventuel bot viendront dans une version suivante.

- `web/` — l'application (écrans, textes, polices) : voir [web/README.md](web/README.md)
- `android/` — l'enveloppe Android (affichage, rappels, impression)
- `chaine/` — chaînes WhatsApp (une par langue) : liste des chaînes, textes des messages, divré Torah, page où copier le message du jour de chaque chaîne
- `tools/` — construction des données (lectures, texte, Targoum, Halakhot, contexte des Haftarot), polices, icônes, images de la fiche Play, messages des chaînes
- `data/` — les sources de vérité des textes embarqués ; `tools/construit_donnees.js` en écrit `web/data/`

Depuis le 26/11/2026, l'application contient hors connexion toute la Torah, le Targoum Onkelos, les Haftarot selon le rite avec leur contexte, un recueil de 83 Halakhot et, depuis le 02/12/2026, les cinq Meguilot ([détail](docs/13-lectures-haftara-halakhot.md)).

## Lancer et tester

```sh
npm install                      # dépendances de test (hebcal)
npm test                         # 51 tests, sans réseau
node tools/construit_donnees.js  # écrit web/data/ ; puis ouvrir web/index.html
```

Dans une session Claude Code cloud, `.claude/hooks/session-start.sh` fait l'installation et écrit `web/data/` au démarrage ; il saute ce qui est déjà fait.

L'APK de test est compilé par GitHub Actions à chaque fusion dans `main` et publié dans les Releases.

## Documents

| # | Document | Statut |
|---|---|---|
| 1 | [Motivation : freins et leviers](docs/01-motivation.md) | Réflexion |
| 2 | [Cadrage produit](docs/02-cadrage.md) | Validé |
| 3 | [Lecteur — version 1](docs/03-lecteur-v1.md) | Validé |
| 4 | [Bot WhatsApp / Telegram — version 1](docs/04-bot-v1.md) | Reporté (voir 11) |
| 5 | [Directions artistiques](docs/05-directions-artistiques.md) | En choix |
| 6 | [Autres aspects de l'app](docs/06-autres-aspects.md) | Propositions |
| 7 | [Mise en place de 21st.dev UI Build](docs/07-setup-21st-dev.md) | Guide |
| 8 | [Valeur pratique](docs/08-valeur-pratique.md) | En cours |
| 9 | [Licences des textes et demande à Metsudah](docs/09-licences-textes.md) | Mis à jour le 05/12/2026 : textes du domaine public, lettre plus nécessaire |
| 10 | [Publication sur Google Play](docs/10-publication.md) | Marche à suivre |
| 11 | [Chaînes WhatsApp de l'association, une par langue](docs/11-chaine-whatsapp.md) | Décidé, prêt à lancer |
| — | [Fiche Google Play : textes, bannière, captures](docs/fiche-google-play/textes.md) | Prêt à copier |
| — | [Politique de confidentialité](docs/confidentialite.html) | Prête à mettre en ligne |
| 12 | [Cahier de reprise (venu de My Hitbodedut)](docs/12-cahier-de-reprise.md) | Référence |
| 13 | [Lectures, Haftara et Halakhot repris ici](docs/13-lectures-haftara-halakhot.md) | Dans l'app |
| 14 | [Points à trancher](docs/14-points-a-trancher.md) | Tranchés (01 et 02/12/2026) |

Les maquettes visuelles (canevas de design) sont tenues à part, hors de ce dépôt.

## Prochaines étapes

Reprises de la section 8 du [cahier de reprise](docs/12-cahier-de-reprise.md).

- [x] Dépôt et plateformes : ce dépôt, application web et APK Android. Rien sur iPhone pour l'instant.
- [x] Enrichir le recueil des Halakhot : de 31 à 83, d'après tout le Siman 285 (Michna Beroura, Kaf ha'Haïm, Kitsour Yalkout Yossef, Aroukh haChoul'han…) et 47 réponses d'aujourd'hui, 3 articles de Halacha Yomit et 3 cours du Rav David Yossef ([détail](docs/13-lectures-haftara-halakhot.md#halakhot--de-31-à-83-26112026)).
- [x] Relecture indépendante des 83 Halakhot, citation par citation : faite par neuf relecteurs automatiques ; aucune citation fausse ; 15 Halakhot corrigées à la première relecture, 30 à la seconde. Le propriétaire a tranché douze points les 26/11 et 01/12/2026 ([décisions](docs/13-lectures-haftara-halakhot.md#décisions-du-propriétaire-2611-et-01122026)) ; sept restent à montrer à un Rav ([liste](docs/13-lectures-haftara-halakhot.md#ce-qui-reste-à-montrer-à-un-rav)).
- [x] Réponses du Rav Binyamin 'Hota : deux réponses écrites ajoutées (Halakhot 10 et 11) ; les autres sont en vidéo seulement.
- [x] Licence du Kitsour Yalkout Yossef : CC BY-NC-SA 2.5, sans autorisation à demander ; le propriétaire a indiqué qu'elle avait déjà été vérifiée dans My Hitbodedut. Elle demande de rester non commercial.
- [ ] « Halakha Beroura » du Rav David Yossef : le Siman 285 est au volume 17, qui ne se lit pas en ligne et que le propriétaire n'a pas. Rien n'en est cité ; ses cours hebdomadaires sont repris à la place. À ajouter si le volume devient disponible.
- [x] Halacha Yomit, que le propriétaire n'avait pas nommé : il a décidé de le garder (12 Halakhot le citent).
- [x] Rédiger le contexte des Haftarot (cahier, section 6), puis le faire vérifier : 64 contextes, qui couvrent les 110 Haftarot affichées ; chacun relu par un relecteur automatique indépendant, 1 116 citations relues sur Sefaria. Aucun Rav ne les a relus.
- [x] Trancher les 56 points ouverts : le propriétaire les a tranchés un par un les 01 et 02/12/2026 ; chaque décision et son état sont dans la [liste](docs/14-points-a-trancher.md).
- [x] Usages séfarades laissés de côté faute de source dans le Kitsour Yalkout Yossef : le propriétaire a décidé de les suivre (01/12/2026), le moteur les applique. Aucun Rav ne les a confirmés :
  - « השמים כסאי » et « מחר חדש » au Chabbat 'Hanouka Roch 'Hodech ;
  - Chekalim à Roch 'Hodech Adar ;
  - ha'Hodech la veille d'un Roch 'Hodech dimanche.
- [x] Rite 'Habad : un quatrième rite, les lectures d'Ashkenaz sauf trois Haftarot (02/12/2026).
- [x] Les cinq Meguilot : une carte sur l'accueil à leur date, le texte entier en hébreu, lu une fois (02/12/2026, [détail](docs/13-lectures-haftara-halakhot.md#les-cinq-meguilot-02122026)).
- [x] Essayer, sur trois contextes de Haftarot, les sources en notes au lieu de les nommer dans la phrase (point 56) : [résultat](docs/essai-notes/README.md), 11 % de mots en moins.
- [x] Les sources en notes dans les 64 contextes (02/12/2026), récrits par cinq agents et relus chacun par un relecteur indépendant.
- [x] Les mots hébreux avec majuscule, partout (02/12/2026).
- [x] Vézot haBérakha en Chnayim Mikra à Hochaana Rabba (Halakhot 68, 74 et 75) : une carte de l'accueil la propose ce jour-là (01/12/2026).

Trois questions du cahier ne concernent que la lecture du jour, restée dans My Hitbodedut : Mikha 7:18-20 au 9 Av à Min'ha, l'usage nord-africain de 'Hol haMoed en diaspora, la lecture du soir de Sim'hat Torah.
