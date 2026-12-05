// L'application (web/globals.js) sur le moteur et le texte embarqués, sans navigateur : la semaine en cours,
// ses 7 alyot, la haftara selon le rite, les Chabbatot spéciaux, Israël et la diaspora, les noms selon la
// langue, les versets sans Targoum, la progression. Les scripts de web/ sont chargés tels que la page les
// charge (scripts classiques, dans l'ordre d'index.html), dans un contexte qui tient lieu de fenêtre.

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import test from 'node:test';
import vm from 'node:vm';

const require = createRequire(import.meta.url);
const { fichiers, script } = require('../tools/construit_donnees.js');
const web = (nom) => readFileSync(new URL(`../web/${nom}`, import.meta.url), 'utf8');
// Tout ce que la page charge d'avance ; le contexte des haftarot (contexte.js) se charge après coup, à la demande.
const DONNEES = Object.entries(fichiers()).filter(([fichier]) => fichier !== 'contexte.js').map(([, [nom, contenu]]) => script(nom, contenu)).join('');

/** Une application neuve : [reglages] (place : 0 Israël, 1 diaspora), à la date [iso] à midi, heure de Paris. */
function application(reglages = {}, iso = '2026-11-26') {
  const stock = {};
  const fenetre = {
    console, Intl, Date, Math, JSON, Promise, setTimeout: () => 0, clearTimeout: () => {},
    navigator: { onLine: false },
    localStorage: { getItem: (k) => (k in stock ? stock[k] : null), setItem: (k, v) => { stock[k] = String(v); }, removeItem: (k) => { delete stock[k]; } },
    document: { createElement: () => ({}), head: { appendChild: () => {} }, getElementById: () => null },
  };
  fenetre.window = fenetre;
  const etat = Object.assign({ place: 1, city: 'paris', lang: 'fr', rite: 'edot', nt: 'deux' }, reglages);
  fenetre.APP = { get: (k) => (k === 'done' ? fenetre.SM_DONE.get() : etat[k]), set: (k, v) => { etat[k] = v; } };
  fenetre.SM_NOW = Date.parse(`${iso}T11:00:00Z`);
  vm.createContext(fenetre);
  for (const nom of ['vendor/kosher-zmanim-0.9.0.min.js', 'lecture.js', 'donnees.js']) vm.runInContext(web(nom), fenetre, { filename: nom });
  vm.runInContext(DONNEES, fenetre, { filename: 'data' });
  for (const nom of ['config.js', 'i18n.js', 'i18n/en.js', 'i18n/es.js', 'i18n/he.js', 'i18n/tn.js', 'sefaria.js', 'globals.js']) vm.runInContext(web(nom), fenetre, { filename: nom });
  return { w: fenetre, etat, stock, date: (d) => { fenetre.SM_NOW = Date.parse(`${d}T11:00:00Z`); } };
}
const refs = (h) => h.parts.map((p) => p.ref).join(' ; ');
/** Les minutes affichées pour des blocs du lecteur lus à ×1 (le Targoum 20 % plus lent), comme l'application les arrondit. */
const minutes = (w, blocs) => Math.max(1, Math.round(blocs.reduce((s, b) => s + w.SM_TEXT_SEC(b.text) / (b.kind === 'targum' ? 0.8 : 1), 0) / 60));

test('la page charge les scripts dans l\'ordre : calendrier, moteur, données, puis l\'application', () => {
  const scripts = [...web('index.html').matchAll(/<script src="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(scripts, ['vendor/kosher-zmanim-0.9.0.min.js', 'lecture.js', 'donnees.js', 'data/lecture.js', 'config.js', 'i18n.js', 'i18n/en.js', 'i18n/es.js',
    'i18n/he.js', 'i18n/tn.js', 'sefaria.js', 'globals.js', 'runtime.js', 'screens/_shared.js', 'screens/accueil.js', 'screens/lecteur.js', 'screens/reglages.js',
    'screens/bienvenue.js', 'screens/annee.js', 'screens/imprimer.js', 'screens/sources.js', 'ecrans.js']);
});

test('jeudi 26/11/2026 : Vayichla\'h, ses 7 alyot, la haftara d\'Ovadia', () => {
  const { w } = application();
  assert.equal(w.SM_OK(), true);
  const s = w.SM_WEEK(0), G = w.SM_G();
  assert.equal(s.shabbatISO, '2026-11-28');
  assert.deepEqual([G.parasha, G.parashaHe, G.parashaRef], ["Vayichla'h", 'וישלח', 'Béréchit 32:4 – 36:43']);
  assert.deepEqual(Array.from(s.alyot, (a) => `${a.name} ${a.verses} ${a.count}`), ['Rishon 32:4 – 13 10', 'Sheni 32:14 – 30 17', 'Shlishi 32:31 – 33:5 8', "Revi'i 33:6 – 20 15", 'Hamishi 34:1 – 35:11 42', 'Shishi 35:12 – 36:19 37', "Shvi'i 36:20 – 43 24"]);
  assert.equal(s.parashaIndex, 7); // la 8e paracha de l'année (écran Année)
  assert.deepEqual([G.haftara.ref, G.haftara.rite, G.haftara.hasReason, G.haftara.hasExtra], ['Ovadia 1:1–21', "Edot haMizra'h", false, false]);
  assert.match(G.candleLine, /^Allumage vendredi à 16:\d\d · Paris/);
  assert.deepEqual(Array.from(w.SM_NEXT(), (n) => n.name), ['Vayéchev', 'Mikets', 'Vayigach']);
  // Le lecteur : chaque verset deux fois, puis le Targoum.
  w.APP.set('par', 0); w.APP.set('alya', 0);
  const b = w.SM_BLOCKS();
  assert.equal(b.length, 30);
  assert.deepEqual(Array.from(b.slice(0, 3), (x) => `${x.kind} ${x.n} ${x.ref}`), ['mikra 1 32:4', 'mikra 2 32:4', 'targum 3 32:4']);
  assert.ok(b[2].text.startsWith('וּשְׁלַח יַעֲקֹב אִזְגַּדִּין'));
  // Réglage « ×1 » : l'hébreu affiché une fois, puis le Targoum.
  w.APP.set('une', true);
  assert.deepEqual(Array.from(w.SM_BLOCKS().slice(0, 4), (x) => `${x.kind} ${x.ref} ${x.label || ''}`.trim()), ['mikra 32:4 Mikra · à lire 2 fois', 'targum 32:4', 'mikra 32:5 Mikra · à lire 2 fois', 'targum 32:5']);
  assert.equal(w.SM_BLOCKS().length, 20);
  w.APP.set('une', false);
  // La haftara : chaque verset une fois, sans Targoum.
  w.APP.set('alya', 7);
  const h = w.SM_BLOCKS();
  assert.equal(h.length, 21);
  assert.ok(h.every((x) => x.kind === 'mikra' && x.label === 'Haftara'));
  assert.equal(w.SM_G().alyaName, 'Haftara');
});

test('la haftara ne compte pas dans les 7 alyot', () => {
  const { w, stock } = application();
  w.APP.set('par', 0); w.APP.set('alya', 7); w.SM_G(); w.SM_MARK();
  assert.deepEqual(JSON.parse(stock['sm.prog'])['2026-11-28'], { n: 0, name: "Vayichla'h", he: 'וישלח', idx: [7], h: 1 });
  assert.equal(w.SM_G().haftara.done, true);
  w.APP.set('alya', 2); w.SM_MARK();
  assert.equal(JSON.parse(stock['sm.prog'])['2026-11-28'].n, 3);
  assert.equal(JSON.parse(stock['sm.prog'])['2026-11-28'].h, 1);
  assert.equal(w.SM_DONE.get(), 3);
});

test('jamais une lecture de Yom tov : pendant Souccot, Vézot haBérakha jusqu\'à Sim\'hat Torah, puis Berèchit', () => {
  // Souccot 5787 : Sim'hat Torah le samedi 03/10/2026 en Israël, le dimanche 04/10 en diaspora (décision du propriétaire, 05/12/2026).
  for (const [place, st] of [[0, '2026-10-03'], [1, '2026-10-04']]) {
    const { w } = application({ place, city: place ? 'paris' : 'telaviv' }, '2026-09-29');
    const s = w.SM_WEEK(0);
    assert.deepEqual([s.shabbatISO, s.key, s.special, s.parashaIndex], [st, 'VZOS_HABERACHA', 'st', 53]);
    assert.deepEqual(Array.from(w.SM_NEXT(), (n) => n.name).slice(0, 2), ['Béréchit', "Noa'h"]);
  }
});

test('Vézot haBérakha : la lecture de la période jusqu\'à Sim\'hat Torah ; le jour de Hochaana Rabba, l\'accueil le rappelle', () => {
  // Hochaana Rabba 5788 : vendredi 22/10/2027 ; Sim'hat Torah le dimanche 24/10 en diaspora, le samedi 23 en Israël.
  const a = application({}, '2027-10-19');
  const a_ = (instant) => { a.w.SM_NOW = Date.parse(instant); return a.w.SM_G(); };
  const mardi = a_('2027-10-19T11:00:00Z');
  assert.equal(mardi.parasha, 'Vezot Haberakha');
  assert.match(mardi.countdown, /^Sim'hat Torah dans /);
  assert.equal(mardi.hochaana, false);
  assert.equal(a_('2027-10-21T11:00:00Z').hochaana, false); // la veille, à midi
  assert.equal(a_('2027-10-21T20:00:00Z').hochaana, true); // la veille au soir, après le coucher du soleil
  assert.equal(a_('2027-10-22T11:00:00Z').hochaana, true);
  assert.equal(a_('2027-10-22T20:00:00Z').hochaana, false); // Chemini Atsérèt
  a_('2027-10-22T11:00:00Z');
  const W = a.w.SM_WEEK(0);
  assert.equal(W.shabbatISO, '2027-10-24');
  assert.deepEqual(Array.from(W.alyot, (x) => x.ref), ['Deuteronomy 33:1-33:7', 'Deuteronomy 33:8-33:12', 'Deuteronomy 33:13-33:17',
    'Deuteronomy 33:18-33:21', 'Deuteronomy 33:22-33:26', 'Deuteronomy 33:27-33:29', 'Deuteronomy 34:1-34:12']);
  assert.equal(refs(W.haftara), 'Yehochoua 1:1–9'); // Edot ; Ashkenaz et Sfard vont jusqu'à 1:18
  // Lue en entier : le rappel de Hochaana Rabba s'efface.
  a.w.SM_DONE.set(7);
  assert.equal(a.w.SM_G().hochaana, false);
  const israel = application({ place: 0, city: 'jerusalem', rite: 'ashkenaz' }, '2027-10-22');
  assert.equal(israel.w.SM_WEEK(0).shabbatISO, '2027-10-23');
  assert.equal(refs(israel.w.SM_WEEK(0).haftara), 'Yehochoua 1:1–18');
});

test('le temps de lecture : les syllabes du texte, les pauses des te\'amim, le même calcul partout', () => {
  const { w, etat } = application();
  // Une syllabe par voyelle ; le chva compte en tête de mot, en second de deux chvas, sous un dagech fort ; le chourouq compte.
  const syl = { 'בְּרֵאשִׁ֖ית': 3, 'בָּרָ֣א': 2, 'אֱלֹהִ֑ים': 3, 'וַיִּשְׁמְר֖וּ': 4, 'וּמֵ֤ת': 2, 'וַיֵּ֣בְךְּ': 2, 'הַשָּׁמַ֖יִם': 4, 'וַיְדַבֵּ֥ר': 3, 'שְׁנַיִם': 3, 'כָּל־הָאָֽרֶץ׃': 4, 'תִּשְׁמְרוּ': 3, 'מִקְרָא': 2 };
  for (const [mot, n] of Object.entries(syl)) assert.equal(w.SM_SYLLABES(mot), n, mot);
  // Les pauses : Sof Passouq, puis Etna'hta, puis Tip'ha, plus que rien ; sans te'amim, une petite pause par mot.
  const sec = (t) => w.SM_TEXT_SEC(t) - w.SM_SYLLABES(t) / w.SM_SYL;
  assert.ok(sec('הָאָֽרֶץ׃') > sec('אֱלֹהִ֑ים') && sec('אֱלֹהִ֑ים') > sec('בְּרֵאשִׁ֖ית') && sec('בְּרֵאשִׁ֖ית') > sec('בָּרָ֣א'));
  assert.equal(Math.round(sec('בָּרָ֣א') * 100), 0);
  assert.equal(Math.round(sec('אִלֵין פִּתְגָמַיָא׃') * 100), 92); // deux mots d'Onkelos et la fin du verset
  // Un texte sans voyelles : 0,6 syllabe par lettre.
  assert.equal(Math.round((w.SM_TEXT_SEC('אלין פתגמיא') - 0.22) * w.SM_SYL), 6);
  // Une alya : la somme des blocs du lecteur, à ×1, le Targoum 20 % plus lent.
  etat.par = 0; etat.alya = 0;
  const A = w.SM_ALYOT(), b = w.SM_BLOCKS();
  const total = b.reduce((s, x) => s + w.SM_TEXT_SEC(x.text) / (x.kind === 'targum' ? 0.8 : 1), 0);
  assert.equal(Math.round(A[0].sec), Math.round(total));
  assert.equal(A[0].min, minutes(w, b));
  // La vitesse du lecteur divise tout : ×2, deux fois moins de temps.
  etat.spd = 5; assert.equal(Math.round(w.SM_ALYOT()[0].sec * 2), Math.round(total));
  // La Haftara : son texte lu une fois.
  delete etat.spd; etat.alya = 7;
  assert.equal(w.SM_G().haftara.min, minutes(w, w.SM_BLOCKS()));
});

test('les Meguilot : une carte sur l\'accueil à leur date, le texte entier une fois, lue sans toucher à la paracha', () => {
  // Décisions du propriétaire (02/12/2026). Pourim 5786 : mardi 03/03/2026 ; Paris, coucher du soleil vers 18 h 35.
  const a = application({}, '2026-03-02');
  const a_ = (instant) => { a.w.SM_NOW = Date.parse(instant); return a.w.SM_G(); };
  assert.equal(a_('2026-03-02T11:00:00Z').hasMeguila, false); // la veille, à midi
  const soir = a_('2026-03-02T19:30:00Z'); // le soir : le 14 Adar a commencé
  assert.equal(soir.hasMeguila, true);
  assert.deepEqual([soir.meguila.name, soir.meguila.he, soir.meguila.when, soir.meguila.done], ['Meguilat Esther', 'מגילת אסתר', 'Pourim · ce soir et demain', false]);
  const minEsther = soir.meguila.label.match(/^10 chapitres, 167 versets, (\d+) min$/);
  assert.ok(minEsther, soir.meguila.label);
  assert.equal(soir.meguila.href, 'V2-Lecteur.dc.html?par=2026-03-03&alya=8');
  assert.match(soir.meguila.note, /rouleau/);
  const jour = a_('2026-03-03T11:00:00Z');
  assert.equal(jour.meguila.when, "Pourim · aujourd'hui");
  assert.equal(jour.parasha, 'Ki Tissa'); // la semaine en cours ne change pas
  // Le lecteur : chaque verset une fois, sans Targoum ; l'en-tête nomme la Meguila.
  a.etat.par = '2026-03-03'; a.etat.alya = 8;
  assert.equal(a.w.SM_PREPARE('lecteur'), null); // le texte est déjà là
  const b = a.w.SM_BLOCKS();
  assert.equal(b.length, 167);
  assert.deepEqual(Array.from(b.slice(0, 2), (x) => `${x.kind} ${x.n} ${x.label} ${x.ref}`), ['mikra 1 Esther 1:1', 'mikra 1 Esther 1:2']);
  assert.ok(b[0].text.startsWith('וַיְהִ֖י בִּימֵ֣י אֲחַשְׁוֵר֑וֹשׁ'));
  assert.equal(b[166].ref, '10:3');
  // La durée de la carte est celle du texte lu une fois (le calcul du lecteur).
  assert.equal(Number(minEsther[1]), minutes(a.w, b));
  const G = a.w.SM_G();
  assert.deepEqual([G.alyaName, G.readParasha, G.doneTitle, G.afterText], ['Meguila', 'Meguilat Esther', 'Meguilat Esther terminée', 'La Meguila est lue.']);
  // Lue : notée à part, ni dans les 7 alyot ni dans le carnet.
  a.w.SM_MARK();
  assert.deepEqual(JSON.parse(a.stock['sm.meg']), { '2026-03-03|Esther': 1 });
  assert.equal(a.w.SM_DONE.get(), 0);
  assert.deepEqual([a.w.SM_G().meguila.done, a.w.SM_G().meguila.label, a.w.SM_G().hasCarnet], [true, 'Lue', false]);
  a.etat.par = 0; a.etat.alya = null;
  assert.equal(a.w.SM_G().alyaName, 'Rishon');
  // Après le coucher du soleil, le 15 Adar : plus de carte hors de Jérusalem.
  assert.equal(a_('2026-03-03T19:30:00Z').hasMeguila, false);
  // Jérusalem : le 15 Adar.
  const jer = application({ place: 0, city: 'jerusalem' }, '2026-03-03');
  assert.equal(jer.w.SM_G().hasMeguila, false);
  jer.date('2026-03-04');
  assert.equal(jer.w.SM_G().meguila.when, "Pourim à Jérusalem (Chouchan Pourim) · aujourd'hui");
  assert.equal(application({ place: 0, city: 'telaviv' }, '2026-03-04').w.SM_G().hasMeguila, false);

  // Eikha, jeudi 23/07/2026 : 154 versets, puis l'avant-dernier redit.
  const av = application({}, '2026-07-23');
  av.etat.par = '2026-07-23'; av.etat.alya = 8;
  assert.deepEqual([av.w.SM_G().meguila.name, av.w.SM_G().meguila.label], ['Meguilat Eikha', `5 chapitres, 155 versets, ${minutes(av.w, av.w.SM_BLOCKS())} min`]);
  assert.deepEqual(Array.from(av.w.SM_BLOCKS().slice(-2), (x) => x.ref), ['5:22', '5:21']);

  // Chir haChirim, Ruth et Kohélet, lues un Chabbat ou un Yom tov : dès la veille.
  const cas = [
    ['2026-04-02', { place: 0, city: 'telaviv' }, null],
    ['2026-04-03', { place: 0, city: 'telaviv' }, ['Chir haChirim', 'Chabbat ’Hol haMoèd Pessa’h · samedi 4 avril', 'V2-Lecteur.dc.html?par=2026-04-04&alya=8']],
    ['2026-04-01', {}, ['Chir haChirim', 'Chabbat ’Hol haMoèd Pessa’h · samedi 4 avril', 'V2-Lecteur.dc.html?par=2026-04-04&alya=8']], // diaspora : jeudi et vendredi sont Yom tov
    ['2026-05-20', {}, null],
    ['2026-05-21', {}, ['Meguilat Ruth', 'Chavouot, 2e jour · samedi 23 mai', 'V2-Lecteur.dc.html?par=2026-05-23&alya=8']],
    ['2026-05-21', { place: 0, city: 'telaviv' }, ['Meguilat Ruth', 'Chavouot · vendredi 22 mai', 'V2-Lecteur.dc.html?par=2026-05-22&alya=8']],
    ['2026-10-02', {}, ['Meguilat Kohélet', 'Chemini Atsérèt · samedi 3 octobre', 'V2-Lecteur.dc.html?par=2026-10-03&alya=8']],
    ['2026-09-25', { place: 0, city: 'telaviv' }, ['Meguilat Kohélet', 'Souccot, 1er jour · samedi 26 septembre', 'V2-Lecteur.dc.html?par=2026-09-26&alya=8']],
    ['2026-12-02', {}, null],
  ];
  for (const [iso, reglages, attendu] of cas) {
    const g = application(reglages, iso).w.SM_G();
    assert.deepEqual(g.hasMeguila ? [g.meguila.name, g.meguila.when, g.meguila.href] : null, attendu, `${iso} ${JSON.stringify(reglages)}`);
    if (attendu) assert.match(g.meguila.note, /Rema/);
  }
  // Les noms suivent la langue : hébreu écrit à l'anglaise.
  const en = application({ lang: 'en' }, '2026-03-03').w.SM_G();
  assert.equal(en.meguila.name, 'Megillat Esther');
});

test('Israël et la diaspora : après Pessa\'h 5789, deux parachiot différentes', () => {
  const il = application({ place: 0, city: 'telaviv', rite: 'ashkenaz' }, '2029-04-04').w, dia = application({ rite: 'ashkenaz' }, '2029-04-04').w;
  assert.deepEqual([il.SM_WEEK(0).shabbatISO, il.SM_WEEK(0).key], ['2029-04-07', 'SHMINI']);
  assert.deepEqual([dia.SM_WEEK(0).shabbatISO, dia.SM_WEEK(0).key], ['2029-04-14', 'SHMINI']);
});

test('Chabbat Chekalim : la paracha garde ses 7 alyot, le maftir et la haftara du jour selon le rite', () => {
  const edot = application({}, '2027-03-02').w.SM_WEEK(0), ashk = application({ rite: 'ashkenaz' }, '2027-03-02').w.SM_WEEK(0), sfard = application({ rite: 'sefard' }, '2027-03-02').w.SM_WEEK(0);
  assert.equal(edot.key, 'VAYAKHEL');
  assert.equal(edot.alyot.length, 7);
  assert.deepEqual([edot.alyot[0].debut, edot.alyot[6].fin], ['35:1', '38:20']);
  assert.deepEqual(Array.from(edot.haftara.reasons), ['Chabbat Chekalim']);
  assert.equal(edot.haftara.extraRef, 'Maftir : Chemot 30:11–16');
  assert.equal(refs(edot.haftara), 'Melakhim II 11:17–12:17');
  assert.equal(refs(ashk.haftara), 'Melakhim II 12:1–17');
  assert.equal(refs(sfard.haftara), refs(ashk.haftara));
  assert.equal(sfard.haftara.rite, 'Sfard');
});

test('trois Sifrei Torah (Chabbat Roch \'Hodech \'Hanouka) : les 7 alyot restent celles de la paracha', () => {
  const s = application({ rite: 'ashkenaz' }, '2025-12-16').w.SM_WEEK(0);
  assert.equal(s.key, 'MIKETZ');
  assert.deepEqual([s.alyot.length, s.alyot[0].debut, s.alyot[6].fin], [7, '41:1', '44:17']);
  assert.deepEqual(Array.from(s.haftara.extra, (x) => `${x.label} ${x.ref}`), ['Chevi’i Bamidbar 28:9–15', 'Maftir Bamidbar 7:42–47']);
  assert.equal(refs(s.haftara), 'Zekharia 2:14–4:7');
});

test('les noms selon la langue : hébreu écrit à la manière du français, de l\'anglais, ou en hébreu', () => {
  const lit = (lang) => { const { w } = application({ lang }); const G = w.SM_G(); return [G.parasha, G.parashaRef, G.haftara.ref]; };
  assert.deepEqual(lit('fr'), ["Vayichla'h", 'Béréchit 32:4 – 36:43', 'Ovadia 1:1–21']);
  assert.deepEqual(lit('en'), ['Vayishlach', 'Bereshit 32:4 – 36:43', 'Ovadia 1:1–21']);
  assert.deepEqual(lit('es').slice(1), lit('en').slice(1)); // les noms des Parachiyot ont leur graphie espagnole (Vaishlaj)
  assert.deepEqual(lit('tn'), lit('he')); // le tounsi s'écrit en lettres hébraïques
  assert.deepEqual(lit('he'), ['וישלח', 'בראשית 32:4 – 36:43', 'עובדיה 1:1–21']);
});

test('versets sans Targoum : « Atarot ve-Divon » et les versets de noms seuls', () => {
  // Matot-Massé 5787 (Chabbat 31/07/2027) : Bamidbar 32:3 est dans la 3e alya.
  const { w, etat } = application({}, '2027-07-27');
  const s = w.SM_WEEK(0);
  assert.equal(s.key, 'MATOS_MASEI');
  const k = s.alyot.findIndex((a) => a.v.some((v) => v.ref === '32:3'));
  assert.ok(k >= 0);
  const v = s.alyot[k].v.find((x) => x.ref === '32:3');
  assert.equal(v.nt, 1);
  assert.ok(v.yer.startsWith('מַכְלֶלְתָּא וּמַלְבֶּשְׁתָּא'));
  w.APP.set('par', 0); w.APP.set('alya', k);
  const blocs = (mode) => { etat.nt = mode; return Array.from(w.SM_BLOCKS().filter((b) => b.ref === '32:3'), (b) => b.label || b.kind); };
  assert.deepEqual(blocs('deux'), ['mikra', 'mikra', '3ᵉ lecture · pas de Targoum', 'Targoum Yerouchalmi']);
  assert.deepEqual(blocs('trois'), ['mikra', 'mikra', '3ᵉ lecture · pas de Targoum']);
  assert.deepEqual(blocs('yer'), ['mikra', 'mikra', 'Targoum Yerouchalmi']);
  etat.une = true;
  assert.deepEqual(blocs('deux'), ['Mikra · à lire 3 fois, pas de Targoum', 'Targoum Yerouchalmi']);
  assert.deepEqual(blocs('trois'), ['Mikra · à lire 3 fois, pas de Targoum']);
  assert.deepEqual(blocs('yer'), ['Mikra · à lire 2 fois', 'Targoum Yerouchalmi']);
  etat.une = false;
  // Chemot 1:2 (« Réouven, Chimon, Lévi et Yehouda ») : Onkelos reprend l'hébreu, lu trois fois hors ligne.
  const chemot = application({}, '2027-01-01').w.SM_WEEK(0);
  assert.equal(chemot.key, 'SHEMOS');
  const noms = Array.from(chemot.alyot[0].v.filter((x) => x.nt), (x) => x.ref);
  assert.deepEqual(noms, ['1:2', '1:4']);
  assert.equal(chemot.alyot[0].v.find((x) => x.ref === '1:2').yer, '');
});

test('le contexte de la haftara : trouvé par son origine et son premier passage, dans la langue de l\'interface', () => {
  const essai = { contextes: [{ id: 'essai', occasions: ['VAYISHLACH'], passages: ['Obadiah 1:1-1:21'], phrases: [
    { fr: 'Phrase une.', en: 'Sentence one.', sources: [{ genre: 'classique', ref: { fr: 'Rachi sur Ovadia 1:1', en: 'Rashi on Ovadia 1:1' }, sefaria: 'Rashi on Obadiah 1:1', citation: 'עֹבַדְיָה' }] },
    { fr: 'Phrase deux.', en: 'Sentence two.', sources: [{ genre: 'aujourdhui', ref: { fr: 'Auteur, Titre', en: 'Author, Title' }, auteur: 'A', titre: 'T', url: 'https://exemple.org/x' }] },
  ] }] };
  const { w, etat } = application();
  assert.equal(w.SM_G().haftara.hasContexte, false); // pas encore chargé : l'encadré ne s'affiche pas
  w.SM_DATA('contexte', essai);
  const h = w.SM_G().haftara;
  assert.equal(h.hasContexte, true);
  assert.deepEqual(Array.from(h.contexte, (c) => c.text), ['Phrase une.', 'Phrase deux.']);
  assert.deepEqual({ ...h.contexte[0].sources[0] }, { ref: 'Rachi sur Ovadia 1:1', citation: 'עֹבַדְיָה', hasCitation: true, note: '', lien: 'https://www.sefaria.org/Rashi_on_Obadiah_1:1?lang=he' });
  assert.deepEqual({ ...h.contexte[1].sources[0] }, { ref: 'Auteur, Titre', citation: '', hasCitation: false, note: '', lien: 'https://exemple.org/x' });
  // Sans marque de note, la phrase est d'un seul morceau.
  assert.deepEqual([h.contexte[0].notes, Array.from(h.contexte[0].segs, (g) => `${g.t}|${g.sup}`)], [false, ['Phrase une.|']]);
  etat.lang = 'en';
  assert.deepEqual(Array.from(w.SM_G().haftara.contexte, (c) => c.text), ['Sentence one.', 'Sentence two.']);
  // Les notes (essai du point 56) : {a}, {b}… appellent la première, la deuxième source ; deux notes qui se touchent se lisent « b, c ».
  const src = (fr) => ({ genre: 'classique', ref: { fr, en: fr }, sefaria: 'Obadiah 1:1', citation: 'עֹבַדְיָה' });
  const notes = { contextes: [{ id: 'essai', occasions: ['VAYISHLACH'], passages: ['Obadiah 1:1-1:21'], phrases: [
    { fr: 'Début{a} ; milieu{b}{c}. Fin.', en: 'Start{a}; middle{b}{c}. End.', sources: [src('Un'), src('Deux'), src('Trois')] },
    { fr: 'Tout à la fin{a}', en: 'All at the end{a}', sources: [src('Un')] },
  ] }] };
  w.SM_DATA('contexte', notes); etat.lang = 'fr';
  const n = w.SM_G().haftara.contexte;
  assert.deepEqual(Array.from(n[0].segs, (g) => `${g.t}|${g.sup}`), ['Début|a', ' ; milieu|b, c', '. Fin.|']);
  assert.deepEqual([n[0].text, n[0].notes, Array.from(n[0].sources, (q) => `${q.note} ${q.ref}`)], ['Début ; milieu. Fin.', true, ['a Un', 'b Deux', 'c Trois']]);
  assert.deepEqual(Array.from(n[1].segs, (g) => `${g.t}|${g.sup}`), ['Tout à la fin|a']);
  // Une autre semaine, une autre haftara : pas de contexte pour elle.
  const autre = application({}, '2026-12-15');
  autre.w.SM_DATA('contexte', essai);
  assert.equal(autre.w.SM_G().haftara.hasContexte, false);
});

test('l\'impression : ce qu\'il reste, puis la haftara', () => {
  const { w } = application();
  const tout = w.SM_PRINT_INFO(true);
  assert.deepEqual([tout.count, tout.range, tout.first, tout.haftara], [7, "Rishon – Shvi'i", 'Rishon · 32:4', 'Ovadia 1:1–21']);
  w.SM_DONE.set(5);
  assert.deepEqual([w.SM_PRINT_INFO(false).count, w.SM_PRINT_INFO(false).range], [2, "Shishi – Shvi'i"]);
});

test('toute une année, en Israël et en diaspora, pour les trois rites : chaque semaine a ses 7 alyot et sa haftara', () => {
  for (const place of [0, 1]) {
    for (const rite of ['edot', 'sefard', 'ashkenaz']) {
      const app = application({ place, city: place ? 'paris' : 'jerusalem', rite });
      for (let t = Date.UTC(2026, 8, 6); t < Date.UTC(2027, 9, 10); t += 7 * 864e5) {
        app.date(new Date(t).toISOString().slice(0, 10));
        const s = app.w.SM_WEEK(0);
        assert.equal(s.alyot.length, 7, s.shabbatISO);
        assert.ok(s.haftara.parts.length >= 1 && s.haftara.ref, s.shabbatISO);
        // Vézot haBérakha : la « semaine » porte la date de Sim'hat Torah, qui n'est pas forcément un Chabbat
        if (s.special) { assert.equal(s.parashaIndex, 53, s.shabbatISO); continue; }
        assert.ok(s.parashaIndex >= 0 && s.parashaIndex <= 52, s.shabbatISO);
        assert.equal(new Date(`${s.shabbatISO}T12:00:00Z`).getUTCDay(), 6);
      }
    }
  }
});
