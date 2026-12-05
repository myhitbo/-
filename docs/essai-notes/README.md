# Essai : les sources en notes (point 56)

*2 décembre 2026.* Le point 56 du [document 14](../14-points-a-trancher.md) : les phrases des contextes de Haftarot sont longues. Décision du propriétaire : « Essaie en retirant les sources et en les mettant en annotation foot note ». Voici l'essai, sur trois contextes. **Rien n'a changé dans l'application** : elle lit toujours les 64 contextes d'origine ; les trois contextes récrits sont dans [`contextes.json`](contextes.json), à côté.

## Ce qui a été fait

- Trois contextes récrits, en français et en anglais : **Vayéchev** (Amos 2:6–3:8), **Vayéra** (Melakhim II 4) et **Massé** (Yirmeyahou 2:4-28), le plus long des 64.
- Dans la phrase, plus aucun « explique Rachi », « rapporte le Radak », « (Tossafot ; Choul'han Aroukh) » ni numéro de verset entre parenthèses. À la place, une petite lettre (a, b, c) à l'endroit que la source appuie.
- Sous la phrase, la pastille « 3 notes » déplie les sources, chacune avec sa lettre, sa référence, son lien et sa citation en hébreu. Les sources sont les mêmes qu'avant, aucune n'a été retirée ; elles sont seulement rangées dans l'ordre où la phrase les appelle.
- Quand deux sources disaient la même chose, la phrase ne le dit plus qu'une fois, avec deux notes.

## Ce que cela donne

| Contexte | Mots en français, avant | Après | Gain |
|---|---|---|---|
| Vayéchev | 355 | 335 | 6 % |
| Vayéra | 461 | 410 | 11 % |
| Massé | 570 | 493 | 14 % |
| **Les trois** | **1 386** | **1 238** | **11 %** |

La phrase médiane passe de 73 à 67 mots. Les sept premiers contextes, écrits à la main, ont une médiane de 36 mots.

**Les notes rendent les phrases plus nettes, mais elles ne les raccourcissent que d'un dixième.** Le gain est fort là où une phrase nommait plusieurs sources pour un même fait (Vayéra, phrase 2 : 88 → 57 mots ; Massé, phrases 4 et 5 : 130 → 99 et 129 → 98). Il est faible ailleurs : la longueur vient surtout du récit et des versets cités, pas des noms des sources.

## Ce que l'on perd

- Le nom du commentateur ne se lit plus d'un coup d'œil : il faut ouvrir les notes. Plusieurs décisions du 01/12/2026 demandaient de nommer Rachi ou de donner les deux explications : en notes, les deux explications restent dans la phrase (« selon une explication… selon une autre… »), les noms passent dans les notes.
- Massé, phrase 4 : la Guemara et Rachi rapportent dans l'ordre inverse qui sert le feu et qui sert l'eau. L'essai écrit « les uns servent le feu et les autres l'eau » ; la différence ne se voit plus que dans les deux citations en hébreu.

## Les images

Avant et après, le haut de l'encadré, les sources de la deuxième phrase dépliées :

![Vayéra, avant et après](vayera-cote-a-cote.png)

![Massé, avant et après](massei-cote-a-cote.png)

![Vayéchev, avant et après](vayechev-cote-a-cote.png)

## Ce qui est déjà dans le code

L'encadré sait afficher les notes : une phrase qui contient `{a}`, `{b}`… les montre en petites lettres et numérote ses sources. Une phrase sans marque s'affiche comme avant. Le contrôle `node tools/contexte_haftarot.mjs --fichier docs/essai-notes/contextes.json --sources` passe : forme, noms, et les 62 citations relues sur Sefaria.

## Ce qui a été décidé

Le propriétaire a choisi « Notes partout », sans rien couper d'autre (02/12/2026) : les 64 contextes sont passés en notes ([document 13](../13-lectures-haftara-halakhot.md#contexte-des-haftarot)). En relisant l'essai, deux défauts ont été corrigés : à Massé, les deux explications (Ta'anit 5b, puis Rachi) sont rétablies ; à Vayéra et Vayéchev, « selon 'Hazal », « selon le Midrach » et « d'après la Guemara » sont remis. Les Sages du Talmud gardent aussi leur nom (« Rav et Chemouel »).

Ci-dessous, l'essai tel qu'il a été présenté.
