# 13. Lectures, Haftara et Halakhot — ce qui est repris dans ce dépôt

*État au 26 novembre 2026.* Le travail décrit dans le [cahier de reprise](12-cahier-de-reprise.md) est maintenant dans ce dépôt et branché dans l'application de test.

## Ce qui a changé dans l'application

- **Fusion avec main** (05/12/2026). Main avait avancé de son côté (rappels, rythmes et ordres de lecture, durées calculées sur le nombre de mots, cinq langues, écran Sources, polices embarquées, chaînes WhatsApp). Les deux sont réunis : les écrans de main, avec la Haftara, son contexte, les Meguilot, le rite et les Halakhot ; le texte embarqué à la place du téléchargement de Sefaria (`tools/fetch_sefaria.js` est retiré ; la chaîne WhatsApp et les captures de la fiche Google Play lisent les données embarquées). Vézot haBérakha suit main : elle est la lecture de la période jusqu'à Sim'hat Torah, avec un rappel le jour de Hochaana Rabba (décision du propriétaire). Les noms des Parachiyot viennent des listes de main, dans chaque langue. Nos documents 09 à 11 sont devenus 12 à 14. Les nouveaux textes sont en français, anglais, espagnol et hébreu ; en tounsi, seul le rite est traduit, le reste retombe sur le français (`docs/traductions-a-relire.csv`).

- **Texte hors connexion.** Toute la Torah, le Targoum Onkelos, les Haftarot et les cinq Meguilot sont dans l'application (4,5 Mo). L'app ne télécharge plus la Paracha sur Sefaria, ni à la compilation ni à l'ouverture.
- **Toutes les semaines.** La Paracha est calculée pour n'importe quelle date, en Israël ou en diaspora, au lieu des 5 semaines téléchargées.
- **Jamais de lecture de Yom Tov.** Un Chabbat de fête ou de 'Hol haMoed n'a pas de Paracha : l'accueil montre la suivante, avec sa date.
- **Haftara selon le rite.** Nouvelle ligne sur l'accueil ; elle se lit dans le lecteur, une fois, sans Targoum, et ne compte pas dans les 7 Alyot. Un Chabbat spécial (Chekalim, Zakhor, Roch 'Hodech, 'Hanouka…) affiche son nom, son Maftir et sa Haftara. La feuille imprimée la contient aussi.
- **Réglage « Rite »** (Réglages) : Edot haMizra'h (par défaut), Sfard, Ashkenaz, et depuis le 02/12/2026 'Habad. Le rite 'Habad lit comme Ashkenaz, sauf trois Haftarot que les données d'hebcal donnent en propre à 'Habad : Tsav (Yirmeyahou 7:21-28 puis 9:22-23), Behar (32:6-22) et ha'Hodech (Ye'hezkel 45:18–46:16). Il voit les Halakhot d'Ashkenaz et Sfard.
- **Réglage « Hébreu affiché ×2 / ×1 »** (panneau « Aa » du lecteur) : en ×1, chaque verset n'est affiché qu'une fois, avec le rappel « à lire 2 fois ».
- **Noms hébreux** des livres et des Parachiot, écrits selon la langue : Berèchit / Bereshit / בראשית, Ovadia / Ovadia / עובדיה. L'espagnol suit l'anglais ; le tunisien et le marocain suivent le français.
- **Écran « Halakhot »** : les 83 Halakhot en 8 chapitres, filtrées par rite. Depuis le 01/12/2026 : une carte par Halakha (numéro, rite, titre, aperçu avec « Lire la suite », références en pastilles), des pastilles de chapitre qui restent en haut de l'écran, une introduction courte avec « Sources et licences » repliées, et les sources en hébreu en un bloc par citation.
- **Encadré « Contexte de la Haftara »** : phrases numérotées ; sous chacune, une pastille « N sources » déplie ses citations. Tout est replié par défaut.
- **Sources et licences** en bas des Réglages.
- **Vézot haBérakha à Hochaana Rabba** (01/12/2026) : elle n'est la Paracha d'aucun Chabbat. Du coucher du soleil du 20 Tichri à celui du 21, une carte de l'accueil la propose, et le lecteur l'ouvre avec ses 7 Alyot, le Targoum et la Haftara de Yehochoua. Sa progression ne compte pas dans la Paracha de la semaine.
- **Mots hébreux avec majuscule** (02/12/2026, décision du propriétaire) : Haftara, Paracha, Alyot, Halakhot, Targoum, Cohen, Mitsva… partout dans l'application, en français, en anglais et en espagnol ; un préfixe garde sa minuscule (« Edot haMizra'h », « 'Hol haMoèd »). La liste est `tools/mots_hebreux.json` ; le contrôle des contextes et les tests refusent une minuscule.
- **Les cinq Meguilot** (02/12/2026) : à sa date, une carte de l'accueil propose la Meguila ; le lecteur l'affiche entière, en hébreu avec ses Te'amim, une fois. Détail [plus bas](#les-cinq-meguilot-02122026).
- **Haftarot, décisions du propriétaire** (01/12/2026) : chez les Edot haMizra'h, les versets de « השמים כסאי » et de « מחר חדש » s'ajoutent aussi à 'Hanouka Roch 'Hodech, « השמים כסאי » à Chekalim Roch 'Hodech Adar, « מחר חדש » à ha'Hodech la veille de Roch 'Hodech ; à Roch 'Hodech Av un Chabbat, Ashkenaz et Sfard lisent « השמים כסאי ». Le jumeau Kotlin de My Hitbodedut ne suit plus ces quatre cas : les vecteurs de parité ont changé.

Corrigé au passage dans le lecteur : une Alya était comptée comme lue dès le démarrage du défilement automatique, et jamais quand on lisait à la main. Elle est maintenant comptée quand on arrive au bout, dans les deux cas.

## Écarts avec l'écran décrit dans le cahier

| Cahier de reprise | Dans cette application | Raison |
|---|---|---|
| Montées « Cohen, Lévi… » repliées | Les 7 Alyot Rishon … Shvi'i, une par jour | C'est le modèle validé ici ([03](03-lecteur-v1.md)) |
| Avec trois Sifrei Torah, la 7e montée est la lecture de Roch 'Hodech | Les 7 Alyot restent celles de la Paracha ; la montée spéciale et le Maftir s'affichent avec la Haftara | Chnayim Mikra porte sur la Paracha entière |
| Bouton « ×2 / ×1 » sur l'écran | Dans le panneau « Aa » du lecteur : « Hébreu affiché ×2 / ×1 » | Même réglage, à la place des autres réglages d'affichage |
| Carte « Israël ou diaspora ? » | Pas reprise | L'accueil de bienvenue pose déjà la question |

## Où se trouve chaque chose

| Sujet | Fichiers |
|---|---|
| Moteur des lectures | `web/lecture.js` (le jumeau Kotlin reste dans l'archive de My Hitbodedut) |
| Sources de vérité | `data/lecture_torah.json`, `data/lecture_torah_texte.json`, `data/lecture_torah_targoum.json`, `data/livre_chnayim_mikra.json` |
| Construction des données | `tools/lecture_torah_construction.py`, `tools/lecture_torah_targoum.py` (options `--test`) ; `tools/construit_donnees.js` écrit `web/data/` |
| Halakhot | `tools/chnayim_mikra/construction.py` (`--verifie`), `tools/chnayim_mikra/sources.json`, écran dans `web/ecrans.js` |
| Contexte des Haftarot | `data/contexte_haftarot.json`, `tools/contexte_haftarot.mjs` |
| Tests | `test/` : `npm install` puis `npm test` (50 tests) |
| Vecteurs de parité | `test/vecteurs_lecture_torah.json`, régénérés par `tools/vecteurs_lecture.mjs` |
| Licences | `web/licences/BSD-2-hebcal-leyning.txt`, `web/vendor/LICENCES.txt` |

## Contrôles faits ici

- Les deux outils Python ont été relancés depuis leurs sources : les trois fichiers de données sortent **identiques** à ceux de l'archive.
- Le moteur donne la même réponse qu'hebcal chaque jour de septembre 2025 à décembre 2031, sauf les écarts voulus, comptés par catégorie. Les vecteurs de parité de l'archive passent sans changement.
- `construction.py --verifie` a relu les 338 références des 83 Halakhot à leur source : toutes les citations y sont. La fidélité du français et de l'anglais a été relue à part (voir plus bas).
- Les écrans ont été ouverts dans Chromium depuis un fichier, comme dans l'APK : accueil, lecteur, Haftara, Halakhot, réglages, impression. L'écran des 83 Halakhot a été rouvert en français, en anglais et en hébreu, pour les trois rites, sans erreur.
- Non fait : compiler l'APK. La compilation se fait sur GitHub, à la fusion dans `main`.

## Halakhot : de 31 à 83 (26/11/2026)

Demande du propriétaire : enrichir le recueil (« il y en a beaucoup plus que 31 »), vérifier toutes les sources, exploiter la Michna Beroura, Hidabroot et « Halakha Beroura ». Le Siman 285 a été repris paragraphe par paragraphe dans chaque ouvrage ; les réponses d'aujourd'hui ont été cherchées question par question.

Le recueil a maintenant **83 Halakhot** en 8 chapitres : 44 pour tous les rites, 20 séfarades, 19 ashkénazes. Le chapitre « Cas particuliers » est nouveau (Parachiot jumelées, Yom Tov un Chabbat ou un vendredi, 'Hok leIsraël, endeuillé, 9 Av, voyageur…).

### Ce que le recueil exploite

| Ouvrage | Ce qui est repris |
|---|---|
| Choul'han Aroukh et Rema, O.H. 285 | les 7 se'ifim ; Rema 139:1 (le lecteur), Choul'han Aroukh 146:2 (pendant la lecture de la Torah), Rema 553:2 (veille du 9 Av) |
| Michna Beroura 285 | les 20 paragraphes ; Béour Halakha 285 et 494 ; Michna Beroura 553:10 et 669:4 |
| Kitsour Yalkout Yossef 285 | les 19 paragraphes |
| Kaf ha'Haïm 285 | 35 paragraphes sur 39 (les paragraphes 2, 21, 30 et 34 n'ajoutent rien) ; 25:27, 128:158, 496:62, 553:19 |
| Choul'han Aroukh haRav 285 | paragraphes 2 à 10 |
| Aroukh haChoul'han | 285:1-5, 7, 9-13 ; 139:2 |
| Autres classiques | Maguen Avraham, Taz, Baèr Hétev, Cha'arei Techouva, Eliya Rabba, 'Hayé Adam, Kitsour Choul'han Aroukh, Ben Ich 'Haï, le 'Hida (Moré beEtsba, Tsiporen Chamir), Séfer 'Hassidim, Rambam ; pour l'endeuillé, Yoré Déa 400 avec le Taz, le Chakh et Rabbi Akiva Eiger |
| Hidabroot, « שאל את הרב » | 34 réponses, attribuées au site |
| Kav haHalakha haSefaradi | 7 réponses |
| Beit Hora'a « Halakha Lema'assé » du Rav Ofir Malka | 4 réponses |
| Rav Binyamin 'Hota | 2 réponses écrites |
| Halacha Yomit | 3 articles (n° 1659, 1660, 2740) et les questions-réponses publiées sous deux d'entre eux |
| Rav David Yossef | 3 cours hebdomadaires (n° 323, 351, 369) |

Les réponses d'aujourd'hui sont protégées : elles sont résumées et référencées, jamais recopiées. Une citation tient en 16 mots au plus ; la table de vérification ne garde que des repères de 25 mots au plus.

### Michna Beroura

Tout le Siman 285 est exploité : les 20 paragraphes, le Béour Halakha du Siman, celui du Siman 494 pour les Dix Paroles, 553:10 pour la veille du 9 Av et 669:4 pour Vézot haBérakha. La Michna Beroura des Simanim 139 (le lecteur) et 146 (lire pendant la lecture de la Torah) n'est pas citée : Sefaria ne la donne que dans une saisie dont la licence est inconnue. Ces sujets sont traités d'après le Choul'han Aroukh, le Rema, la Michna Beroura 285:14-15, le Béour Halakha, le Kaf ha'Haïm et le Kitsour Yalkout Yossef.

### Hidabroot

Les 10 réponses déjà citées ont été relues à leur page, puis 24 réponses ont été ajoutées. Trois pages sans Rav nommé ont été écartées : une de Hidabroot, deux de Kav haHalakha haSefaradi.

### « Halakha Beroura » du Rav David Yossef

Le Siman 285 est paru, au volume 17 (Simanim 275 à 286, Makhon Ye'havé Daat ; trois libraires concordent). Son texte ne se lit pas librement en ligne : il est dans Otzar HaHochma, sur abonnement. **Rien n'est cité du livre.**

À la place, le recueil reprend trois cours hebdomadaires du Rav David Yossef, lus dans leur traduction anglaise publiée par Halacha Yomit. Dans le cours n° 323, il dit lui-même ce qu'il a écrit dans le livre sur la fin du temps de lecture (Halakha 20). Le propriétaire n'a pas le volume 17 : le recueil reste ainsi. Si le volume devient disponible, les Halakhot du Siman 285 pourront être ajoutées et contrôlées contre l'imprimé.

### Halacha Yomit

Ce site (« d'après les décisions du Rav Ovadia Yossef ») n'avait pas été nommé par le propriétaire. Il est repris parce qu'il publie des articles complets sur Chnayim Mikra et les cours du Rav David Yossef. Les questions-réponses publiées sous les articles sont des rédacteurs du site : le recueil les attribue à « Halacha Yomit », jamais au Rav Ovadia Yossef. **Le propriétaire a décidé de le garder** : 12 Halakhot le citent ; une seule (22) ne repose que sur lui.

### Ye'havé Da'at 7:54 du Rav Ovadia Yossef (09/12/2026)

Le propriétaire a photographié dans le livre imprimé le Siman 54 du tome 7 (« אופן קריאת שנים מקרא ואחד תרגום », p. 96-97). Le texte a été lu sur les photos agrandies ; les huit courtes citations reprises (16 mots au plus chacune) ont été relues mot à mot sur l'image. Œuvre protégée : le reste est résumé avec sa référence. `--verifie` ne peut pas relire un livre imprimé : ces références sont comptées « non relues (livre imprimé, lu sur photos) ».

Ce qui est repris, dans quatre Halakhot :

- **23 (ordre de la lecture, pour tous)** : le 'Hazon Ich lisait la Paracha une fois, puis tout le Targoum, puis la Paracha de nouveau ; le Rav Ovadia Yossef écrit qu'il vaut mieux lire d'abord deux fois le texte, puis le Targoum.
- **25 (ordre de la lecture, séfarades)** : a priori, verset par verset avec son Targoum (Séfer haEchkol, Le'hem 'Hamoudot, le Ari et les kabbalistes) ; qui a du mal peut lire toute la Paracha deux fois d'un trait, puis tout le Targoum (Maharchal, Mahari Brouna, Chla, Levouch).
- **39 (Targoum, séfarades)** : le Targoum d'Onkelos, « donné au Sinaï » (Smag au nom de Rav Natronaï Gaon et de Rav Amram Gaon), et l'insistance du Ari ; c'est pourquoi même qui ne comprend pas l'araméen le lit.
- **53 (lecture à la synagogue, séfarades)** : l'écoute de l'officiant ne compte pas (Beit Yossef), contre le Beit Ya'akov ; mais lire soi-même à voix basse, mot à mot, avec l'officiant compte (Pericha, Di Hachev Bonan) ; qui manque de temps lit ainsi la Paracha avec l'officiant, la lit une fois lui-même, puis tout le Targoum. Le Kitsour Yalkout Yossef 285:10, déjà cité, donne la même conduite.

## Vérification des sources

Trois contrôles. Aucun n'est celui d'un Rav.

### 1. Le script relit chaque citation à sa source

`construction.py --verifie --yalkut <fichier>` retélécharge chaque source – Sefaria dans l'édition indiquée, la page de chaque réponse, le PDF de chaque cours – et y cherche chaque citation et chaque repère, mot pour mot. Le Kitsour Yalkout Yossef est relu dans la copie de My Hitbodedut.

Dernier passage, après toutes les corrections : **338 références relues, toutes les citations sont dans leurs sources.**

### 2. Première relecture indépendante : les 31 Halakhot d'origine

Quatre relecteurs automatiques indépendants ont relu les 31 Halakhot contre leurs sources, chacun sur un quart du recueil, sans connaître le travail du rédacteur. Chacun a lu en entier chaque source citée.

| Résultat | Nombre |
|---|---|
| Halakhot jugées conformes | 16 |
| Halakhot corrigées | 15 |
| Citations hébraïques fausses ou mal référencées | 0 |
| Contresens | 0 |

Ce qui a été corrigé (numéros d'aujourd'hui) :

- **Une erreur de référence** (Halakha 2) : 'Hazon Ovadia, page 328 et non 228.
- **Deux attributions** : le Rav Azoulay parle de la Torah écrite la nuit, non du Targoum (Halakha 14) ; le Kaf ha'Haïm cite le Kitsour Chla, non le Chla (Halakha 55).
- **Des conditions oubliées** : « a posteriori » (11), « a priori » (23), « le mieux est » (13), « il semble » (2), « il convient » (53, 55).
- **Qui dit quoi** : le dernier verset (23), Rachi et le Targoum (38, 39), 'Houmach sans Targoum (40), les Te'amim du Targoum (47), la bénédiction dans le Séfer Torah (48), la lecture pendant l'office (54), Yom Tov (67).
- **Des citations hébraïques coupées** qui perdaient une condition ou un avis : Halakhot 10, 47, 52, 53, 54, 68.

### 3. Seconde relecture indépendante : les 52 Halakhot ajoutées

Cinq relecteurs automatiques indépendants, sur des copies figées du recueil. Les lots A à C couvrent les 34 Halakhot ajoutées d'après les sources classiques. Les lots D et E couvrent les 18 Halakhot ajoutées d'après les réponses d'aujourd'hui, et 11 Halakhot complétées par ces réponses (5 des 31 d'origine, 6 des lots A à C). Chaque relecteur a relu chaque source en entier, avec les paragraphes voisins.

| Lot | Sources | Halakhot | Conformes | Corrigées |
|---|---|---|---|---|
| A | classiques | 11 | 2 | 9 |
| B | classiques | 12 | 7 | 5 |
| C | classiques | 11 | 6 | 5 |
| D | réponses d'aujourd'hui | 14 | 6 | 8 |
| E | réponses d'aujourd'hui | 15 | 10 | 5 |
| Total | | 63 | 31 | 32 |

Ces 63 relectures portent sur 57 Halakhot : six ont été relues deux fois, pour leurs sources classiques puis pour les réponses d'aujourd'hui. 30 Halakhot différentes ont été corrigées.

- **Citations** : aucune n'est fausse ni mal référencée. Toutes se retrouvent mot pour mot à l'adresse et dans l'édition indiquées.
- **Limites de 16 et 25 mots** pour les réponses protégées : aucun dépassement.
- **Une erreur d'attribution** (Halakha 61) : une glose du Rema (O.H. 139:1) était donnée comme du Choul'han Aroukh. Corrigée.
- **Les autres corrections sont des nuances** : un avis rapporté par le Kaf ha'Haïm et donné comme le sien (Maté Yehouda, Beit David, Maharam Mintz, Roua'h 'Haïm) ; une réserve tombée dans la coupe d'une citation (Aroukh haChoul'han 285:5, 285:7, 285:9-10, 139:2) ; une condition omise (« a priori », « il semble », « même selon le Ari », « pour les habitants d'Erets Israël ») ; le cas précis d'une question (lecture de nuit « même selon la Kabbale », vendredi matin).
- **Une abréviation mal lue** (Halakha 61) : « וש"ך » de l'Eliya Rabba 139:1 est le Chiyouré Knesset haGuedola, non le Chakh. Un avis laissé anonyme est maintenant nommé : « בה"י », le Beit Hillel (Halakha 76).
- **Une exception oubliée** (Halakha 59) : les Parachiot Zakhor et Para, qu'il faut écouter de la bouche du lecteur (Choul'han Aroukh 146:2).

Les corrections demandées ont été appliquées, chacune relue à la source avant d'être portée dans le recueil. Trois choses ne l'ont pas été : l'ajout de la Michna Beroura 139:3, que Sefaria ne donne que dans une saisie sans licence connue ; les renvois d'une Halakha à une autre par son numéro, parce que les numéros bougent ; quelques suggestions de style données comme facultatives.

Les rapports des relecteurs ne sont pas dans le dépôt. Les textes corrigés n'ont pas été relus une nouvelle fois par un relecteur : le script a relu leurs citations.

### Décisions du propriétaire (26/11 et 01/12/2026)

Les points ouverts lui ont été posés un par un.

| Point | Décision |
|---|---|
| Halacha Yomit, qu'il n'avait pas nommé | Le garder |
| « Halakha Beroura », volume 17 | Il ne l'a pas : le recueil garde les cours du Rav David Yossef à la place |
| Rite d'une Halakha tirée seulement de sources séfarades | Le rite suit le contenu, non le rite des sources. Les Halakhot 5, 78 et 79 passent de « séfarade » à « pour tous » ; le 01/12/2026, les Halakhot 20, 62, 63, 75 et 82 aussi. La 22 (réponses de Halacha Yomit) reste « séfarade » |
| Formule « Léchem Yi'houd » du Kaf ha'Haïm (Halakha 4) | La garder pour tous, repliée : elle s'ouvre par un bouton sous la Halakha |
| Titre des auteurs de Hidabroot, signés sans titre sur les pages | Écrire « Hidabroot », sans nommer l'auteur. Son nom reste dans la table de vérification |
| Cinq Halakhot sans citation en hébreu (20, 22, 45, 62, 63) | Les garder ainsi |
| Abréviations du Kaf ha'Haïm développées sans avoir pu ouvrir l'ouvrage | Garder les noms développés |
| Trois coquilles probables de l'édition numérique du Kaf ha'Haïm | Les laisser telles quelles |
| « מס' האיטלייא » (Kaf ha'Haïm 285:37, Halakha 71) | Se lit « בתפוצות איטלייא » : la Haftara en usage dans les communautés d'Italie |
| « סברא הראשונה » (Choul'han Aroukh haRav 285:8, Halakha 52) | C'est bien le premier avis : l'écoute de l'officiant compte pour une lecture |
| « קשל"ה » et « והכי נקטינן » (Kaf ha'Haïm 285:31, Halakha 55) | Kitsour Chla ; « c'est ainsi que nous tenons » est du Yafé laLev |
| Le nom du Rama (Halakha 82) | « Rama miPano », non « Rama de Fano » |

Après ces décisions, le script a relu de nouveau les 338 références : toutes les citations sont dans leurs sources.

### Ce qui reste à montrer à un Rav

1. **Abréviations développées par le rédacteur** : « עו"ת » lu « 'Olat Tamid » (Halakhot 42 et 58 ; pour les lois du Chabbat le même auteur a écrit « 'Olat Chabbat », et l'ouvrage n'a pas été lu) ; « ב"ד סי' קי"א » lu « Beit David, Siman 111 », et « מ"ב » lu « Massat Binyamin » (31) ; « בה"י » lu « Beit Hillel » (76) ; « וש"ך » de l'Eliya Rabba 139:1 lu « Chiyouré Knesset haGuedola » (61) ; « זכ"ל » lu « Zekhor leAvraham » (77).
2. **Coquilles probables de l'édition numérique du Kaf ha'Haïm**, affichées telles quelles : « כ"י כתבו » (285:14, sans doute « כי »), « פסוק אחר » (285:15, peut-être « אחד »), « תחינות » (285:39, sans doute « חתונות » ; Halakha 72).
3. **Avis opposés rapportés sans trancher** : lire toute la Paracha puis tout le Targoum (29) ; s'acquitter en écoutant un autre (56) ; quelle Haftara lire quand la synagogue en lit une particulière (65 et 66) ; Yom Tov un vendredi (82). Le recueil dit qui tient quoi et ne décide pas.
4. **Halakhot 2, 26 et 40, « pour tous »** : la 2 (les femmes sont dispensées) repose sur des sources séfarades et sur un renvoi de Hidabroot au Michné Halakhot 6:60, non lu ; les 26 et 40 rapportent des avis nommés de chaque rite plutôt qu'un accord.
5. **Ouvrages cités de seconde main**, non lus : Ma'assé Rav, Maté Yehouda, Kol Bo, Séder haYom, Korban Chabbat, Birké Yossef, Ma'hazik Berakha, Yafé laLev, Knesset haGuedola et ses Chiyourim, Beit David, Massat Binyamin, Maharam Mintz, Roua'h 'Haïm, Binyan Olam, Michné Halakhot, 'Hazon Ovadia, Yabia Omer, Rav Pe'alim, Chivat Tsion.
6. **Le Kitsour Yalkout Yossef** n'a été contrôlé que contre la copie Torat Emet, pas contre l'imprimé.
7. **Les cours du Rav David Yossef** sont lus dans leur traduction anglaise, non dans l'hébreu d'origine.

Ces sept points ont été vérifiés dans les livres le 06/12/2026 : résultats au [document 14](14-points-a-trancher.md) (points 16 à 22). « עו"ת » s'écrit désormais « 'Olat Chabbat » (Eliya Rabba 285:2), le Chtei Yadot (31) et le Pit'hé Techouva (76) sont ajoutés, et la Halakha 8 précise que le Kol Bo écrit son avis au nom de Rabbi Peretz.

## Rav Binyamin 'Hota

Deux réponses de sa rubrique « הלכה ב-60 שניות » (Kikar haChabbat) ont un texte écrit sur la page. Elles sont résumées et référencées :

- **Halakha 10** : lire Chnayim Mikra accomplit la préparation du Chabbat « par la parole » (13/06/2025).
- **Halakha 11** : le dernier délai de l'année est la lecture de la Torah à la synagogue, à Sim'hat Torah (12/10/2025).

Ses autres réponses sur le sujet sont en vidéo ou en enregistrement seulement (Kikar haChabbat 2022-2023 et 13/02/2026, kollel 'Hazon Ovadia, Kol haLachon). Rien n'en est tiré : un sous-titrage automatique n'est pas un texte fiable à attribuer à un Rav. Ses livres « כי בו שבת » ne sont pas en ligne.

## Licences des textes cités

**Kitsour Yalkout Yossef.** Le propriétaire a indiqué le 26/11/2026 que cette licence a déjà été vérifiée dans le projet My Hitbodedut : ce n'est plus une question ouverte. Rappel de ce qu'elle demande (page de licence de Torat Emet, `toratemetfreeware.com/contents/copyrights2.html`) : les livres de la base, hors Wikisource, sont sous **CC BY-NC-SA 2.5** et se diffusent sans autorisation à demander, à trois conditions.

| Condition | Dans ce projet |
|---|---|
| Mention des droits et des conditions de la licence, bien visibles | Fait : introduction du recueil, Réglages › Sources et licences, `web/licences/CC-BY-NC-SA-2.5.txt` |
| Usage non commercial | Tenu : application gratuite, sans publicité. Une licence payante pour synagogues ou écoles ([06](06-autres-aspects.md), § 8) ne serait pas compatible avec ces citations |
| Partage à l'identique des œuvres dérivées | Le recueil des Halakhot cite le Yalkout Yossef mot pour mot, avec la mention des droits en tête : il est concerné par cette condition |

**Autres textes.**

- Choul'han Aroukh haRav : saisie Kehot, CC BY-NC ; même condition d'usage non commercial.
- Aroukh haChoul'han : texte du domaine public ; Sefaria ne le donne que dans la saisie de Wikisource, sous CC BY-SA. Courtes citations, créditées en tête du recueil.
- Les autres classiques cités sont lus dans des éditions du domaine public.
- Réponses d'aujourd'hui : tous droits réservés ; résumées et référencées, jamais recopiées.

## Contexte des Haftarot

**Traduction hébraïque, en cours (09/12/2026)** : 7 contextes sur 64 (Berèchit, Noa'h, Lekh Lekha, Vayéra, 'Hayé Sarah, Toledot, Vayétsé), traduits du français par Claude, références des notes en hébreu, citations inchangées ; pas encore relus par un relecteur indépendant. L'application en hébreu montre l'hébreu quand tout le contexte est traduit, sinon l'anglais ; `node tools/contexte_haftarot.mjs` contrôle que l'hébreu appelle les mêmes notes. Restent 57 contextes, puis l'espagnol.

- **Socle** : `data/contexte_haftarot.json`, le contrôle `tools/contexte_haftarot.mjs` (`--sources` relit chaque citation sur Sefaria ; `--fichier` contrôle un lot en cours de rédaction), l'encadré « Contexte de la Haftara » replié sous la Haftara de l'accueil.
- **État au 02/12/2026 : complet.** 64 contextes, 384 phrases, 1 116 sources. Les 110 Haftarot que l'application peut afficher (origine et premier passage, tous rites confondus) ont chacune le leur.
- **Méthode** (décision du propriétaire, 26/11/2026) : les 7 premiers contextes ont été écrits ici ; les 57 autres par plusieurs agents, en 10 lots de 5 à 7 contextes. Un rédacteur écrit le lot d'après les sources classiques lues sur Sefaria ; un relecteur indépendant relit chaque source en entier, corrige le lot et rend un rapport. Chaque lot est ensuite fusionné, les noms et les rites sont mis sous une seule graphie, et toutes les citations sont relues sur Sefaria par l'outil.
- **Sources en notes** (02/12/2026, décision du propriétaire, point 56). Après un essai sur trois contextes ([résultat](essai-notes/README.md)), les 64 contextes ont été récrits : les sources sortent du fil de la phrase et deviennent des notes, appelées par une lettre (a, b, c) à l'endroit qu'elles appuient ; la pastille « N notes » les déplie. Rien d'autre n'est coupé. Les 61 contextes restants ont été récrits par cinq agents, chacun suivi d'un relecteur indépendant : 366 phrases relues, 20 corrigées. Restent nommés dans la phrase, sur décision du propriétaire : les Sages du Talmud et du Midrach (Rabbi Yehouda, Rav et Chemouel…), les autorités qui fixent l'usage d'une communauté (le Gaon de Vilna, le Choul'han Aroukh pour les Séfarades, le Tour et le Levouch pour les Ashkénazes) et le Targoum ; les deux explications d'une divergence restent dans la phrase ; un enseignement qui n'est pas le sens simple du verset garde « selon 'Hazal », « selon le Midrach » ou « selon la tradition ». Les commentateurs (Rachi, Radak, Malbim…) ne sont plus que dans les notes. Les phrases passent de 22 093 à 21 033 mots en français (médiane : 55 → 53 mots). Le contrôle vérifie que chaque source est appelée, dans le même ordre en français et en anglais.
- **Relecture indépendante.** Aucun Rav n'a relu ces textes.

| Contextes | Phrases | Conformes | Corrigées | Retirées |
|---|---|---|---|---|
| Les 7 premiers | 42 | 29 | 13 | 0 |
| Lots 1 à 4 (25 contextes) | 150 | 125 | 25 | 0 |
| Lots 5 à 10 (32 contextes) | 192 | 131 | 61 | 0 |

  Dans les lots 5 à 10, 35 des 61 corrections ne portent que sur la graphie d'un nom en anglais (« Yirmiyahu », « Micha », « Elisha ») ; 26 portent sur le fond, une source ou la forme.
- **Décisions du propriétaire** (01/12/2026, [document 14](14-points-a-trancher.md)) : seize corrections portées dans les contextes, dont la règle « donner les deux explications quand les commentateurs divergent » (huit contextes).
- **Dernier contrôle** : `node tools/contexte_haftarot.mjs --strict --sources` : 1 116 citations relues sur Sefaria, toutes trouvées ; aucune Haftara affichée sans contexte. L'encadré a été ouvert dans Chromium à treize dates, pour les trois rites, en français, en anglais et en hébreu.
- **Éditions** : 767 citations viennent d'éditions du domaine public et 158 d'éditions CC0. 104 viennent d'éditions sous CC BY-NC (Talmud William Davidson, Rambam, Kitsour et Midrach Rabba de Torat Emet, Mekhilta Beeri) : usage non commercial, comme pour les Halakhot. Pour 65 citations (Radak, et un passage du Malbim), Sefaria ne déclare pas de licence : elles restent courtes.
- **Ce qui reste ouvert** : les questions des relecteurs et les usages à confirmer sont dans le [document 14](14-points-a-trancher.md). Même en notes, les phrases des 57 contextes rédigés par les agents restent plus longues que celles des 7 premiers (en médiane, un peu plus de 50 mots contre 36).

## Les cinq Meguilot (02/12/2026)

Décisions du propriétaire ([document 14](14-points-a-trancher.md), lignes 14c à 14f) : pas d'écran à part, une carte sur l'accueil à la date ; le calendrier d'hebcal pour tous les rites ; l'hébreu seul avec les Te'amim, une fois, comme la Haftara ; Chir haChirim, Ruth et Kohélet dès la veille.

| Meguila | Jour de lecture | La carte s'affiche |
|---|---|---|
| Esther (167 versets) | Pourim, le 14 Adar. Jérusalem : le 15, et le vendredi 14 quand le 15 est un Chabbat (Choul'han Aroukh O.H. 688:6) | Du coucher du soleil la veille au coucher du soleil du jour |
| Eikha (154 versets) | Le 9 Av, ou le 10 quand le jeûne est repoussé | De même |
| Chir haChirim (117 versets) | Chabbat de 'Hol haMoed Pessa'h ; sinon le dernier jour, un Chabbat. En Israël, le premier jour quand Pessa'h commence un Chabbat | Dès la veille |
| Ruth (85 versets) | Chavouot ; en diaspora le second jour | Dès la veille |
| Kohélet (222 versets) | Chabbat de 'Hol haMoed Souccot ; sinon Chemini Atsérèt, un Chabbat. En Israël, le premier jour quand Souccot commence un Chabbat | Dès la veille |

- **Les jours** viennent du champ « megillah » des données d'hebcal ; les deux cas propres à Israël sont dans son code, repris dans l'outil (`MEGUILOT_ISRAEL`). Le test compare le moteur à hebcal chaque jour de septembre 2025 à décembre 2031, en Israël et en diaspora : aucun écart. Jérusalem est ajoutée ici : hebcal donne Esther aux deux jours, sans distinguer la ville.
- **Dès la veille, précisé.** Quand la veille est elle-même un Chabbat ou un Yom Tov, la carte s'affiche dès le dernier jour de semaine d'avant. Exemple : Ruth lue le samedi 23/05/2026 en diaspora (second jour de Chavouot) est proposée dès le jeudi 21. Ce n'est pas une décision du propriétaire : c'est ce que j'ai retenu pour que « la veille » serve à quelque chose ces années-là.
- **Le texte** : la même édition que la Torah et les Haftarot (« Tanach with Ta'amei Hamikra », domaine public), traitée de même (le qere est retenu). Confronté lettre à lettre à la seconde édition : trois graphies diffèrent et se lisent de même (Ruth 2:6, Ruth 4:5, Esther 2:6) ; le texte reste celui de la première édition.
- **Le verset redit.** À la fin d'Eikha et de Kohélet, l'avant-dernier verset est redit après le dernier (Rachi sur Eikha 5:22 : « מפני שמסיים בדברי תוכחה הוצרך לכפול מקרא שלפניו פעם אחרת, וכן ישעיה ותרי עשר וקהלת »). L'édition le note elle-même ; l'application l'affiche, comme elle redit Yechayahou 66:23 dans la Haftara de Chabbat Roch 'Hodech. Ajouté sans question au propriétaire.
- **La phrase de la carte.** Esther : « Elle se lit le soir et le matin de Pourim, dans un rouleau : ce texte sert à la préparer ou à la suivre » (Choul'han Aroukh O.H. 687:1 pour le soir et le jour). Chir haChirim, Ruth, Kohélet : « Coutume rapportée par le Rema (O.H. 490:9) ; l'usage varie selon les communautés ». Ces phrases sont de moi, à relire par le propriétaire.
- **Lue** : la Meguila lue est notée à part (`sm.meg`), ni dans les 7 Alyot ni dans le carnet.
- **Limites** : pas de Targoum ni de traduction ; pas de bénédictions ; la feuille imprimée ne contient pas la Meguila ; le jumeau Kotlin de My Hitbodedut ne connaît pas les Meguilot (les vecteurs de parité n'ont pas changé).
- **Contrôle dans Chromium** : la carte à dix dates (Paris, Tel Aviv, Jérusalem), le lecteur pour Esther et Eikha, le retour à l'accueil avec « lue ».

## Prochaines étapes (cahier, section 8)

Voir la liste à jour dans le [README](../README.md#prochaines-étapes).
