// « Chnayim mikra : les halakhot » (tools/chnayim_mikra/construction.py) : le livre de data/, tel que
// l'application le charge (web/data/halakhot.js), et sa table de vérification, citation par citation.
// Repris de My Hitbodedut (web/test/chnayim-mikra.test.mjs, 26/11/2026), sans ce qui tient à sa bibliothèque.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const lire = (chemin) => readFileSync(new URL(`../${chemin}`, import.meta.url), 'utf8');
const livre = JSON.parse(lire('data/livre_chnayim_mikra.json'));
const halakhot = livre.sections.flatMap((s) => s.blocs.filter((b) => b.id));
const table = JSON.parse(lire('tools/chnayim_mikra/sources.json'));

/** 1 → א, 15 → טו, 31 → לא : le numéro d'une halakha en lettres, sans guillemets. */
function lettres(n) {
  const u = ' אבגדהוזחט', d = ' יכלמנסעפצ';
  if (n === 15) return 'טו';
  if (n === 16) return 'טז';
  return ((n >= 10 ? d[Math.floor(n / 10)] : '') + (n % 10 ? u[n % 10] : '')).trim();
}

test('le livre a ses trois titres et ses neuf chapitres, et l\'application le charge tel quel', () => {
  assert.deepEqual(livre.titre, { he: 'הלכות שנים מקרא ואחד תרגום', fr: 'Chnayim Mikra\u00a0: les Halakhot', en: 'Shnayim Mikra: the laws' });
  assert.equal(livre.sections.length, 9); // l'introduction et huit chapitres de halakhot
  for (const s of livre.sections) assert.ok(s.titre && s.titre_fr && s.titre_en, s.titre);
  const { fichiers } = require('../tools/construit_donnees.js');
  assert.deepEqual(fichiers()['halakhot.js'], ['halakhot', livre]);
});

test('chaque halakha a son hébreu, son français, son anglais, ses références et son rite', () => {
  assert.equal(halakhot.length, 83);
  assert.deepEqual(halakhot.map((h) => h.id), halakhot.map((_, i) => `chm-${String(i + 1).padStart(2, '0')}`));
  halakhot.forEach((h, i) => {
    for (const champ of ['t', 'fr', 'en']) assert.ok(h[champ]?.trim(), `${h.id} ${champ}`);
    assert.ok(['tous', 'sefarade', 'ashkenaze'].includes(h.rite), h.id);
    assert.ok(h.refs.length > 0, h.id);
    assert.ok(h.t.startsWith(`<b>${lettres(i + 1)}</b>`), h.id);
    assert.ok(h.fr.startsWith(`<b>${i + 1}</b>`) && h.en.startsWith(`<b>${i + 1}</b>`), h.id);
    // Seules les balises que l'écran sait rendre.
    for (const t of [h.t, h.fr, h.en]) assert.ok(!/<(?!\/?(b|small)>|br>)/.test(t), h.id);
  });
  assert.deepEqual(new Set(halakhot.map((h) => h.rite)), new Set(['tous', 'sefarade', 'ashkenaze']));
  // Les 31 du cahier de reprise (13 pour tous, 10 séfarades, 8 ashkénazes) et les 52 ajoutées le 26/11/2026 :
  // 34 d'après les sources classiques (12, 11, 11), 18 d'après les réponses d'aujourd'hui (11, 7, 0).
  const compte = (r) => halakhot.filter((h) => h.rite === r).length;
  // Le rite suit le contenu de la halakha, non le rite de ses sources (décisions du propriétaire, 26/11 et 01/12/2026) :
  // huit halakhot aux sources séfarades, dont le contenu vaut pour tous, sont passées de « sefarade » à « tous ».
  assert.deepEqual([compte('tous'), compte('sefarade'), compte('ashkenaze')], [44, 20, 19]);
  const rite = Object.fromEntries(halakhot.map((h) => [h.id, h.rite]));
  for (const id of ['chm-05', 'chm-20', 'chm-62', 'chm-63', 'chm-75', 'chm-78', 'chm-79', 'chm-82']) assert.equal(rite[id], 'tous', id);
  assert.equal(rite['chm-22'], 'sefarade');
});

test('une suite repliée a son titre et son texte dans les trois langues, et son hébreu', () => {
  const avecSuite = halakhot.filter((h) => h.plus);
  // La formule « Léchem Yi'houd » du Kaf ha'Haïm : gardée pour tous, repliée (décision du propriétaire, 26/11/2026).
  assert.deepEqual(avecSuite.map((h) => h.id), ['chm-04']);
  for (const h of avecSuite) {
    for (const langue of ['he', 'fr', 'en']) assert.ok(h.plus.titre[langue]?.trim(), `${h.id} titre ${langue}`);
    for (const champ of ['t', 'fr', 'en']) {
      assert.ok(h.plus[champ]?.trim(), `${h.id} plus.${champ}`);
      assert.ok(!/<(?!\/?(b|small)>|br>)/.test(h.plus[champ]), h.id);
    }
    // Ce qui est replié n'est pas répété dans le texte principal.
    assert.ok(!h.fr.includes('Léchem Yi’houd') && !h.en.includes('Leshem Yichud') && !h.t.includes('לשם יחוד'), h.id);
    assert.ok(h.plus.fr.includes('Léchem Yi’houd') && h.plus.en.includes('Leshem Yichud') && h.plus.t.includes('לשם יחוד'), h.id);
    assert.ok(table.halakhot.find((l) => l.id === h.id).references.some((r) => r.replie && h.plus.t.includes(r.citation)), h.id);
  }
});

test('le rite se lit en tête de la halakha, dans les trois langues', () => {
  const etiquettes = {
    sefarade: ['[ספרדים – עדות המזרח]', '[Séfarades – rite Edot haMizra’h]', '[Sephardim – Edot HaMizrach rite]'],
    // 'Habad voit les halakhot d'Ashkenaz et Sfard (décision du propriétaire, 02/12/2026).
    ashkenaze: ['[אשכנזים – נוסח אשכנז, נוסח ספרד וחב״ד]', '[Ashkénazes – rites Ashkenaz, Sfard et ’Habad]', '[Ashkenazim – Ashkenaz, Sfard and Chabad rites]'],
  };
  for (const h of halakhot) {
    const textes = [h.t, h.fr, h.en];
    if (etiquettes[h.rite]) textes.forEach((t, k) => assert.ok(t.split('</b>')[1].startsWith(` <small>${etiquettes[h.rite][k]}</small>`), h.id));
    else for (const e of Object.values(etiquettes).flat()) assert.ok(!textes.some((t) => t.includes(e)), h.id);
  }
  assert.deepEqual(livre.rites, { tous: ['edot', 'sefard', 'ashkenaz', 'habad'], sefarade: ['edot'], ashkenaze: ['ashkenaz', 'sefard', 'habad'] });
});

test('les mots hébreux prennent une majuscule, en français et en anglais (décision du propriétaire, 02/12/2026)', async () => {
  const { sansMajuscule } = await import('../tools/contexte_haftarot.mjs');
  const fautes = [];
  const tour = (x, langue) => {
    if (Array.isArray(x)) x.forEach((y) => tour(y, langue));
    else if (x && typeof x === 'object') for (const [k, v] of Object.entries(x)) tour(v, ['fr', 'en'].includes(k) ? k : k === 'titre_fr' ? 'fr' : k === 'titre_en' ? 'en' : langue);
    else if (typeof x === 'string' && langue) for (const mot of sansMajuscule(x, langue)) fautes.push(`${langue} « ${mot} » : ${x.slice(0, 60)}`);
  };
  tour(livre, null);
  assert.deepEqual(fautes, []);
});

test('la table de vérification suit le livre, citation par citation', () => {
  assert.equal(table.halakhot.length, halakhot.length);
  table.halakhot.forEach((l, i) => {
    const h = halakhot[i];
    assert.equal(l.id, h.id);
    assert.equal(l.rite, h.rite);
    for (const r of l.references) {
      assert.ok(h.refs.includes(r.reference), `${h.id} ${r.reference}`);
      // Une citation marquée « replie » est dans la suite repliée de la halakha, les autres dans son hébreu.
      if (r.citation) assert.ok((r.replie ? h.plus.t : h.t).includes(r.citation), `${h.id} ${r.citation.slice(0, 30)}`);
      if (['hid', 'kav', 'malka', 'kikar', 'hy', 'ryd', 'qjl'].includes(r.source)) {
        // Réponses d'aujourd'hui, protégées : résumées et référencées, une courte phrase citée au plus.
        assert.match(r.url, /^https:\/\//);
        assert.equal(r.nature, 'paraphrase avec référence (œuvre protégée)');
        if (r.citation) assert.ok(r.citation.split(' ').length <= 16, `${h.id} : citation trop longue`);
        // La table ne recopie pas la réponse : seulement les repères du passage résumé.
        if (r.passage_resume) assert.ok(r.passage_resume.replaceAll('[...]', ' ').trim().split(/\s+/).length <= 25, `${h.id} : passage trop long`);
      } else if (r.source === 'yd') {
        // Ye'havé Da'at, livre imprimé et protégé : lu sur les photos du propriétaire, de courtes phrases citées.
        assert.ok(r.citation && r.lu_via, `${h.id} ${r.reference}`);
        assert.equal(r.nature, "courte citation d'une œuvre protégée (livre imprimé)");
        assert.ok(r.citation.split(' ').length <= 16, `${h.id} : citation trop longue`);
      } else assert.ok(r.citation && r.lu_via, `${h.id} ${r.reference}`);
    }
  });
  // Les sources et licences du livre sont dans son _meta, et l'introduction crédite celles qui le demandent.
  assert.ok(livre._meta.sources.some((s) => s.includes('Kehot Publication Society (via API Sefaria), CC-BY-NC')));
  const intro = livre.sections[0].blocs[0];
  for (const t of [intro.t, intro.fr, intro.en]) assert.ok(t.includes('CC BY-NC') && t.includes('CC BY-NC-SA 2.5'));
});
