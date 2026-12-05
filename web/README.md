# Application web

`index.html` charge, dans l'ordre :
- `vendor/kosher-zmanim-0.9.0.min.js` — le calendrier juif (LGPL-3.0, fichier non modifié ; `vendor/LICENCES.txt`).
- `lecture.js` — le moteur des lectures : la Paracha de la semaine, ses montées, son Maftir et sa Haftara selon le lieu et le rite, les Meguilot.
- `donnees.js` — le chargeur des données embarquées (`SM_DATA`, `SM_DONNEES`).
- `data/lecture.js` — les lectures. Le texte (`data/texte/<Livre>.js`), le Targoum (`data/targoum/<Livre>.js`), les Halakhot (`data/halakhot.js`) et le contexte des Haftarot (`data/contexte.js`) sont chargés à la demande.
- `config.js` — réglages de l'éditeur de l'app (adresses de la page de don et des chaînes WhatsApp, une par langue).
- `i18n.js` — textes de l'interface en français, noms et dates selon la langue ; `i18n/<langue>.js` — les autres langues (une clé absente retombe sur le français).
- `sefaria.js` — seulement le Targoum Yerouchalmi des versets sans Targoum, en ligne ; et les noms des Parachiyot.
- `globals.js` — données partagées (semaine en cours, alya du jour, rythme, durées, heure d'allumage, progression, rappels, Haftara, Meguilot, impression).
- `runtime.js` — moteur des écrans, navigation et réglages (enregistrés sur le téléphone).
- `fonts/` — polices embarquées (`fonts.css`), pour fonctionner hors ligne. Liste et licences : `fonts/LICENCES.md`.
- `screens/_shared.js` — thèmes de couleurs et langues, communs aux écrans.
- `screens/<nom>.js` — un fichier par écran : le gabarit HTML (`tpl`) puis sa logique (`make`) ; `ecrans.js` — l'écran des Halakhot.

`data/` n'est pas suivi par git : il est écrit par `node tools/construit_donnees.js` à partir de `../data/` (sans réseau). Sans lui, l'application affiche « Textes absents ».

Tout est en scripts classiques, sans module : l'application s'ouvre depuis un fichier (`file://`), comme dans la WebView de l'APK.

L'APK est compilé par GitHub Actions (`.github/workflows/android.yml`), qui copie ce dossier tel quel dans l'application.
