/* Shnayim Mikra — les écrans ajoutés à ceux des maquettes (screens.js) : le recueil des halakhot.
   Même moteur d'écrans (runtime.js) : un gabarit, une classe, les quatre apparences. */
(function () {
const THEMES = {"clair": {"--bg": "#F6F2EC", "--bg2": "#FFFFFF", "--text": "#1C1A17", "--soft": "#6B645A", "--line": "#E2D9CB", "--line2": "#CFC4B3", "--accent": "#A24E14", "--accent-line": "#E07B39", "--pill": "#1C1A17", "--on-pill": "#F6F2EC", "--hl": "#FBE4D2", "--glass": "rgba(255,255,255,0.66)", "--glass-b": "rgba(255,255,255,0.9)", "--blob1": "#FFC6A0", "--blob2": "#FFE6AE", "--blobop": "0.75", "--shadow": "0 10px 30px -12px rgba(60,40,20,0.25)"}, "sombre": {"--bg": "#1A1916", "--bg2": "#24221E", "--text": "#EDE7DB", "--soft": "#A59D90", "--line": "rgba(237,231,219,0.12)", "--line2": "rgba(237,231,219,0.28)", "--accent": "#E3B577", "--accent-line": "#D9A35B", "--pill": "#EDE7DB", "--on-pill": "#1A1916", "--hl": "rgba(217,163,91,0.15)", "--glass": "rgba(44,41,36,0.72)", "--glass-b": "rgba(255,255,255,0.08)", "--blob1": "#6A4E2A", "--blob2": "#3F3524", "--blobop": "0.55", "--shadow": "0 10px 30px -10px rgba(0,0,0,0.6)"}, "texte": {"--bg": "#F1E7D0", "--bg2": "#F7EFDC", "--text": "#2E241A", "--soft": "#67533D", "--line": "#DCCBA6", "--line2": "#C9B48A", "--accent": "#7A4B12", "--accent-line": "#A86A2A", "--pill": "#2E241A", "--on-pill": "#F1E7D0", "--hl": "#E8D8B4", "--glass": "rgba(247,239,220,0.86)", "--glass-b": "#E3D3AE", "--blob1": "transparent", "--blob2": "transparent", "--blobop": "0", "--shadow": "0 10px 30px -14px rgba(60,40,10,0.3)"}, "parchemin": {"--bg": "#EFE2C4", "--bg2": "#F7EEDA", "--text": "#2A2119", "--soft": "#5E4E3C", "--line": "#D3BE95", "--line2": "#BFA273", "--accent": "#7A520C", "--accent-line": "#A67B26", "--pill": "#2A2119", "--on-pill": "#F1DFA9", "--hl": "rgba(214,170,80,0.22)", "--glass": "rgba(250,243,226,0.62)", "--glass-b": "#CDB27E", "--blob1": "transparent", "--blob2": "transparent", "--blobop": "0", "--shadow": "0 10px 26px -14px rgba(70,45,10,0.45)"}};
function rootVars(mode) { const t = THEMES[mode] || THEMES.clair; return Object.keys(t).map(k => k + ': ' + t[k]).join('; '); }

/* Le texte d'une halakha ne porte que <b>, <small> et <br> (test/chnayim-mikra.test.mjs) : rendu sans innerHTML. */
function riche(el, html) {
  el.textContent = ''; let cur = el;
  String(html || '').split(/(<\/?(?:b|small)>|<br>)/).forEach(tok => {
    if (!tok) return;
    if (tok === '<br>') { el.appendChild(document.createElement('br')); cur = el; }
    else if (tok === '<b>' || tok === '<small>') { const n = document.createElement(tok === '<b>' ? 'b' : 'small'); if (tok === '<small>') n.style.cssText = 'font-size: 0.82em; color: var(--soft)'; cur.appendChild(n); cur = n; }
    else if (tok === '</b>' || tok === '</small>') { cur = cur.parentNode && cur !== el ? cur.parentNode : el; }
    else cur.appendChild(document.createTextNode(tok));
  });
}

/* ---------- Halakhot de Chnayim mikra ---------- */
const T = {
  fr: { back: 'Retour', cap: 'Halakhot', title: 'Les lois de Chnayim mikra', draft: 'Chaque citation a été relue à sa source. Le texte de chaque halakha a ensuite été relu contre ses sources par une seconde relecture automatique (26/11/2026). Il n’a pas été relu par un rav.',
    rav: 'Ce recueil ne tranche rien : chaque question pratique se pose à un rav.', filter: 'Rite', mine: 'Mon rite', all: 'Tous les rites', n: 'halakhot', src: 'Sources en hébreu', hide: 'Masquer les sources', wait: 'Chargement…',
    more: 'Lire la suite', less: 'Réduire', lic: 'Sources et licences', chapters: 'Chapitres', refs: 'Références',
    rites: { edot: 'Edot hamizra’h', sefard: 'Sfard', ashkenaz: 'Ashkenaz', habad: '’Habad' } },
  en: { back: 'Back', cap: 'Halacha', title: 'The laws of Shnayim mikra', draft: 'Every quotation was re-read at its source. The text of each law was then checked against its sources by a second automatic review (26 Nov 2026). It has not been reviewed by a rabbi.',
    rav: 'This collection decides nothing: for a practical question, ask a rabbi.', filter: 'Rite', mine: 'My rite', all: 'All rites', n: 'laws', src: 'Hebrew sources', hide: 'Hide sources', wait: 'Loading…',
    more: 'Read more', less: 'Show less', lic: 'Sources and licences', chapters: 'Chapters', refs: 'References',
    rites: { edot: 'Edot HaMizrach', sefard: 'Sfard', ashkenaz: 'Ashkenaz', habad: 'Chabad' } },
  he: { back: 'חזרה', cap: 'הלכה', title: 'הלכות שנים מקרא ואחד תרגום', draft: 'כל ציטוט נבדק מול מקורו. לאחר מכן נבדק נוסח כל הלכה מול מקורותיה בבדיקה ממוחשבת שנייה (ט״ז בכסלו תשפ״ז). הנוסח לא עבר הגהת רב.',
    rav: 'אין כאן הכרעה: כל שאלה למעשה תישאל לרב.', filter: 'נוסח', mine: 'הנוסח שלי', all: 'כל העדות', n: 'הלכות', src: 'המקורות', hide: 'הסתר מקורות', wait: 'טוען…',
    more: 'להמשך', less: 'לקצר', lic: 'מקורות ורישיונות', chapters: 'פרקים', refs: 'מראי מקומות',
    rites: { edot: 'עדות המזרח', sefard: 'ספרד', ashkenaz: 'אשכנז', habad: 'חב״ד' } }
};
/* Langue du texte : français (aussi pour le tunisien et le marocain), anglais (aussi pour l'espagnol), ou l'hébreu seul */
const LANGUE = { fr: 'fr', tn: 'fr', ma: 'fr', en: 'en', es: 'en', he: 'he' };

/* --- Le texte du livre, découpé pour l'affichage. Rien n'est réécrit : les mêmes mots, rangés autrement. --- */

/* Une halakha en français ou en anglais : <b>n</b> [<small>[rite]</small>] corps <small>[références]</small>. */
function decoupe(html) {
  let s = String(html || ''), num = '', rite = '', refs = [];
  let m = s.match(/^<b>([^<]*)<\/b>\s*/); if (m) { num = m[1]; s = s.slice(m[0].length); }
  m = s.match(/^<small>\[([^\]]*)\]<\/small>\s*/); if (m) { rite = m[1]; s = s.slice(m[0].length); }
  m = s.match(/\s*<small>\[([^\]]*)\]<\/small>\s*$/); if (m) { refs = m[1].split(/\s*;\s*/).map(x => x.trim()).filter(Boolean); s = s.slice(0, m.index); }
  return { num, rite, corps: s, refs };
}
/* Une courte phrase en tête (« Ongles et mikvé. », « Pourquoi cette lecture ? ») sert de titre ; le reste est le corps. */
function titre(corps) {
  const m = corps.match(/^([^.?!<]{3,90}?)(\s?\?|\.)\s+(?=\S)/); if (!m) return null;
  const t = m[1].trim(), question = m[2].trim() === '?', reste = corps.slice(m[0].length);
  if (question ? t.length > 84 : (t.length > 48 || /[(:;«“"]/.test(t))) return null;
  if (reste.length < 60 || /^(Mais|Et|But|And)\s/.test(reste)) return null;
  return { titre: t + (question ? m[2] : ''), reste };
}
/* Une référence en hébreu peut finir par une adresse ou une date en lettres latines : chaque morceau garde son sens d'écriture. */
const LATIN = /([A-Za-z0-9][A-Za-z0-9-]*(?:\.[A-Za-z0-9-]+)+(?:\/[^\s,)]*)?(?:\s\(HalachaID=\d+\))?)/;
const EST_LATIN = /^[A-Za-z0-9][A-Za-z0-9-]*(?:\.[A-Za-z0-9-]+)+/;
function morceaux(ref) {
  return String(ref || '').split(LATIN).filter(x => x !== '' && x !== undefined).map(x => EST_LATIN.test(x)
    ? { t: x, dir: 'ltr', style: 'unicode-bidi: isolate; overflow-wrap: anywhere; font-family: Inter, sans-serif; font-size: 0.92em' }
    : { t: x, dir: 'rtl', style: 'unicode-bidi: isolate' });
}
/* L'hébreu d'une halakha : ses citations, séparées par <br>, chacune suivie de sa référence dans <small>(…)</small>. */
function citations(t) {
  const s = String(t || '').replace(/^<b>[^<]*<\/b>\s*/, '').replace(/^<small>\[[^\]]*\]<\/small>\s*/, '');
  return s.split('<br>').map(l => { const m = l.match(/^([\s\S]*?)\s*<small>\(([\s\S]*)\)<\/small>\s*$/); const cite = (m ? m[1] : l).trim(), ref = m ? m[2] : '';
    return { cite, hasCite: !!cite, hasRef: !!ref, parts: morceaux(ref) }; }).filter(x => x.hasCite || x.hasRef);
}
/* L'introduction : <b>titre</b> présentation, légende des rites, mise en garde <br><small>sources et licences</small>. */
function introduction(html) {
  let s = String(html || '').replace(/^<b>[^<]*<\/b>\s*/, '');
  const i = s.indexOf('<br>'); let corps = (i < 0 ? s : s.slice(0, i)).trim();
  const sources = i < 0 ? '' : s.slice(i + 4).replace(/^\s*<small>/, '').replace(/<\/small>\s*$/, '');
  let garde = ''; const k = corps.lastIndexOf('. ');
  if (k > 0 && corps.length - k < 140) { garde = corps.slice(k + 2).trim(); corps = corps.slice(0, k + 1); }
  const j = corps.indexOf('<small>'); const pres = (j < 0 ? corps : corps.slice(0, j)).trim(), legende = j < 0 ? '' : corps.slice(j).trim();
  return { pres, legende, garde, sources };
}
/* Tout ce qu'un article montre, dans la langue voulue. */
function vue(h, L) {
  const plus = h.plus ? { titre: h.plus.titre[L], texte: L === 'he' ? '' : h.plus[L], blocs: citations(h.plus.t) } : null;
  if (L === 'he') { const m = String(h.t || '').match(/^<b>([^<]*)<\/b>(?:\s*<small>\[([^\]]*)\]<\/small>)?/);
    return { num: m ? m[1] : '', rite: (m && m[2]) || '', titre: '', corps: '', refs: [], blocs: citations(h.t), plus }; }
  const d = decoupe(h[L]), ti = titre(d.corps);
  return { num: d.num, rite: d.rite, titre: ti ? ti.titre : '', corps: ti ? ti.reste : d.corps, refs: d.refs.length ? d.refs : (h.refs || []), blocs: citations(h.t), plus };
}

const CHEVRON = '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"></path></svg>';
const BLOCS = (liste) => `
              <sc-for list="{{${liste}}}" as="q" hint-placeholder-count="2">
                <div style="border-radius: 14px; background: var(--hl); padding: 10px 12px; display: flex; flex-direction: column; gap: 4px">
                  <sc-if value="{{q.hasCite}}" hint-placeholder-val="{{true}}"><p lang="he" dir="rtl" style="{{heStyle}}">{{q.cite}}</p></sc-if>
                  <sc-if value="{{q.hasRef}}" hint-placeholder-val="{{true}}"><p lang="he" dir="rtl" style="margin: 0; font-family: 'Heebo', Inter, sans-serif; font-size: 12px; line-height: 1.5; color: var(--soft); overflow-wrap: anywhere"><sc-for list="{{q.parts}}" as="x" hint-placeholder-count="1"><span dir="{{x.dir}}" style="{{x.style}}">{{x.t}}</span></sc-for></p></sc-if>
                </div>
              </sc-for>`;
const BOUTON = 'min-height: 44px; padding: 0; border: none; background: none; color: var(--accent); font-family: inherit; font-size: 13px; font-weight: 600; display: inline-flex; align-items: center; gap: 6px; text-align: start';

SCREENS["halakhot"] = { title: "Halakhot", tpl: `
<div class="t {{themeClass}}" style="{{rootStyle}}; position: relative; width: 100%; height: 100vh; overflow: hidden; background: var(--bg); color: var(--text); font-family: Inter, 'Heebo', sans-serif">
<div class="scroll" style="position: absolute; inset: 0; overflow-y: auto">
<main dir="{{dir}}" style="position: relative; max-width: 640px; margin: 0 auto; padding: 14px 20px 72px; display: flex; flex-direction: column; gap: 16px">
  <header style="display: flex; align-items: center; gap: 12px">
    <a href="V2-Accueil.dc.html" aria-label="{{t.back}}" class="glass" style="flex-shrink: 0; width: 44px; height: 44px; border-radius: 22px; display: flex; align-items: center; justify-content: center; color: var(--text)"><span class="flip" style="display: inline-flex"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"></path></svg></span></a>
    <div style="flex: 1; min-width: 0">
      <p class="cap" style="margin: 0">{{t.cap}}</p>
      <h1 class="serif foil" style="margin: 2px 0 0; font-size: clamp(26px, 8vw, 34px); font-weight: 500; line-height: 1.05; letter-spacing: -0.01em">{{t.title}}</h1>
    </div>
  </header>
  <sc-if value="{{waiting}}" hint-placeholder-val="{{false}}"><p style="margin: 0; color: var(--soft)">{{t.wait}}</p></sc-if>
  <sc-if value="{{loaded}}" hint-placeholder-val="{{true}}">
    <section class="glass" aria-label="{{intro.cap}}" style="border-radius: 22px; padding: 16px 16px 4px; display: flex; flex-direction: column; gap: 8px">
      <p class="cap" style="margin: 0">{{intro.cap}}</p>
      <p lang="{{lang}}" style="{{intro.presStyle}}">{{intro.pres}}</p>
      <sc-if value="{{intro.hasLegende}}" hint-placeholder-val="{{true}}"><p ref="{{intro.fillLegende}}" lang="{{lang}}" style="margin: 0; font-size: 13px; line-height: 1.6; color: var(--soft); text-wrap: pretty"></p></sc-if>
      <p lang="{{lang}}" style="margin: 0; font-size: 14px; font-weight: 600; line-height: 1.45; text-wrap: pretty">{{intro.garde}}</p>
      <button onClick="{{intro.toggle}}" aria-expanded="{{intro.aria}}" style="${BOUTON}"><span>{{t.lic}}</span><span style="{{intro.chev}}">${CHEVRON}</span></button>
      <sc-if value="{{intro.open}}" hint-placeholder-val="{{false}}">
        <div style="display: flex; flex-direction: column; gap: 10px; padding: 2px 0 12px">
          <sc-if value="{{intro.hasSources}}" hint-placeholder-val="{{true}}"><p ref="{{intro.fillSources}}" lang="{{lang}}" style="margin: 0; font-size: 13px; line-height: 1.6; color: var(--soft); overflow-wrap: anywhere"></p></sc-if>
          <p style="margin: 0; font-size: 13px; line-height: 1.6; color: var(--soft)">{{t.draft}}</p>
        </div>
      </sc-if>
    </section>
    <div role="radiogroup" aria-label="{{t.filter}}" style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px">
      <sc-for list="{{filters}}" as="f" hint-placeholder-count="2"><button role="radio" aria-checked="{{f.on}}" onClick="{{f.pick}}" style="{{f.style}}"><span style="font-size: 14px; font-weight: 600">{{f.name}}</span><span style="font-size: 12px; color: var(--soft)">{{f.sub}}</span></button></sc-for>
    </div>
    <nav ref="{{navRef}}" aria-label="{{t.chapters}}" class="scroll" style="position: sticky; top: 0; z-index: 3; margin: -4px -20px; padding: 8px 20px; background: var(--bg); border-bottom: 1px solid var(--line); display: flex; gap: 8px; overflow-x: auto">
      <sc-for list="{{chapters}}" as="c" hint-placeholder-count="8"><button onClick="{{c.go}}" aria-current="{{c.aria}}" style="{{c.pill}}"><span>{{c.title}}</span><span class="count" style="{{c.countStyle}}">{{c.count}}</span></button></sc-for>
    </nav>
    <sc-for list="{{chapters}}" as="c" hint-placeholder-count="8">
      <section id="{{c.anchor}}" style="display: flex; flex-direction: column; gap: 12px; scroll-margin-top: 72px">
        <div style="display: flex; align-items: baseline; justify-content: space-between; gap: 12px; margin-top: 6px">
          <h2 class="serif" style="margin: 0; font-size: 24px; font-weight: 500; line-height: 1.15">{{c.title}}</h2>
          <span lang="he" dir="rtl" style="flex-shrink: 0; font-family: 'Frank Ruhl Libre', serif; font-size: 18px; color: var(--soft)">{{c.heb}}</span>
        </div>
        <sc-for list="{{c.items}}" as="h" hint-placeholder-count="4">
          <article style="border-radius: 20px; background: var(--bg2); border: 1px solid var(--line); padding: 14px 16px 2px; display: flex; flex-direction: column; gap: 8px">
            <div style="{{h.teteStyle}}">
              <span class="count" style="{{numStyle}}">{{h.num}}</span>
              <sc-if value="{{h.hasRite}}" hint-placeholder-val="{{false}}"><span style="min-height: 24px; padding: 3px 10px; border-radius: 12px; border: 1px solid var(--accent-line); color: var(--accent); font-size: 11.5px; font-weight: 600; line-height: 1.3; display: inline-flex; align-items: center">{{h.rite}}</span></sc-if>
              <sc-if value="{{h.titreAcote}}" hint-placeholder-val="{{false}}"><h3 class="serif" lang="{{lang}}" style="flex: 1; min-width: 0; margin: 0; font-size: 20px; font-weight: 500; line-height: 1.2">{{h.titre}}</h3></sc-if>
            </div>
            <sc-if value="{{h.titreDessous}}" hint-placeholder-val="{{false}}"><h3 class="serif" lang="{{lang}}" style="margin: 0; font-size: 20px; font-weight: 500; line-height: 1.2; text-wrap: balance">{{h.titre}}</h3></sc-if>
            <sc-if value="{{h.hasCorps}}" hint-placeholder-val="{{true}}"><p lang="{{lang}}" style="{{h.corpsStyle}}">{{h.corps}}</p></sc-if>
            <sc-if value="{{h.isHe}}" hint-placeholder-val="{{false}}">${BLOCS('h.blocs')}
            </sc-if>
            <sc-if value="{{h.long}}" hint-placeholder-val="{{false}}"><button onClick="{{h.toggleMore}}" aria-expanded="{{h.ariaMore}}" style="${BOUTON}; margin-top: -6px"><span>{{h.moreLabel}}</span><span style="{{h.chevMore}}">${CHEVRON}</span></button></sc-if>
            <sc-if value="{{h.hasPlus}}" hint-placeholder-val="{{false}}">
              <button onClick="{{h.togglePlus}}" aria-expanded="{{h.ariaPlus}}" style="min-height: 44px; padding: 8px 12px; border-radius: 14px; border: 1px dashed var(--accent-line); background: none; color: var(--accent); font-family: inherit; font-size: 13px; font-weight: 600; line-height: 1.35; display: flex; align-items: center; justify-content: space-between; gap: 10px; text-align: start"><span>{{h.plusLabel}}</span><span style="{{h.chevPlus}}">${CHEVRON}</span></button>
            </sc-if>
            <sc-if value="{{h.plusOpen}}" hint-placeholder-val="{{false}}">
              <div style="border-inline-start: 2px solid var(--accent-line); padding-inline-start: 12px; display: flex; flex-direction: column; gap: 8px">
                <sc-if value="{{h.hasPlusTexte}}" hint-placeholder-val="{{true}}"><p lang="{{lang}}" style="{{bodyStyle}}">{{h.plusTexte}}</p></sc-if>
                <sc-if value="{{h.isHe}}" hint-placeholder-val="{{false}}">${BLOCS('h.plusBlocs')}
                </sc-if>
              </div>
            </sc-if>
            <sc-if value="{{h.hasRefs}}" hint-placeholder-val="{{true}}">
              <div role="list" aria-label="{{t.refs}}" style="display: flex; flex-wrap: wrap; gap: 6px; padding-top: 2px">
                <sc-for list="{{h.refs}}" as="r" hint-placeholder-count="3"><span role="listitem" style="padding: 4px 9px; border-radius: 10px; background: var(--bg); border: 1px solid var(--line); color: var(--soft); font-size: 11.5px; line-height: 1.35; overflow-wrap: anywhere">{{r}}</span></sc-for>
              </div>
            </sc-if>
            <sc-if value="{{h.hasSrc}}" hint-placeholder-val="{{true}}">
              <button onClick="{{h.toggle}}" aria-expanded="{{h.aria}}" style="min-height: 44px; margin-top: 2px; padding: 0; border: none; border-top: 1px solid var(--line); background: none; color: var(--accent); font-family: inherit; font-size: 13px; font-weight: 600; display: flex; align-items: center; justify-content: space-between; gap: 10px; text-align: start"><span>{{h.label}}</span><span style="{{h.chev}}">${CHEVRON}</span></button>
            </sc-if>
            <sc-if value="{{h.open}}" hint-placeholder-val="{{false}}">
              <div style="display: flex; flex-direction: column; gap: 8px; padding-bottom: 12px">${BLOCS('h.srcBlocs')}
              </div>
            </sc-if>
            <sc-if value="{{h.pad}}" hint-placeholder-val="{{false}}"><div style="height: 10px"></div></sc-if>
          </article>
        </sc-for>
      </section>
    </sc-for>
  </sc-if>
</main>
</div>
</div>`, make: function () {
class Component extends DCLogic {
  componentDidMount() {
    if (!SM_DONNEES.lue('halakhot')) SM_DONNEES.charge('halakhot').then(() => this.forceUpdate(), () => this.setState({ absent: true }));
    /* Le chapitre en cours se repère au défilement : sa pastille est pleine, et reste en vue. */
    this._zone = document.querySelector('#app .scroll');
    this._suit = () => { if (this._image) return; this._image = requestAnimationFrame(() => { this._image = 0; this.repere(); }); };
    if (this._zone) this._zone.addEventListener('scroll', this._suit, { passive: true });
  }
  componentWillUnmount() { if (this._zone) this._zone.removeEventListener('scroll', this._suit); if (this._image) cancelAnimationFrame(this._image); }
  repere() {
    let ici = '';
    document.querySelectorAll('#app section[id^="chap-"]').forEach(el => { if (el.getBoundingClientRect().top <= 110) ici = el.id; });
    if (ici !== ((this.state || {}).chap || '')) this.setState({ chap: ici });
  }
  /* Le livre découpé une fois par langue : { intro, sections: [{ sec, items: [{ h, v }] }] }. */
  decoupage(livre, L) {
    if (this._d && this._d.livre === livre && this._d.L === L) return this._d;
    const champ = L === 'he' ? 't' : L; let intro = null;
    const sections = livre.sections.map(sec => { const items = [];
      sec.blocs.forEach(h => { if (h.id) items.push({ h, v: vue(h, L) }); else if (!intro) intro = { cap: L === 'he' ? sec.titre : sec['titre_' + L], ...introduction(h[champ]) }; });
      return { sec, items }; });
    this._d = { livre, L, intro, sections }; return this._d;
  }
  renderVals() {
    const s = this.state || {}; const mode = this.props.mode || 'clair'; const lang = APP.get('lang') || 'fr';
    const t = T[lang] || T[LANGUE[lang]] || T.fr; const L = LANGUE[lang] || 'fr'; const he = L === 'he'; const livre = SM_DONNEES.lue('halakhot');
    const rite = (window.SM_RITE ? SM_RITE().id : 'edot'); const tout = !!s.tout; const open = s.open || {};
    const card = (on) => 'min-height: 52px; min-width: 0; border-radius: 18px; padding: 6px 10px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1px; font-family: inherit; color: var(--text); background: ' + (on ? 'var(--bg2)' : 'var(--glass)') + '; border: ' + (on ? '2px solid var(--accent-line)' : '1px solid var(--line2)');
    const fontCss = "'Frank Ruhl Libre', 'David Libre', serif";
    const bodyStyle = 'margin: 0; font-size: 16px; line-height: 1.6; text-wrap: pretty';
    const clamp = '; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 5; overflow: hidden';
    const chev = (on) => 'display: inline-flex; flex-shrink: 0; transition: transform .2s ease; transform: rotate(' + (on ? 180 : 0) + 'deg)';
    const bascule = (k) => () => { const o = (this.state || {}).open || {}; this.setState({ open: Object.assign({}, o, { [k]: !o[k] }) }); };
    const pour = (h) => tout || (livre.rites[h.rite] || []).indexOf(rite) >= 0;
    const doux = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const pastille = (on) => 'flex-shrink: 0; min-height: 44px; padding: 0 14px; border-radius: 22px; font-family: inherit; font-size: 13px; font-weight: 600; display: inline-flex; align-items: center; gap: 8px; white-space: nowrap; '
      + (on ? 'border: 1px solid var(--pill); background: var(--pill); color: var(--on-pill)' : 'border: 1px solid var(--line2); background: var(--bg2); color: var(--text)');
    /* La pastille du chapitre en cours est amenée en vue, une fois par changement de chapitre. */
    const navRef = (el) => { if (this._vu === s.chap) return; this._vu = s.chap; const k = chapters.findIndex(c => c.anchor === s.chap);
      if (k >= 0 && el.children[k]) el.children[k].scrollIntoView({ behavior: doux ? 'auto' : 'smooth', block: 'nearest', inline: 'center' }); };
    const d = livre ? this.decoupage(livre, L) : null;
    const chapters = !d ? [] : d.sections.map((x, i) => {
      const items = x.items.filter(e => pour(e.h)).map(({ h, v }) => {
        const k = h.id, kp = k + '+', km = k + '~'; const isOpen = !!open[k], plusOpen = !!v.plus && !!open[kp], more = !!open[km];
        /* En hébreu, l'article est fait de ses citations ; au-delà de trois, les deux premières, puis la suite à la demande. */
        const long = he ? v.blocs.length > 3 : v.corps.length > 520;
        return { num: v.num, rite: v.rite, hasRite: !!v.rite, titre: v.titre, titreAcote: !!v.titre && !v.rite, titreDessous: !!v.titre && !!v.rite,
          teteStyle: 'display: flex; gap: 10px; ' + (v.titre && !v.rite ? 'align-items: flex-start' : 'align-items: center; flex-wrap: wrap'), corps: v.corps, hasCorps: !he && !!v.corps,
          corpsStyle: bodyStyle + (long && !more ? clamp : ''), isHe: he, blocs: he && long && !more ? v.blocs.slice(0, 2) : v.blocs,
          long, ariaMore: String(more), moreLabel: more ? t.less : t.more, chevMore: chev(more), toggleMore: bascule(km),
          hasPlus: !!v.plus, plusOpen, ariaPlus: String(plusOpen), plusLabel: v.plus ? v.plus.titre : '', chevPlus: chev(plusOpen), togglePlus: bascule(kp),
          plusTexte: v.plus ? v.plus.texte : '', hasPlusTexte: !!(v.plus && v.plus.texte), plusBlocs: v.plus ? v.plus.blocs : [],
          refs: v.refs, hasRefs: !he && v.refs.length > 0,
          /* Les sources en hébreu, repliées ; celles de la suite repliée ne les rejoignent que si elle est ouverte. */
          hasSrc: !he, open: !he && isOpen, aria: String(isOpen), label: isOpen ? t.hide : t.src, chev: chev(isOpen), toggle: bascule(k),
          srcBlocs: plusOpen ? v.blocs.concat(v.plus.blocs) : v.blocs, pad: he };
      });
      const anchor = 'chap-' + i; const ici = s.chap === anchor;
      return { anchor, title: he ? x.sec.titre : x.sec['titre_' + L], heb: he ? '' : x.sec.titre, items, count: items.length, any: items.length > 0,
        aria: ici ? 'true' : null, pill: pastille(ici), countStyle: 'font-weight: 500; color: ' + (ici ? 'inherit; opacity: 0.75' : 'var(--soft)'),
        go: () => { const el = document.getElementById(anchor); if (el) el.scrollIntoView({ block: 'start' }); } };
    }).filter(c => c.any);
    const i = (d && d.intro) || { cap: '', pres: '', legende: '', garde: '', sources: '' };
    const licOpen = !!s.lic;
    return { themeClass: 'th-' + mode, isParch: mode === 'parchemin', rootStyle: rootVars(mode), dir: (lang === 'he' || lang === 'tn' || lang === 'ma') ? 'rtl' : 'ltr', lang: L, t,
      loaded: !!livre, waiting: !livre && !s.absent, chapters, bodyStyle, navRef,
      numStyle: 'flex-shrink: 0; min-width: 28px; height: 28px; padding: 0 8px; border-radius: 14px; background: var(--hl); color: var(--accent); font-size: 13px; font-weight: 700; display: inline-flex; align-items: center; justify-content: center' + (he ? '; font-family: ' + fontCss + '; font-size: 16px' : ''),
      heStyle: 'margin: 0; font-family: ' + fontCss + '; font-size: 19px; line-height: 1.75; text-wrap: pretty',
      intro: { cap: i.cap, pres: i.pres, garde: i.garde || t.rav, hasLegende: !!i.legende, hasSources: !!i.sources,
        presStyle: he ? 'margin: 0; font-family: ' + fontCss + '; font-size: 19px; line-height: 1.7; text-wrap: pretty' : 'margin: 0; font-size: 15px; line-height: 1.55',
        fillLegende: (el) => riche(el, i.legende), fillSources: (el) => riche(el, i.sources),
        open: licOpen, aria: String(licOpen), chev: chev(licOpen), toggle: () => this.setState({ lic: !licOpen }) },
      filters: [{ name: t.mine, sub: t.rites[rite], on: !tout, pick: () => this.setState({ tout: false }), style: card(!tout) },
        { name: t.all, sub: (livre ? livre.sections.reduce((a, x) => a + x.blocs.filter(b => b.id).length, 0) : '') + ' ' + t.n, on: tout, pick: () => this.setState({ tout: true }), style: card(tout) }] };
  }
}
return Component; } };
})();
