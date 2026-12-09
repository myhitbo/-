/* Shnayim Mikra — données partagées : semaines (moteur des lectures et texte embarqués, hors connexion),
   Israël/diaspora, rite, heure d'allumage, échéances, rythme, durées, progression, rappels, textes du lecteur,
   Haftara et son contexte, Meguilot, impression. */
(function () {
  /* Noms dans la langue de l'interface (voir i18n.js) : alya n° i, paracha d'une semaine, référence « Livre chap:verset » */
  const AN = (i) => window.SM_ALYA(i);
  const FR_BOOKS = ['Béréchit', 'Chemot', 'Vayikra', 'Bamidbar', 'Devarim'];
  const pn = (w) => w ? window.SM_PARASHA(idxOf(w), w.parasha || w.name || '') : '';
  const pref = (w) => { const m = String((w && w.parashaRef) || '').match(/^(.+?) (\d.*)$/); if (!m) return (w && w.parashaRef) || ''; const i = FR_BOOKS.indexOf(m[1]); return (i >= 0 ? window.SM_BOOK(i) : m[1]) + ' ' + m[2]; };
  const noon = (iso) => Date.parse(iso + 'T12:00:00Z');
  const FALLBACK = { parasha: '—', parashaHe: '', parashaRef: '' };
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  /* ---------- Villes : coordonnées, fuseau, minutes avant le coucher du soleil ---------- */
  const IL = 'Asia/Jerusalem';
  const CITIES = [
    ['jerusalem', 'Jérusalem', 31.7683, 35.2137, IL, 40, 1], ['telaviv', 'Tel Aviv', 32.0853, 34.7818, IL, 20, 1], ['haifa', 'Haïfa', 32.794, 34.9896, IL, 30, 1],
    ['bneibrak', 'Bné Brak', 32.0807, 34.8338, IL, 20, 1], ['petahtikva', 'Petah Tikva', 32.084, 34.8878, IL, 20, 1], ['netanya', 'Netanya', 32.3215, 34.8532, IL, 20, 1],
    ['raanana', "Ra'anana", 32.1848, 34.8713, IL, 20, 1], ['ashdod', 'Ashdod', 31.8044, 34.6553, IL, 20, 1], ['modiin', "Modi'in", 31.898, 35.0104, IL, 20, 1],
    ['beersheva', "Be'er Sheva", 31.2518, 34.7913, IL, 20, 1], ['eilat', 'Eilat', 29.5577, 34.9519, IL, 20, 1],
    ['paris', 'Paris', 48.8566, 2.3522, 'Europe/Paris', 18, 0], ['marseille', 'Marseille', 43.2965, 5.3698, 'Europe/Paris', 18, 0], ['lyon', 'Lyon', 45.764, 4.8357, 'Europe/Paris', 18, 0],
    ['nice', 'Nice', 43.7102, 7.262, 'Europe/Paris', 18, 0], ['strasbourg', 'Strasbourg', 48.5734, 7.7521, 'Europe/Paris', 18, 0], ['toulouse', 'Toulouse', 43.6047, 1.4442, 'Europe/Paris', 18, 0],
    ['bruxelles', 'Bruxelles', 50.8503, 4.3517, 'Europe/Brussels', 18, 0], ['anvers', 'Anvers', 51.2194, 4.4025, 'Europe/Brussels', 18, 0], ['geneve', 'Genève', 46.2044, 6.1432, 'Europe/Zurich', 18, 0],
    ['londres', 'Londres', 51.5074, -0.1278, 'Europe/London', 18, 0], ['manchester', 'Manchester', 53.4808, -2.2426, 'Europe/London', 18, 0], ['moscou', 'Moscou', 55.7558, 37.6173, 'Europe/Moscow', 18, 0],
    ['newyork', 'New York', 40.7128, -74.006, 'America/New_York', 18, 0], ['miami', 'Miami', 25.7617, -80.1918, 'America/New_York', 18, 0], ['losangeles', 'Los Angeles', 34.0522, -118.2437, 'America/Los_Angeles', 18, 0],
    ['montreal', 'Montréal', 45.5017, -73.5673, 'America/Toronto', 18, 0], ['toronto', 'Toronto', 43.6532, -79.3832, 'America/Toronto', 18, 0],
    ['mexico', 'Mexico', 19.4326, -99.1332, 'America/Mexico_City', 18, 0], ['panama', 'Panamá', 8.9824, -79.5199, 'America/Panama', 18, 0], ['bogota', 'Bogotá', 4.711, -74.0721, 'America/Bogota', 18, 0],
    ['caracas', 'Caracas', 10.4806, -66.9036, 'America/Caracas', 18, 0], ['saopaulo', 'São Paulo', -23.5505, -46.6333, 'America/Sao_Paulo', 18, 0], ['santiago', 'Santiago', -33.4489, -70.6693, 'America/Santiago', 18, 0],
    ['buenosaires', 'Buenos Aires', -34.6037, -58.3816, 'America/Argentina/Buenos_Aires', 18, 0],
    ['casablanca', 'Casablanca', 33.5731, -7.5898, 'Africa/Casablanca', 18, 0], ['tunis', 'Tunis', 36.8065, 10.1815, 'Africa/Tunis', 18, 0], ['djerba', 'Djerba', 33.8076, 10.8451, 'Africa/Tunis', 18, 0],
    ['johannesburg', 'Johannesburg', -26.2041, 28.0473, 'Africa/Johannesburg', 18, 0], ['melbourne', 'Melbourne', -37.8136, 144.9631, 'Australia/Melbourne', 18, 0]
  ].map(c => ({ id: c[0], name: c[1], lat: c[2], lon: c[3], tz: c[4], off: c[5], il: !!c[6] }));
  window.SM_CITIES = CITIES;

  const get = (k) => window.APP ? APP.get(k) : undefined;
  const now = () => window.SM_NOW || Date.now();
  const isIL = () => (get('place') ?? 0) === 0;
  function city() { const c = CITIES.find(x => x.id === get('city')); return c && c.il === isIL() ? c : CITIES.find(x => x.il === isIL()); }
  window.SM_CITY = city;
  window.SM_CITY_LIST = () => { const cur = city(); return CITIES.filter(c => c.il === isIL()).map(c => ({ id: c.id, name: window.SM_CITY_NAME(c), on: c.id === cur.id })); };

  /* ---------- Coucher du soleil (algorithme de l'Almanac / NOAA simplifié) ---------- */
  const rad = Math.PI / 180;
  function sunset(iso, c) {
    const [y, m, d] = iso.split('-').map(Number);
    const N = Math.floor(275 * m / 9) - Math.floor((m + 9) / 12) * (1 + Math.floor((y - 4 * Math.floor(y / 4) + 2) / 3)) + d - 30;
    const lngH = c.lon / 15, t = N + (18 - lngH) / 24, M = 0.9856 * t - 3.289;
    let L = (M + 1.916 * Math.sin(M * rad) + 0.02 * Math.sin(2 * M * rad) + 282.634 + 720) % 360;
    let RA = (Math.atan(0.91764 * Math.tan(L * rad)) / rad + 720) % 360;
    RA = (RA + Math.floor(L / 90) * 90 - Math.floor(RA / 90) * 90) / 15;
    const sinD = 0.39782 * Math.sin(L * rad), cosD = Math.cos(Math.asin(sinD));
    const cosH = (Math.cos(90.833 * rad) - sinD * Math.sin(c.lat * rad)) / (cosD * Math.cos(c.lat * rad));
    const H = Math.acos(Math.max(-1, Math.min(1, cosH))) / rad / 15;
    let UT = H + RA - 0.06571 * t - 6.622 - lngH; const want = 18 - lngH;
    UT = UT + 24 * Math.round((want - UT) / 24);
    return Date.UTC(y, m - 1, d) + UT * 3600e3;
  }
  const fmt = {};
  function f(tz, opts) { const k = tz + JSON.stringify(opts); return fmt[k] || (fmt[k] = new Intl.DateTimeFormat('fr-FR', Object.assign({ timeZone: tz }, opts))); }
  const hhmm = (ms, tz) => f(tz, { hour: '2-digit', minute: '2-digit', hour12: false }).format(ms);
  function localISO(ms, tz) { const p = {}; f(tz, { year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(ms).forEach(x => p[x.type] = x.value); return p.year + '-' + p.month + '-' + p.day; }
  function addDays(iso, n) { const [y, m, d] = iso.split('-').map(Number); const t = new Date(Date.UTC(y, m - 1, d + n)); return t.toISOString().slice(0, 10); }
  const dow = (iso) => new Date(iso + 'T12:00:00Z').getUTCDay();
  const dayLabel = (iso, y) => window.SM_DATE(noon(iso), y ? { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' } : { weekday: 'long', day: 'numeric', month: 'long' });
  const candle = (shIso, c) => sunset(addDays(shIso, -1), c) - c.off * 60e3;
  const shabbatEnd = (shIso, c) => sunset(shIso, c) + 42 * 60e3;
  const tuesdayEnd = (shIso, c) => sunset(addDays(shIso, 3), c);
  function inDur(ms) { const m = Math.max(0, Math.round(ms / 60e3)); const d = Math.floor(m / 1440), h = Math.floor(m % 1440 / 60), mi = m % 60, T = window.SM_TR(), F = window.SM_FMT;
    return d ? F(T.durDH, { d, h }) : h ? F(T.durHM, { h, m: String(mi).padStart(2, '0') }) : F(T.durM, { m: mi }); }
  window.SM_ZMAN = { sunset, candle, hhmm, localISO, addDays };

  /* ---------- Sim'hat Torah : 22 Tichri en Israël (Chemini Atséret), 23 Tichri en diaspora ---------- */
  let hebF, hebY; try { hebF = new Intl.DateTimeFormat('en-u-ca-hebrew', { day: 'numeric', month: 'long', timeZone: 'UTC' });
    hebY = new Intl.DateTimeFormat('en-u-ca-hebrew', { year: 'numeric', timeZone: 'UTC' }); } catch (e) {}
  function simhatTorah(fromIso, dir, il) {
    if (!hebF) return null; const want = il ? 22 : 23;
    for (let k = 0; k < 400; k++) { const iso = addDays(fromIso, dir * k); const p = {}; hebF.formatToParts(new Date(iso + 'T12:00:00Z')).forEach(x => p[x.type] = x.value);
      if (p.month === 'Tishri' && +p.day === want) return iso; }
    return null;
  }

  /* ---------- Données embarquées : les lectures au démarrage, le texte et le Targoum à la demande ----------
     Le moteur des lectures (lecture.js) et les données de web/data/ (tools/construit_donnees.js) : toute la Torah,
     le Targoum Onkelos, les Haftarot et les Meguilot, hors connexion. Sefaria ne sert plus qu'au Targoum Yerouchalmi
     des versets qu'Onkelos ne traduit pas, quand le téléphone est en ligne. */
  const L = window.SM_LECTURE;
  const TORAH = ['Genesis', 'Exodus', 'Leviticus', 'Numbers', 'Deuteronomy'];
  const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  const HEB = ['רִאשׁוֹן', 'שֵׁנִי', 'שְׁלִישִׁי', 'רְבִיעִי', 'חֲמִישִׁי', 'שִׁשִּׁי', 'שְׁבִיעִי'];
  const lue = (nom) => (window.SM_DONNEES ? SM_DONNEES.lue(nom) : undefined);
  const fichier = (livre) => L.fichierLivre(livre);
  /* Les noms des données (livres des Prophètes, lectures spéciales, Meguilot) existent en hébreu, en français et en
     anglais : l'espagnol prend l'anglais, le tounsi (écrit en lettres hébraïques) l'hébreu. */
  const NOMS = { he: 'he', en: 'en', es: 'en', tn: 'he' };
  const nom = (t) => (t ? t[NOMS[get('lang')] || 'fr'] || t.fr : '');
  const rite = () => { const r = get('rite'); return L && L.NUSAH.indexOf(r) >= 0 ? r : 'edot'; };
  const riteName = (id) => (window.SM_TR().rites || {})[id] || id;
  window.SM_RITE = () => ({ id: rite(), name: riteName(rite()) });
  /* Jérusalem, ville murée : Pourim le 15 (le Pourim triple change le Maftir et la Haftara du Chabbat) */
  const options = () => ({ enIsrael: isIL(), mukafChoma: isIL() && city().id === 'jerusalem', nusah: rite() });
  const span = (debut, fin) => { const a = debut.split(':'), b = fin.split(':'); return debut === fin ? debut : a[0] === b[0] ? debut + ' – ' + b[1] : debut + ' – ' + fin; };

  /* Verset sans Targoum : Onkelos reprend l'hébreu lettre pour lettre (seulement des noms, « Réouven, Chimon »),
     et toujours Bamidbar 32:3 (« Atarot ve-Divon », Berakhot 8a), où l'édition imprime le Targoum Yerouchalmi. */
  const YER_EDITION = { 'Numbers 32:3': 1 };
  const skel = (x) => String(x || '').replace(/[־׀]/g, ' ').replace(/[֑-ׇ׳״]/g, '').replace(/[^א-ת ]/g, ' ').replace(/\s+/g, ' ').trim();
  function yerCache() { try { return JSON.parse(localStorage.getItem('sm.yer') || '{}'); } catch (e) { return {}; } }

  /* Les versets d'une alya, avec leur Targoum : null tant que le livre n'est pas chargé.
     pb : fin de paragraphe après le verset ('p' petou'ha, 's' setouma), pour la lecture par paragraphe. */
  function verses(a) {
    if (a._v) return a._v;
    const T = lue('texte/' + fichier(a.livre)), G = lue('targoum/' + fichier(a.livre)); if (!T || !G) return null;
    const he = L.versets(a.livre, a.debut, a.fin, T), tg = L.versets(a.livre, a.debut, a.fin, G), yc = yerCache();
    a._v = he.map((x, k) => { const r = x.c + ':' + x.v, full = a.livre + ' ' + r, o = tg[k].t; const v = { ref: r, he: x.t, onk: o };
      if (x.fin) v.pb = x.fin === 'פ' ? 'p' : 's';
      if (YER_EDITION[full]) { v.nt = 1; v.yer = o; } else if (skel(x.t) === skel(o)) { v.nt = 1; v.yer = yc[full] || ''; }
      return v; });
    return a._v;
  }
  /* Les versets d'un passage lu une fois, sans Targoum (Haftara, Maftir d'un Chabbat spécial, Meguila) */
  function versesOnce(p) { const T = lue('texte/' + fichier(p.livre)); return T ? L.versets(p.livre, p.debut, p.fin, T).map(x => ({ ref: x.c + ':' + x.v, he: x.t })) : null; }

  /* Une semaine : la Paracha du Chabbat [p.date], ses 7 alyot, son Maftir et sa Haftara selon le rite.
     idx : numéros (0 à 53) de la Paracha, deux pour une Paracha double (noms selon la langue : i18n.js, SM_PARASHA). */
  function week(d, p, o, special) {
    const l = p.lecture, P = d.parachiot[p.paracha], reg = P['alyot_' + o.nusah] || P.alyot;
    const sept = reg.filter(a => /^[1-7]$/.test(a[0]));
    const alyot = sept.map((a, i) => { const n = L.nombreVersets(a[2], a[3], d.longueurs[a[1]]);
      return { name: window.SM_I18N.fr.alyot[i], heb: HEB[i], verses: span(a[2], a[3]), count: n,
        ref: a[1] + ' ' + a[2] + '-' + a[3], livre: a[1], debut: a[2], fin: a[3], get v() { return verses(this); } }; });
    /* Chabbat spécial : le Maftir (et, avec trois Sifrei Torah, la septième montée) qui ne sont pas de la Paracha */
    const base = {}; reg.forEach(a => { base[a[0]] = a.slice(1).join(' '); });
    const extra = l.montees.filter(m => (m.cle === '7' || m.cle === 'M') && base[m.cle] !== [m.livre, m.debut, m.fin].join(' '))
      .map(m => ({ label: nom(m.libelle), livre: m.livre, debut: m.debut, fin: m.fin, ref: L.reference(d, m.livre, m.debut, m.fin, nom), count: L.nombreVersets(m.debut, m.fin, d.longueurs[m.livre]) }));
    const parts = l.haftara.map(h => ({ livre: h.livre, debut: h.debut, fin: h.fin, ref: L.reference(d, h.livre, h.debut, h.fin, nom), count: L.nombreVersets(h.debut, h.fin, d.longueurs[h.livre]) }));
    const count = parts.concat(extra).reduce((a, x) => a + x.count, 0);
    const idx = (L.JOINTES[p.paracha] || [p.paracha]).map(k => L.PARSHIOT.indexOf(k) - 1);
    const t = new Date(p.date + 'T12:00:00Z');
    const w = { shabbatISO: p.date, shabbat: t.getUTCDate() + ' ' + MOIS[t.getUTCMonth()], key: p.paracha, cle: l.cle, idx,
      parasha: window.SM_PARASHA(idx, ''), parashaHe: l.titre.he, parashaEn: l.titre.en, parashaIndex: idx[0],
      /* « Béréchit 32:4 – 36:43 » : le nom du livre est traduit à l'affichage (pref) */
      parashaRef: FR_BOOKS[TORAH.indexOf(sept[0][1])] + ' ' + L.plage(sept[0][2], sept[6][3]).replace('–', ' – '), alyot,
      haftara: { parts, extra, origine: l.haftaraDe, premier: parts.length ? parts[0].livre + ' ' + parts[0].debut + '-' + parts[0].fin : '', ref: parts.map(x => x.ref).join(' ; '),
        extraRef: extra.map(x => x.label + (/^(fr|tn)$/.test(get('lang') || 'fr') ? ' : ' : ': ') + x.ref).join(/^(fr|tn)$/.test(get('lang') || 'fr') ? ' ; ' : '; '), reasons: l.raisons.map(nom), rite: riteName(o.nusah), count, get min() { return haftaraMin(w); } } };
    if (special) w.special = special;
    return w;
  }
  /* Vézot haBérakha n'est la Paracha d'aucun Chabbat : elle se lit à Sim'hat Torah (22 Tichri en Israël, 23 en diaspora).
     Décision du propriétaire (05/12/2026, à la fusion avec main) : elle est la lecture de la période qui précède, jusqu'à
     Sim'hat Torah (special: 'st') ; le jour de Hochaana Rabba, l'accueil rappelle qu'on la lit ce jour-là (Halakhot 68, 74, 75). */
  function vezotWeek(d, stIso, o) {
    const P = d.parachiot.VZOS_HABERACHA, h = P['haftara_' + o.nusah] || P.haftara || [];
    return week(d, { date: stIso, paracha: 'VZOS_HABERACHA', lecture: { cle: 'parasha:VZOS_HABERACHA', titre: P.titre, montees: [],
      haftara: h.map(x => ({ livre: x[0], debut: x[1], fin: x[2] })), raisons: [], haftaraDe: 'VZOS_HABERACHA' } }, o, 'st');
  }

  /* Les semaines autour d'aujourd'hui : un Chabbat de Yom tov ou de 'Hol haMoèd n'a pas de Paracha, on passe
     à la suivante (jamais une lecture de fête : on ne lit pas Chnayim Mikra pour Yom tov) ; Vézot haBérakha à sa place. */
  const AVANT = 60, APRES = 8;
  let memo = null;
  function weeks() {
    const d = lue('lecture'); if (!d || !L) return [];
    const o = options(), today = localISO(now(), city().tz);
    const stamp = [o.enIsrael, o.mukafChoma, o.nusah, get('lang'), today].join('|');
    if (memo && memo.stamp === stamp) return memo.list;
    const list = [], seen = {}, start = addDays(today, -7 * AVANT), end = addDays(today, 7 * APRES);
    for (let iso = L.chabbatSuivant(start); iso <= end; iso = addDays(iso, 7)) {
      const p = L.parachaSemaine(d, iso, o); if (seen[p.date]) continue; seen[p.date] = 1; list.push(week(d, p, o));
    }
    for (let st = simhatTorah(start, 1, o.enIsrael); st && st <= end; st = simhatTorah(addDays(st, 1), 1, o.enIsrael)) list.push(vezotWeek(d, st, o));
    list.sort((a, b) => (a.shabbatISO < b.shabbatISO ? -1 : 1));
    memo = { stamp, list }; return list;
  }
  /* Semaine en cours : la première dont le Shabbat (ou Sim'hat Torah) n'est pas encore sorti */
  function state() {
    const c = city(), t = now(), W = weeks();
    let ci = W.findIndex(w => shabbatEnd(w.shabbatISO, c) > t);
    if (ci < 0) ci = W.length - 1;
    return { c, t, W, ci, cur: W[ci] || null };
  }
  /* Le jour juif en cours, nommé par la date civile de sa journée : après le coucher du soleil, celle de demain */
  function jourJuif() { const c = city(), t = now(), iso = localISO(t, c.tz); return t >= sunset(iso, c) ? addDays(iso, 1) : iso; }
  const hochaanaRabba = () => { if (!L) return false; const jc = L.calendrier(jourJuif(), isIL(), false); return jc.getJewishMonth() === 7 && jc.getJewishDayOfMonth() === 21; };

  /* Numéros (0 à 53) des parachiyot d'une semaine, ou d'une ligne de progression ; deux numéros pour une paracha double */
  function idxOf(w) {
    const S = window.SM_SEFARIA; if (!w || !S) return [];
    if (Array.isArray(w.idx)) return w.idx;
    const en = w.parashaEn || '';
    if (en) { const one = S.EN.indexOf(en); const parts = one >= 0 ? [one] : en.split('-').map(x => S.EN.indexOf(x.trim())); if (parts.every(i => i >= 0)) return parts; }
    return String(w.name || w.parasha || '').split(' – ').map(x => S.FR.indexOf(x.trim())).filter(i => i >= 0);
  }

  /* ---------- Progression : alyot lues par semaine (clé = date du Shabbat) ---------- */
  function progAll() { try { return JSON.parse(localStorage.getItem('sm.prog') || '{}'); } catch (e) { return {}; } }
  /* La Haftara lue (h) est notée à part, hors des 7 alyot */
  function progSet(w, n, haftara) { if (!w) return; const p = progAll(); const old = p[w.shabbatISO] || {};
    const val = { n: Math.max(0, Math.min(7, n)), name: w.parasha, he: w.parashaHe, idx: idxOf(w) }; if (old.h || haftara) val.h = 1;
    if (old.n === val.n && old.name && !!old.h === !!val.h) return; p[w.shabbatISO] = val; try { localStorage.setItem('sm.prog', JSON.stringify(p)); } catch (e) {}
    if (window.SM_SYNC_REMINDERS) SM_SYNC_REMINDERS(); }
  const progH = (w) => !!(w && (progAll()[w.shabbatISO] || {}).h);
  const progN = (w) => w ? ((progAll()[w.shabbatISO] || {}).n || 0) : 0;
  function touch(w) { if (w && !progAll()[w.shabbatISO]) progSet(w, 0); }
  window.SM_DONE = { get: () => progN(state().cur), set: (n) => progSet(state().cur, n) };

  /* Semaine affichée par le lecteur : par = 0 (en cours), 1..3 (suivantes), -1 (précédente) ou date ISO */
  function weekFor(par) {
    const s = state();
    if (typeof par === 'string' && par.indexOf('-') > 0 && par.length === 10) return weeks().find(w => w.shabbatISO === par) || s.cur;
    const k = Number(par) || 0; return s.W[s.ci + k] || s.cur;
  }
  function alyaIndex() { const a = get('alya'); return (a === undefined || a === null) ? Math.min(6, progN(state().cur)) : a; }
  window.SM_WEEK = (par) => weekFor(par === undefined ? get('par') : par);
  /* Les 7 alyot de la semaine, avec leur durée calculée (sec = secondes, min = minutes arrondies) */
  window.SM_ALYOT = () => { const w = state().cur; return w && w.alyot ? w.alyot.map(a => { const sec = alyaSec(a); return Object.assign({}, a, { sec, min: toMin(sec) }); }) : null; };
  /* Fin d'une alya dans le lecteur */
  /* Séance ouverte dans le lecteur : alyot from..to de la semaine choisie (une seule alya si `alyaTo` est absent) */
  function portion() {
    const W = weekFor(get('par')); if (!W || !W.alyot || get('alya') === MEG || alyaIndex() >= HAFT) return null;
    const from = alyaIndex(); let to = get('alyaTo'); to = (to === undefined || to === null || to < from) ? from : Math.min(6, to);
    return { W, from, to };
  }
  window.SM_PORTION = function () { const P = portion(); return P ? { from: P.from, to: P.to, order: get('order') || 0, names: [0, 1, 2, 3, 4, 5, 6].map(AN) } : null; };
  /* Progression depuis le lecteur : `upTo` alyot lues (sans argument : toute la séance) */
  window.SM_MARK = function (upTo) {
    const mg = meguilaLue(); if (mg) { const p = megAll(); if (!p[mg.cle]) { p[mg.cle] = 1; try { localStorage.setItem('sm.meg', JSON.stringify(p)); } catch (e) {} } return; }
    if (alyaIndex() === HAFT) { const W = weekFor(get('par')); if (W) progSet(W, progN(W), true); return; }
    const P = portion(); if (!P) return; progSet(P.W, Math.max(progN(P.W), upTo === undefined ? P.to + 1 : upTo)); };
  window.SM_MODE = () => (get('alya') === MEG ? 'meguila' : alyaIndex() >= HAFT ? 'haftara' : 'alyot');

  /* ---------- Rythme : la semaine découpée en séances ----------
     rh : 0 = une alya par jour · 1 = toute la paracha d'un coup (jour choisi) · 2 = 2 ou 3 séances · 3 = libre.
     Une séance = alyot from..to, prévue un jour de la semaine (0 = dimanche … 6 = Shabbat). */
  function sessions() {
    const rh = get('rh') || 0;
    if (rh === 1) { const d = get('rhDay'); return [{ from: 0, to: 6, day: (d === undefined || d === null) ? 4 : d }]; }
    if (rh === 2) return get('rhN') === 2 ? [{ from: 0, to: 3, day: 1 }, { from: 4, to: 6, day: 4 }] : [{ from: 0, to: 2, day: 0 }, { from: 3, to: 4, day: 2 }, { from: 5, to: 6, day: 4 }];
    return [0, 1, 2, 3, 4, 5, 6].map(i => ({ from: i, to: i, day: i }));
  }
  /* ---------- Temps de lecture ----------
     Le temps se compte en syllabes, lues sur les voyelles du texte : une par voyelle, chourouq compris ; le chva compte
     quand il se prononce (en tête de mot, le second de deux chvas, sous un dagech fort), pas quand il est muet.
     S'y ajoutent les pauses que marquent les te'amim, selon le plus fort du mot : Sof Passouq, Etna'hta, puis les
     « rois » (Segol, Chalchélet, Zaqef, Tip'ha), les « ducs » (Revi'a, Zarqa, Pachta, Yetiv, Tevir) et les plus petits.
     Le Targoum n'a pas de te'amim : une pause en fin de verset et une petite par mot, la moyenne de l'hébreu.
     Un texte sans voyelles (Targoum Yerouchalmi en ligne) : 0,6 syllabe par lettre, la moyenne de la Torah et d'Onkelos.
     À ×1 : SYL syllabes par seconde (étalonnage : docs/05, « Temps de lecture ») ; la vitesse du lecteur (réglage `spd`)
     multiplie le tout ; le Targoum est lu plus lentement (réglage `tf`, 0,8 = 20 % plus lent).
     Le même calcul sert au défilement automatique, au temps restant et à toutes les durées affichées (alyot, Haftara,
     Meguila, rappels, impression) : elles ne dépendent ni de la taille du texte ni de la largeur de l'écran. */
  const SYL = 3.95, SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2, 2.5, 3], SPEED0 = 2;
  const PAUSE = {}, PAUSE_SOF = 0.7, PAUSE_PASEQ = 0.1, PAUSE_MOT = 0.11, SYL_LETTRE = 0.6;
  [['֑', 0.45], ['֖֒֓֔֕', 0.25], ['֛֚֮֗֘֙', 0.15], ['֜֝֞֟֠֡', 0.1]]
    .forEach(([cs, p]) => { for (const c of cs) PAUSE[c] = p; });
  const LETTRE = /[א-ת]/, VOY = /[ֱ-ׇֻ]/, CHVA = 'ְ', DAGESH = 'ּ';
  function syllabesMot(mot) {
    const L = []; for (const ch of mot) { if (LETTRE.test(ch)) L.push({ l: ch, s: '' }); else if (L.length) L[L.length - 1].s += ch; }
    let n = 0;
    L.forEach((x, i) => {
      const p = L[i - 1];
      if (VOY.test(x.s)) n++;
      else if (x.l === 'ו' && x.s.indexOf(DAGESH) >= 0 && x.s.indexOf(CHVA) < 0) { if (!p || !VOY.test(p.s)) n++; }   /* chourouq */
      else if (x.s.indexOf(CHVA) >= 0 && i < L.length - 1 && (i === 0 || p.s.indexOf(CHVA) >= 0 || (x.s.indexOf(DAGESH) >= 0 && VOY.test(p.s) && 'בגדכפת'.indexOf(x.l) < 0))) n++;
    });
    return n;
  }
  /* Secondes à ×1 pour lire un texte une fois, gardées en mémoire (le lecteur les redemande à chaque image) */
  const memoSec = new Map();
  function baseSec(text) {
    const s = String(text || ''); let r = memoSec.get(s); if (r !== undefined) return r;
    let syl = 0, pause = 0, vocalise = false, mots = 0;
    for (const m of s.split(/\s+/)) {
      if (!LETTRE.test(m)) continue; mots++;
      for (const part of m.split('־')) { const n = syllabesMot(part); syl += n; if (n) vocalise = true; }
      let w = 0; for (const ch of m) if (PAUSE[ch] > w) w = PAUSE[ch]; pause += w;
      if (m.indexOf('׀') >= 0) pause += PAUSE_PASEQ;
    }
    if (!vocalise) syl = Math.round((s.match(/[א-ת]/g) || []).length * SYL_LETTRE);
    if (!/[֑-֮]/.test(s)) pause = mots * PAUSE_MOT;
    if (/[׃:]\s*$/.test(s)) pause += PAUSE_SOF;
    r = syl / SYL + pause;
    if (memoSec.size > 20000) memoSec.clear(); memoSec.set(s, r);
    return r;
  }
  const speedIndex = () => { const i = get('spd'); return (i === undefined || i === null || !SPEEDS[i]) ? SPEED0 : i; };
  const targumFactor = () => { const t = get('tf'); return (t === undefined || t === null) ? 0.8 : t; };
  /* Secondes pour lire un texte une fois, à la vitesse choisie (au moins une seconde) */
  const readSec = (text, isTargum) => Math.max(1, baseSec(text) / (SPEEDS[speedIndex()] * (isTargum ? targumFactor() : 1)));
  /* Secondes pour une alya : chaque verset deux fois, puis son Targoum (ou ce qui le remplace quand Onkelos ne traduit pas) */
  function alyaSec(a) {
    if (!a || !a.v) return ((a && a.count) || 0) * (2 * SEC_VERSET_TORAH + SEC_VERSET_TARGOUM / targumFactor()) / SPEEDS[speedIndex()];
    const nt = get('nt') || 'deux'; let s = 0;
    a.v.forEach(v => { s += 2 * readSec(v.he);
      if (!v.nt) { s += readSec(v.onk, true); return; }
      const yer = nt !== 'trois' && v.yer; if (nt !== 'yer' || !yer) s += readSec(v.he); if (yer) s += readSec(v.yer, true); });
    return s;
  }
  const toMin = (sec) => Math.max(1, Math.round(sec / 60));
  /* Tant que le texte n'est pas chargé : un verset moyen, en syllabes et en secondes de pause (une lecture, à ×1),
     mesuré sur toute la Torah (5 847 versets), Onkelos, et les Prophètes et Meguilot embarqués (3 641 versets) */
  const SEC_VERSET_TORAH = 32.4 / SYL + 2.27, SEC_VERSET_TARGOUM = 33.8 / SYL + 2.26, SEC_VERSET_NAVI = 34.9 / SYL + 2.37;
  /* Un passage lu une fois (Haftara, Meguila) : sur son texte, sinon sur son nombre de versets */
  const onceMin = (blocks, count) => toMin(blocks ? blocks.reduce((a, b) => a + readSec(b.text), 0) : count * SEC_VERSET_NAVI / SPEEDS[speedIndex()]);
  function haftaraMin(W) { const h = W && W.haftara; return h ? onceMin(haftaraBlocks(W), h.count) : 0; }
  window.SM_SPEEDS = SPEEDS;
  window.SM_SPEED_INDEX = speedIndex;
  window.SM_TEXT_SEC = baseSec;   /* secondes à ×1 pour lire un texte une fois (tests, étalonnage) */
  window.SM_SYLLABES = (t) => String(t || '').split(/[\s\u05BE]+/).reduce((n, m) => n + syllabesMot(m), 0);
  window.SM_SYL = SYL;
  window.SM_BLOCK_SEC = (b) => readSec(b.text, b.kind === 'targum');   /* durée d'un bloc du lecteur */

  const sessionAt = (n) => { const from = Math.min(6, n); return sessions().find(x => from >= x.from && from <= x.to) || { from, to: 6, day: 6 }; };
  const rangeMin = (w, from, to) => w && w.alyot ? toMin(w.alyot.slice(from, to + 1).reduce((a, x) => a + alyaSec(x), 0)) : 0;
  /* Jour dans la semaine de lecture : 0 = dimanche … 6 = Shabbat ; −1 le samedi soir, une fois le Shabbat précédent sorti */
  function dayInWeek(s) {
    const today = localISO(s.t, s.c.tz); if (!s.cur) return dow(today);
    return Math.round((Date.parse(today + 'T12:00:00Z') - Date.parse(addDays(s.cur.shabbatISO, -6) + 'T12:00:00Z')) / 864e5);
  }
  /* Prochaine séance de la semaine en cours, et nombre d'alyot en retard sur le rythme choisi */
  window.SM_PLAN = function () {
    const s = state(), n = progN(s.cur), rh = get('rh') || 0, d = dayInWeek(s), cur = sessionAt(n);
    const special = !!(s.cur && s.cur.special);   /* Vezot Haberakha : l'échéance est Sim'hat Torah, pas de jour fixé par alya */
    const due = (rh === 3 || special) ? 0 : sessions().filter(x => x.day < d).reduce((a, x) => Math.max(a, x.to + 1), 0);
    /* dueToday : la dernière Alya à avoir lue ce soir, selon le rythme (pour enchaîner le retard) */
    const dueToday = (rh === 3 || special) ? cur.to : sessions().filter(x => x.day <= d).reduce((a, x) => Math.max(a, x.to), cur.to);
    return { rh, special, dueToday, sessions: rh === 3 ? [] : sessions(), from: Math.min(6, n), to: cur.to, day: cur.day, today: special ? -1 : d, late: n >= 7 ? 0 : Math.max(0, due - n), done: n >= 7, min: rangeMin(s.cur, Math.min(6, n), cur.to), names: [0, 1, 2, 3, 4, 5, 6].map(AN) };
  };

  /* Année en cours (depuis le dernier Sim'hat Torah) : parachiyot vraiment terminées, commencées, et celle(s) de la semaine */
  window.SM_YEAR = function () {
    const s = state(), stPrev = simhatTorah(addDays(localISO(s.t, s.c.tz), -1), -1, isIL());
    let year = ''; try { if (hebY && stPrev) year = hebY.formatToParts(new Date(stPrev + 'T12:00:00Z')).find(x => x.type === 'year').value; } catch (e) {}
    const p = progAll(), done = {}, part = {};
    Object.keys(p).forEach(iso => { if (stPrev && iso <= stPrev) return;
      idxOf(p[iso]).forEach(i => { if (p[iso].n >= 7) done[i] = 1; else if (p[iso].n > 0) part[i] = Math.max(part[i] || 0, p[iso].n); }); });
    Object.keys(done).forEach(i => { delete part[i]; });
    return { year, done, part, cur: s.cur ? idxOf(s.cur) : [], count: Object.keys(done).length };
  };

  window.SM_G = function () {
    const s = state(), c = s.c, w = s.cur || FALLBACK, R = weekFor(get('par')) || w, al = R.alyot || null, i = alyaIndex();
    if (s.cur) touch(s.cur);
    const nRead = progN(R);
    const T = window.SM_TR(), F = window.SM_FMT, nx = nRead < 7 && al ? sessionAt(nRead) : null, nf = Math.min(6, nRead);
    const d = new Date(s.t), todayIso = localISO(s.t, c.tz);
    const out = { parasha: pn(w), parashaHe: window.SM_HEB(pn(w), w.parashaHe), parashaRef: pref(w), readParasha: pn(R), readIso: R.shabbatISO || '',
      date: cap(window.SM_DATE(s.t, { weekday: 'long', day: 'numeric', month: 'long' }, c.tz)), alyaName: AN(i) || AN(0),
      afterText: !nx ? T.nextNone : nx.to > nf ? F(T.nextRange, { a: AN(nf), b: AN(nx.to), min: rangeMin(R, nf, nx.to) }) : F(T.nextOne, { name: AN(nf), min: rangeMin(R, nf, nf) }), cityName: window.SM_CITY_NAME(c), place: isIL() ? T.israel : T.diaspora };
    out.allReadLine = F(T.allRead, { parasha: out.parasha });
    out.rite = riteName(rite());
    /* Haftara de la semaine, selon le rite : lue une fois, sans Targoum, hors des 7 alyot */
    const hf = s.cur && s.cur.haftara && s.cur.haftara.parts.length ? s.cur.haftara : null;
    out.hasHaftara = !!hf;
    out.haftara = hf ? { ref: hf.ref, rite: hf.rite, min: hf.min, done: progH(s.cur), todo: !progH(s.cur), href: 'V2-Lecteur.dc.html?par=0&alya=' + HAFT,
      reason: hf.reasons.join(' · '), hasReason: hf.reasons.length > 0, extra: hf.extraRef, hasExtra: hf.extra.length > 0 } : null;
    if (hf) { const cx = contexte(hf); out.haftara.contexte = cx || []; out.haftara.hasContexte = !!cx; }
    /* Vézot haBérakha : le jour de Hochaana Rabba, on la lit (Halakhot 68, 74 et 75) */
    out.hochaana = !!(s.cur && s.cur.special && progN(s.cur) < 7 && hochaanaRabba());
    out.meguila = window.SM_MEGUILA(); out.hasMeguila = !!out.meguila;
    /* Dans le lecteur : la Haftara ou la Meguila prennent la place de l'alya */
    const ML = meguilaLue();
    if (ML) { out.alyaName = T.meguila; out.readParasha = ML.name; out.doneTitle = F(T.doneMeg, { name: ML.name }); out.afterText = T.megRead; }
    else if (i === HAFT) { out.alyaName = T.haftara; out.doneTitle = T.doneHaftara; out.afterText = T.haftaraRead + ' ' + out.afterText; }
    /* Allumage et compte à rebours */
    if (s.cur) {
      const cl = candle(s.cur.shabbatISO, c), left = cl - s.t, n = progN(s.cur);
      out.candle = hhmm(cl, c.tz);
      if (s.cur.special) {   /* Vezot Haberakha : à finir avant Sim'hat Torah, qui commence la veille au soir */
        const eve = addDays(s.cur.shabbatISO, -1), start = sunset(eve, c), l2 = start - s.t;
        out.candleLine = F(T.stStarts, { date: dayLabel(eve), time: hhmm(start, c.tz), city: window.SM_CITY_NAME(c) });
        out.candleNote = out.candleLine;
        out.countdown = l2 > 0 ? F(T.stIn, { dur: inDur(l2) }) : T.stNow;
        out.goal = n >= 7 ? T.doneAll : l2 > 0 ? T.goalBeforeST : T.goalSTLast;
        out.friday = false;
        out.deadline = { cap: T.stCap, when: window.SM_WEEKDAY(dow(eve), 'short') + ' ' + hhmm(start, c.tz), rel: l2 > 0 ? F(T.inRel, { dur: inDur(l2) }) : T.stNow };
      } else {
        out.candleLine = F(left > 0 ? T.candleFri : T.candle, { time: out.candle, city: window.SM_CITY_NAME(c), min: c.off });
        out.candleNote = F(T.candleNote, { city: window.SM_CITY_NAME(c), min: c.off });
        out.countdown = left > 0 ? F(T.shabbatIn, { dur: inDur(left) }) : T.shabbatShalom;
        out.goal = n >= 7 ? T.doneAll : left > 0 ? T.goalBefore : T.goalShabbat;
        out.friday = left > 0 && left < 30 * 3600e3 && dow(todayIso) === 5 && n < 7;
        out.deadline = { cap: T.candleCap, when: window.SM_WEEKDAY(dow(addDays(s.cur.shabbatISO, -1)), 'short') + ' ' + out.candle, rel: left > 0 ? F(T.inRel, { dur: inDur(left) }) : T.shabbatShalom };
      }
    } else { out.candleLine = out.candleNote = T.candleNoData; out.countdown = ''; out.goal = ''; out.friday = false; out.deadline = { cap: '', when: '', rel: '' }; }
    /* Rattrapage de la semaine passée : jusqu'à mardi soir */
    out.prev = null;
    const P = s.W[s.ci - 1];
    if (P && !P.special && progN(P) < 7 && progAll()[P.shabbatISO]) {
      const end = tuesdayEnd(P.shabbatISO, c);
      if (s.t < end && s.t > shabbatEnd(P.shabbatISO, c)) { const n = progN(P);
        out.prev = { name: pn(P), n, left: 7 - n, title: F(T.prevUntil, { time: hhmm(end, c.tz) }), line: F(T.prevLine, { n, left: 7 - n }), href: 'V2-Lecteur.dc.html?par=' + P.shabbatISO + '&alya=' + Math.min(6, n), canRead: !!P.alyot }; }
    }
    out.hasPrev = !!out.prev;
    /* Carnet : semaines non terminées, à compléter avant Sim'hat Torah */
    const st = simhatTorah(todayIso, 1, isIL()), stPrev = simhatTorah(addDays(todayIso, -1), -1, isIL());
    const p = progAll(); const avail = {}; weeks().forEach(x => avail[x.shabbatISO] = x);
    out.carnet = Object.keys(p).sort().filter(iso => p[iso].n < 7 && (!s.cur || iso < s.cur.shabbatISO) && (!out.prev || iso !== P.shabbatISO) && (!stPrev || iso > stPrev))
      .map(iso => ({ name: pn(p[iso]), n: p[iso].n, label: F(T.nOf7, { n: p[iso].n }), bar: 'display: block; height: 100%; border-radius: 3px; background: var(--accent-line); width: ' + Math.round(p[iso].n / 7 * 100) + '%', href: avail[iso] && avail[iso].alyot ? 'V2-Lecteur.dc.html?par=' + iso + '&alya=' + Math.min(6, p[iso].n) : '', canRead: !!(avail[iso] && avail[iso].alyot) }));
    out.hasCarnet = out.carnet.length > 0;
    out.stLabel = st ? F(T.completeBeforeST, { date: dayLabel(st, 1) }) : T.completeBeforeST0;
    /* Série : semaines terminées d'affilée */
    let streak = 0; const isos = Object.keys(p).sort().reverse();
    for (const iso of isos) { if (s.cur && iso === s.cur.shabbatISO && p[iso].n < 7) continue; if (p[iso].n >= 7) streak++; else break; }
    out.streak = streak;
    out.yearDone = window.SM_YEAR().count;
    const plan = window.SM_PLAN(); out.hasLate = !!s.cur && plan.late > 0; out.lateLine = plan.late === 1 ? T.late1 : F(T.lateN, { n: plan.late });
    return out;
  };

  /* ---------- Textes du lecteur ---------- */
  window.SM_BLOCKS = function () {
    if (get('alya') === MEG) { const m = meguilaLue(); return m ? meguilaBlocks(m) : null; }
    if (alyaIndex() >= HAFT) { const W = weekFor(get('par')); return W && W.haftara ? haftaraBlocks(W) : null; }
    const P = portion(); if (!P) return null;
    const al = P.W.alyot.slice(P.from, P.to + 1); if (!al.length || !al[0]) return null;
    const t = window.SM_TR(), ntMode = get('nt') || 'deux', order = get('order') || 0, out = [];
    /* Versets de la séance, dans l'ordre : al = numéro de l'alya, vi = rang du verset dans la séance */
    const V = []; al.forEach((a, k) => a.v.forEach(v => V.push({ v, al: P.from + k, vi: V.length + 1 })));
    const add = (x, kind, n, text, label) => out.push({ kind, n, ref: x.v.ref, text, al: x.al, aln: AN(x.al), vi: x.vi, label: label || '' });
    const mik = (x, n) => add(x, 'mikra', n, x.v.he);
    /* Réglage « ×1 » : l'hébreu n'est affiché qu'une fois, l'étiquette rappelle combien de fois le lire */
    const une = !!get('une');
    const tg = (x) => {   /* le Targoum du verset, ou ce qui le remplace quand Onkelos ne le traduit pas */
      if (!x.v.nt) { add(x, 'targum', 3, x.v.onk); return; }
      const yer = ntMode !== 'trois' && x.v.yer;
      if (ntMode !== 'yer' || !yer) add(x, 'mikra', 3, x.v.he, t.read3nt);
      if (yer) add(x, 'targum', 4, x.v.yer, t.yer);
    };
    if (order === 0) {
      if (une) { V.forEach(x => { const trois = x.v.nt && (ntMode !== 'yer' || !(ntMode !== 'trois' && x.v.yer)); add(x, 'mikra', 1, x.v.he, trois ? t.read3once : t.read2once);
        if (!x.v.nt) add(x, 'targum', 3, x.v.onk); else if (ntMode !== 'trois' && x.v.yer) add(x, 'targum', 4, x.v.yer, t.yer); }); return out; }
      V.forEach(x => { mik(x, 1); mik(x, 2); tg(x); }); return out;
    }
    /* Lectures groupées : chaque groupe est lu deux fois, puis vient son Targoum.
       1 = par paragraphe (jamais à cheval sur deux alyot) · 2 = par alya · 3 = toute la séance */
    let groups = [];
    if (order === 3) groups = [V];
    else if (order === 2) groups = al.map((a, k) => V.filter(x => x.al === P.from + k));
    else { let cur = []; V.forEach((x, i) => { cur.push(x); if (x.v.pb || i === V.length - 1 || V[i + 1].al !== x.al) { groups.push(cur); cur = []; } }); }
    groups.forEach(grp => { if (!grp.length) return;
      const a = grp[0], b = grp[grp.length - 1];
      const name = order === 1 ? (a.v.ref === b.v.ref ? a.v.ref : a.v.ref + ' – ' + b.v.ref) : a.al === b.al ? AN(a.al) : (a.al === 0 && b.al === 6) ? pn(P.W) : AN(a.al) + ' – ' + AN(b.al);
      [[1, t.read1], [2, t.read2]].forEach(pass => { const i = out.length; grp.forEach(x => mik(x, pass[0])); out[i].head = name + ' · ' + pass[1]; });
      const i = out.length; grp.forEach(tg); out[i].head = name + ' · ' + t.targum;
    });
    return out;
  };
  /* ---------- Rappels : liste des prochaines notifications, confiée à Android ---------- */
  /* Jours de fête où l'on n'écrit pas (Yom Tov) ; le second jour ne vaut qu'en diaspora */
  const YT = { Tishri: [1, 2, 10, 15, 22], Nisan: [15, 21], Sivan: [6] }, YT2 = { Tishri: [16, 23], Nisan: [16, 22], Sivan: [7] };
  function yomTov(iso, il) {
    if (!hebF) return false; const p = {}; hebF.formatToParts(new Date(iso + 'T12:00:00Z')).forEach(x => p[x.type] = x.value);
    return (YT[p.month] || []).indexOf(+p.day) >= 0 || (!il && (YT2[p.month] || []).indexOf(+p.day) >= 0);
  }
  const holy = (iso, il) => dow(iso) === 6 || yomTov(iso, il);
  /* Vrai si l'instant t tombe pendant Shabbat ou une fête, de l'allumage des bougies à la sortie des étoiles */
  function isRest(t, c) {
    const D = localISO(t, c.tz), h0 = holy(D, c.il), h1 = holy(addDays(D, 1), c.il);
    return (h0 && h1) || (h0 && t < sunset(D, c) + 42 * 60e3) || (h1 && t >= sunset(D, c) - c.off * 60e3);
  }
  window.SM_IS_REST = (t) => isRest(t === undefined ? now() : t, city());
  /* Pour les outils hors de l'app (messages de la chaîne WhatsApp, tools/make_channel.js) :
     nom, référence et numéros d'une semaine dans la langue courante ; et si une date est un jour de fête */
  window.SM_WEEK_INFO = (w) => ({ name: pn(w), ref: pref(w), idx: idxOf(w) });
  window.SM_WEEKS = () => weeks();
  window.SM_IS_YOMTOV = (iso) => yomTov(iso, isIL());
  /* Les rappels des 21 prochains jours : [{ at, title, text }].
     Un rappel par jour où une séance est prévue et pas encore lue (les séances en retard s'y ajoutent) ;
     en rythme libre, un rappel par jour tant que la paracha n'est pas finie. Rien pendant Shabbat et les fêtes.
     La liste est recalculée à chaque ouverture de l'app et à chaque alya lue. */
  window.SM_REMINDERS = function () {
    if (get('rem') === false) return [];
    const hm = String(get('remAt') || '07:30').split(':').map(Number); if (isNaN(hm[0])) return [];
    const s = state(), c = s.c, T = window.SM_TR(), F = window.SM_FMT, rh = get('rh') || 0, ss = sessions(), out = [], d0 = new Date(s.t);
    for (let k = 0; k < 21; k++) {
      /* L'heure choisie est celle du téléphone (pas celle de la ville, qui ne sert qu'aux horaires de Shabbat) */
      const t = new Date(d0.getFullYear(), d0.getMonth(), d0.getDate() + k, hm[0], hm[1] || 0, 0, 0).getTime(), D = localISO(t, c.tz);
      if (t <= s.t + 60e3 || isRest(t, c)) continue;
      const w = s.W.find(x => shabbatEnd(x.shabbatISO, c) > t);   /* la semaine de lecture à cet instant */
      if (!w) { out.push({ at: t, title: 'Shnayim Mikra', text: T.remGeneric }); continue; }
      const n = progN(w); if (n >= 7) continue;
      const d = Math.round((Date.parse(D + 'T12:00:00Z') - Date.parse(addDays(w.shabbatISO, -6) + 'T12:00:00Z')) / 864e5);
      let to, late = 0;
      if (rh === 3 || w.special) to = Math.min(6, n);
      else { const due = ss.filter(x => x.day <= d); if (!due.length) continue;
        to = due.reduce((a, x) => Math.max(a, x.to), 0); if (n > to) continue;
        late = Math.max(0, ss.filter(x => x.day < d).reduce((a, x) => Math.max(a, x.to + 1), 0) - n); }
      const from = Math.min(6, n), name = from === to ? AN(from) : (from === 0 && to === 6) ? T.wholeParasha : AN(from) + ' – ' + AN(to);
      const text = !w.alyot ? T.remGeneric : F(T.remMin, { min: rangeMin(w, from, to) }) + (late === 1 ? T.remLate1 : late > 1 ? F(T.remLateN, { n: late }) : '');
      out.push({ at: t, title: pn(w) + ' — ' + name, text });
    }
    return out;
  };
  let remTimer = 0;
  window.SM_SYNC_REMINDERS = function () {
    clearTimeout(remTimer);
    remTimer = setTimeout(function () { try { if (window.SMAndroid && SMAndroid.reminders) SMAndroid.reminders(JSON.stringify(window.SM_REMINDERS())); } catch (e) {} }, 400);
  };

  /* Les 3 prochaines parachiyot */
  window.SM_NEXT = function () {
    const s = state(); const list = s.W.slice(s.ci + 1, s.ci + 4);
    const T = window.SM_TR();
    return list.map((w, k) => ({ name: pn(w), heb: window.SM_HEB(pn(w), w.parashaHe), ref: pref(w), when: window.SM_FMT(w.special ? T.stDate : T.shabbatDate, { date: window.SM_DATE(noon(w.shabbatISO), { day: 'numeric', month: 'long' }) }),
      href: w.alyot ? 'V2-Lecteur.dc.html?par=' + (k + 1) + '&alya=0' : '#', canRead: !!w.alyot }));
  };

  /* ---------- Impression : ce qu'il reste (ou toute la paracha) ---------- */
  window.SM_PRINT_INFO = function (all) {
    const w = state().cur; if (!w || !w.alyot || !ready(w, false)) return null; const from = all ? 0 : Math.min(6, progN(w));
    const al = w.alyot.slice(from); const chars = al.reduce((a, x) => a + x.v.reduce((b, v) => b + v.he.length + (v.onk || '').length, 0), 0);
    const hb = haftaraBlocks(w), hchars = hb ? hb.reduce((a, b) => a + b.text.length, 0) : 0;
    return { from, names: al.map((a, k) => AN(from + k)), range: al.length > 1 ? AN(from) + ' – ' + AN(6) : AN(from), first: AN(from) + ' · ' + al[0].v[0].ref,
      min: rangeMin(w, from, 6) + (hb ? haftaraMin(w) : 0), pages: Math.max(1, Math.ceil((chars + hchars) / 3400)), count: al.length, haftara: hb ? w.haftara.ref : '' };
  };
  const esc = (s) => String(s || '').replace(/[&<>]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[ch]);
  window.SM_PRINT = function (all) {
    const w = state().cur; const info = window.SM_PRINT_INFO(all); if (!info) return false;
    const ntMode = get('nt') || 'deux', T = window.SM_TR();
    let h = '<header><span>' + esc(pn(w)) + ' · ' + esc(info.range) + '</span><span lang="he" dir="rtl">' + esc(window.SM_HEB(pn(w), w.parashaHe)) + '</span></header>' +
      '<p class="how">' + esc(T.printHow) + '</p>';
    w.alyot.slice(info.from).forEach((a, k) => {
      h += '<h2><span>' + esc(AN(info.from + k)) + ' · ' + esc(a.verses) + '</span><span lang="he" dir="rtl">' + esc(window.SM_HEB(AN(info.from + k), a.heb)) + '</span></h2>';
      a.v.forEach(v => {
        h += '<div class="pv"><p class="he" dir="rtl" lang="he"><b>' + esc(v.ref) + '</b> ' + esc(v.he) + (v.nt ? ' ✱' : '') + '</p>';
        if (!v.nt) h += '<p class="tg" dir="rtl" lang="arc">' + esc(v.onk) + '</p>';
        else if (v.yer && ntMode !== 'trois') h += '<p class="tg" dir="rtl" lang="arc"><i>' + esc(T.yer) + '</i> · ' + esc(v.yer) + '</p>';
        h += '</div>';
      });
    });
    /* La Haftara (et le Maftir d'un Chabbat spécial) : une fois, sans Targoum */
    const hb = haftaraBlocks(w);
    if (hb) {
      const hf = w.haftara; let label = null;
      h += '<p class="how">' + esc(window.SM_FMT(T.printHaftara, { rite: hf.rite })) + (hf.reasons.length ? ' · ' + esc(hf.reasons.join(' · ')) : '') + '</p>';
      hb.forEach(b => {
        if (b.label !== label) { label = b.label; h += '<h2><span>' + esc(label) + ' · ' + esc(label === T.haftara ? hf.ref : hf.extraRef) + '</span><span lang="he" dir="rtl">' + (label === T.haftara ? 'הַפְטָרָה' : '') + '</span></h2>'; }
        h += '<div class="pv"><p class="he" dir="rtl" lang="he"><b>' + esc(b.ref) + '</b> ' + esc(b.text) + '</p></div>';
      });
    }
    let el = document.getElementById('print'); if (!el) { el = document.createElement('div'); el.id = 'print'; document.body.appendChild(el); }
    el.innerHTML = h; document.title = 'Shnayim Mikra — ' + pn(w);
    if (window.SMAndroid && SMAndroid.print) SMAndroid.print('Shnayim Mikra — ' + pn(w)); else window.print();
    return true;
  };

  /* ---------- La Haftara, son contexte, les Meguilot ---------- */
  /* Le contexte d'une Haftara (data/contexte_haftarot.json) : celui qui nomme son origine et son premier passage.
     Phrases en français (aussi pour le tounsi) ou en anglais (aussi pour l'hébreu et l'espagnol) ; chaque source avec son lien.
     Une phrase appelle ses sources par des notes ({a}, {b}… : la première, la deuxième source). */
  const LETTRES = 'abcdefghijklmnopqrstuvwxyz';
  function segments(texte) {
    const out = []; let m, i = 0; const re = /\{([a-z])\}/g;
    while ((m = re.exec(texte))) {
      const t = texte.slice(i, m.index); i = re.lastIndex;
      if (!t && out.length && out[out.length - 1].sup) out[out.length - 1].sup += ', ' + m[1]; else out.push({ t, sup: m[1] });
    }
    if (i < texte.length || !out.length) out.push({ t: texte.slice(i), sup: '' });
    return out;
  }
  function contexte(h) {
    const C = lue('contexte'); if (!C || !h || !h.premier) return null;
    const c = C.contextes.find(x => x.occasions.indexOf(h.origine) >= 0 && x.passages.indexOf(h.premier) >= 0); if (!c) return null;
    /* L'hébreu quand tout le contexte est traduit ; sinon l'anglais (hébreu, espagnol) ou le français. */
    const L = get('lang'), lg = L === 'he' && c.phrases.every(ph => ph.he) ? 'he' : ['en', 'es', 'he'].indexOf(L) >= 0 ? 'en' : 'fr';
    return c.phrases.map(ph => { const sg = segments(ph[lg]), notes = sg.some(g => g.sup);
      return { text: sg.map(g => g.t).join(''), segs: sg, notes, lang: lg, sources: ph.sources.map((s, k) => ({ ref: s.ref[lg] || s.ref.en, citation: s.citation || '', hasCitation: !!s.citation, note: notes ? LETTRES[k] : '',
        lien: s.genre === 'classique' ? 'https://www.sefaria.org/' + encodeURI(s.sefaria.replace(/ /g, '_')) + '?lang=he' : s.url })) }; });
  }
  /* La Haftara : le Maftir d'un Chabbat spécial s'il y en a un, puis la Haftara ; chaque verset une fois */
  function haftaraBlocks(W) {
    const out = [], h = W.haftara, T = window.SM_TR();
    for (const x of h.extra.map(e => [e, e.label]).concat(h.parts.map(e => [e, T.haftara]))) {
      const vs = versesOnce(x[0]); if (!vs) return null;
      vs.forEach(v => out.push({ kind: 'mikra', n: 1, ref: v.ref, text: v.he, label: x[1] }));
    }
    return out.length ? out : null;
  }

  /* Les cinq Meguilot (décisions du propriétaire, 02/12/2026) : pas d'écran à part, une carte sur l'accueil à leur date ;
     le texte entier en hébreu, une fois, comme la Haftara. Esther et Eikha le jour juif de leur lecture (dès le soir) ;
     Chir haChirim, Ruth et Kohélet, lues un Chabbat ou un Yom tov, dès la veille (le moteur : meguilaProposee).
     Dans le lecteur : par = la date de la lecture, alya = 8. Lue : sm.meg, { "date|livre": 1 }. */
  const MEG = 8, HAFT = 7;
  function megAll() { try { return JSON.parse(localStorage.getItem('sm.meg') || '{}'); } catch (e) { return {}; } }
  let memoMeg = null;
  function meguilaLe(date) {
    const d = lue('lecture'); if (!d || !L || !d.meguilot || typeof date !== 'string') return null;
    const o = options(), stamp = [date, o.enIsrael, o.mukafChoma, get('lang')].join('|');
    if (memoMeg && memoMeg.stamp === stamp) return memoMeg.m;
    const g = L.meguila(d, date, o); let m = null;
    if (g) {
      const parts = g.passages.map(x => ({ livre: x.livre, debut: x.debut, fin: x.fin, count: L.nombreVersets(x.debut, x.fin, d.longueurs[x.livre]) }));
      const count = parts.reduce((a, x) => a + x.count, 0);
      m = { date, livre: g.livre, cle: date + '|' + g.livre, name: nom(g.titre), he: g.titre.he, court: nom(d.livres[g.livre]), day: nom(g.jour), parts, count,
        chapitres: Object.keys(d.longueurs[g.livre]).length, get min() { return onceMin(meguilaBlocks(this), count); } };
    }
    memoMeg = { stamp, m }; return m;
  }
  function meguilaProposee() {
    const d = lue('lecture'); if (!d || !L || !d.meguilot) return null;
    const g = L.meguilaProposee(d, jourJuif(), options()); return g ? meguilaLe(g.date) : null;
  }
  /* La Meguila que le lecteur affiche (alya = 8), ou null */
  function meguilaLue() { return get('alya') === MEG ? meguilaLe(get('par')) : null; }
  function meguilaBlocks(m) {
    const out = [];
    for (const p of m.parts) { const vs = versesOnce(p); if (!vs) return null; vs.forEach(v => out.push({ kind: 'mikra', n: 1, ref: v.ref, text: v.he, label: m.court })); }
    return out.length ? out : null;
  }
  const megNeeds = (m) => m.parts.map(p => 'texte/' + fichier(p.livre)).filter((x, i, a) => a.indexOf(x) === i);
  /* La phrase de la carte : Esther (Choul'han Aroukh O.H. 687:1), Chir haChirim, Ruth et Kohélet (Rema O.H. 490:9),
     le verset redit à la fin d'Eikha et de Kohélet (Rachi sur Eikha 5:22). */
  function megNote(livre, T) {
    if (livre === 'Esther') return T.megEsther;
    if (livre === 'Lamentations') return T.megEikha + ' ' + T.megRedit;
    return T.megUsage + (livre === 'Ecclesiastes' ? ' ' + T.megRedit : '');
  }
  window.SM_MEGUILA = function () {
    const MG = meguilaProposee(); if (!MG) return null;
    const T = window.SM_TR(), F = window.SM_FMT, jj = jourJuif(), today = localISO(now(), city().tz), done = !!megAll()[MG.cle];
    const quand = MG.date !== jj ? dayLabel(MG.date) : jj !== today ? T.megTonight : T.megToday;
    return { name: MG.name, he: window.SM_HEB(MG.name, MG.he), note: megNote(MG.livre, T), when: MG.day + ' · ' + quand, done,
      label: done ? T.stRead : F(T.megSize, { c: MG.chapitres, v: MG.count, min: MG.min }), href: 'V2-Lecteur.dc.html?par=' + MG.date + '&alya=' + MEG };
  };

  /* ---------- Chargement du texte (embarqué) avant d'ouvrir un écran qui le lit ---------- */
  /* Ce qu'il faut charger pour lire une semaine : le texte et le Targoum de son livre, et les livres de la Haftara */
  function needs(w, haftara) {
    const n = {}; w.alyot.forEach(a => { n['texte/' + fichier(a.livre)] = 1; n['targoum/' + fichier(a.livre)] = 1; });
    if (haftara) w.haftara.parts.concat(w.haftara.extra).forEach(x => { n['texte/' + fichier(x.livre)] = 1; });
    return Object.keys(n);
  }
  const ready = (w, haftara) => needs(w, haftara).every(lue);
  const ensure = (w, haftara) => (ready(w, haftara) ? Promise.resolve() : Promise.all(needs(w, haftara).map(n => SM_DONNEES.charge(n))));
  /* null : rien à attendre ; sinon une promesse, tenue quand le texte de la semaine est chargé */
  window.SM_PREPARE = function (name) {
    if (!window.SM_DONNEES || !lue('lecture')) return null;
    if (name === 'lecteur' && get('alya') === MEG) { const m = meguilaLue(), n = m ? megNeeds(m).filter(x => !lue(x)) : []; return n.length ? Promise.all(n.map(x => SM_DONNEES.charge(x))) : null; }
    const w = name === 'lecteur' ? weekFor(get('par')) : name === 'imprimer' ? state().cur : null; if (!w) return null;
    const haftara = name === 'imprimer' || alyaIndex() >= HAFT;
    return ready(w, haftara) ? null : ensure(w, haftara);
  };
  window.SM_OK = () => !!(L && lue('lecture'));

  /* ---------- En arrière-plan : le texte de la semaine en cours, puis le Targoum Yerouchalmi (en ligne) ---------- */
  /* Le Targoum Yerouchalmi des versets sans Targoum vient de Sefaria quand le téléphone est en ligne, puis reste
     gardé (sm.yer). Hors ligne, ces versets se lisent trois fois ; Bamidbar 32:3 a le sien dans l'édition. */
  async function yerushalmi(w) {
    if (!window.SM_SEFARIA || navigator.onLine === false) return false;
    const c = yerCache(); let changed = false;
    for (const a of w.alyot) for (const v of (a.v || [])) {
      const full = a.livre + ' ' + v.ref; if (!v.nt || v.yer || full in c) continue;
      try { c[full] = await SM_SEFARIA.yerushalmi(full); changed = true; } catch (e) { break; }
    }
    if (changed) { try { localStorage.setItem('sm.yer', JSON.stringify(c)); } catch (e) {} memo = null; }
    return changed;
  }
  window.SM_REFRESH = async function () {
    const w = state().cur; if (!w || window.__smRefreshing) return; window.__smRefreshing = true;
    try {
      await ensure(w, true);
      /* Les durées se calculent sur le texte : les rappels aussi */
      if (window.SM_RERENDER) SM_RERENDER(); if (window.SM_SYNC_REMINDERS) SM_SYNC_REMINDERS();
      /* La Meguila proposée sur l'accueil : son texte, pour l'ouvrir sans attendre */
      const mg = meguilaProposee(), mq = mg ? megNeeds(mg).filter(x => !lue(x)) : [];
      if (mq.length) { await Promise.all(mq.map(x => SM_DONNEES.charge(x))); if (window.SM_RERENDER) SM_RERENDER(); }
      /* Le contexte des Haftarot : chargé une fois, puis affiché */
      if (!lue('contexte')) { try { await SM_DONNEES.charge('contexte'); if (window.SM_RERENDER) SM_RERENDER(); } catch (e) { /* absent de cette copie */ } }
      if (await yerushalmi(w)) { if (window.SM_RERENDER) SM_RERENDER(); }
    }
    catch (e) { /* données absentes : l'accueil le dit */ }
    finally { window.__smRefreshing = false; }
  };
  /* Les anciens textes téléchargés de Sefaria (versions d'avant le texte embarqué) ne servent plus */
  try { localStorage.removeItem('sm.text.israel'); localStorage.removeItem('sm.text.diaspora'); } catch (e) {}
})();
