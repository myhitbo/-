/* Shnayim Mikra — le Targoum Yerouchalmi des versets sans Targoum Onkelos (« Réouven, Chimon… »), pris sur
   Sefaria quand le téléphone est en ligne ; et les noms des Parachiyot (EN, FR). Tout le reste du texte est embarqué (web/data/) : sans réseau,
   ces versets se lisent simplement trois fois. Appelé par SM_REFRESH (web/globals.js), puis gardé (sm.yer). */
(function (root) {
  const API = 'https://www.sefaria.org/api';
  /* Les noms des 54 Parachiyot : anglais de Sefaria (EN) et français de l'interface (FR, i18n.js : SM_PARASHA) */
  const EN = ["Bereshit","Noach","Lech-Lecha","Vayera","Chayei Sara","Toldot","Vayetzei","Vayishlach","Vayeshev","Miketz","Vayigash","Vayechi",
    "Shemot","Vaera","Bo","Beshalach","Yitro","Mishpatim","Terumah","Tetzaveh","Ki Tisa","Vayakhel","Pekudei",
    "Vayikra","Tzav","Shmini","Tazria","Metzora","Achrei Mot","Kedoshim","Emor","Behar","Bechukotai",
    "Bamidbar","Nasso","Beha'alotcha","Sh'lach","Korach","Chukat","Balak","Pinchas","Matot","Masei",
    "Devarim","Vaetchanan","Eikev","Re'eh","Shoftim","Ki Teitzei","Ki Tavo","Nitzavim","Vayeilech","Ha'Azinu","V'Zot HaBerachah"];
  const FR = ["Béréchit","Noa'h","Lekh Lekha","Vayéra","'Hayé Sarah","Toledot","Vayétsé","Vayichla'h","Vayéchev","Mikets","Vayigach","Vayé'hi",
    "Chemot","Vaéra","Bo","Bechala'h","Yitro","Michpatim","Terouma","Tetsavé","Ki Tissa","Vayakhel","Pekoudé",
    "Vayikra","Tsav","Chemini","Tazria","Metsora","A'harei Mot","Kedochim","Emor","Behar","Be'houkotaï",
    "Bamidbar","Nasso","Behaalotekha","Chela'h","Kora'h","'Houkat","Balak","Pin'has","Matot","Massé'i",
    "Devarim","Vaet'hanan","Ekev","Reé","Choftim","Ki Tetsé","Ki Tavo","Nitsavim","Vayélekh","Haazinou","Vezot Haberakha"];
  /* « Targum Jerusalem » (fragments) d'abord, sinon « Targum Jonathan » */
  const TITRES = ['Targum Jerusalem, ', 'Targum Jonathan on '];
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
  let last = 0;
  /* Requêtes espacées (~0,4 s) et nouvelles tentatives si Sefaria répond 429 ou 5xx ; null si le texte n'existe pas */
  async function get(path, params) {
    const q = '?' + Object.keys(params).map(k => k + '=' + encodeURIComponent(params[k])).join('&');
    for (let k = 0; ; k++) {
      const wait = last + 400 - Date.now(); if (wait > 0) await sleep(wait); last = Date.now();
      const r = await fetch(API + path + q, { headers: { Accept: 'application/json' } });
      if (r.ok) return r.json();
      if ((r.status === 429 || r.status >= 500) && k < 4) { const ra = +(r.headers.get('retry-after') || 0); await sleep(Math.max(ra * 1000, 2000 * Math.pow(2, k))); continue; }
      if (r.status >= 400 && r.status < 500 && r.status !== 429) return null;
      throw new Error('HTTP ' + r.status + ' ' + path);
    }
  }
  function clean(s) {
    s = String(s || '').replace(/<[^>]+>/g, '');
    s = s.replace(/&nbsp;/g, ' ').replace(/&thinsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n));
    return s.replace(/\s*\{[פס]\}\s*/g, ' ').replace(/\s+/g, ' ').trim();
  }
  /* « Genesis 46:23 » → le Targoum Yerouchalmi du verset, ou '' si Sefaria ne l'a pas. Lève une erreur hors ligne. */
  async function yerushalmi(fullRef) {
    for (const t of TITRES) {
      const d = await get('/texts/' + encodeURIComponent((t + fullRef).replace(/ /g, '_')), { context: 0, commentary: 0, pad: 0 });
      const he = d && (Array.isArray(d.he) ? d.he.flat().join(' ') : d.he); const txt = clean(he);
      if (txt) return txt;
    }
    return '';
  }
  const API_OBJ = { yerushalmi, EN, FR };
  if (typeof module !== 'undefined' && module.exports) module.exports = API_OBJ; else root.SM_SEFARIA = API_OBJ;
})(typeof window !== 'undefined' ? window : globalThis);
