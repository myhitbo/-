/* Écran « Année » — gabarit (tpl) puis logique (make). */
SCREENS.annee = {
  title: "Année",
  tpl: `

<div class="t {{themeClass}}" dir="{{dir}}" style="{{rootStyle}}; position: relative; width: 100%; height: 100vh; overflow: hidden; background: var(--bg); color: var(--text); font-family: Inter, 'Heebo', 'Noto Sans Arabic', sans-serif">
<sc-if value="{{isParch}}" hint-placeholder-val="{{false}}"><svg aria-hidden="true" viewBox="0 0 400 900" preserveAspectRatio="none" style="position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none"><defs><filter id="pm" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.011" numOctaves="5" seed="5"></feTurbulence><feColorMatrix values="0 0 0 0 0.50  0 0 0 0 0.33  0 0 0 0 0.12  0 0 0 0.55 -0.12"></feColorMatrix></filter><filter id="pf" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.018 0.9" numOctaves="2" seed="8"></feTurbulence><feColorMatrix values="0 0 0 0 0.40  0 0 0 0 0.27  0 0 0 0 0.10  0 0 0 0.16 0"></feColorMatrix></filter><filter id="pg" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" stitchTiles="stitch"></feTurbulence><feColorMatrix values="0 0 0 0 0.35  0 0 0 0 0.24  0 0 0 0 0.10  0 0 0 0.15 0"></feColorMatrix></filter><filter id="pbl"><feGaussianBlur stdDeviation="2"></feGaussianBlur></filter><radialGradient id="pv" cx="50%" cy="45%" r="75%"><stop offset="0.55" stop-color="#6B4415" stop-opacity="0"></stop><stop offset="0.86" stop-color="#6B4415" stop-opacity="0.15"></stop><stop offset="1" stop-color="#4A2C0A" stop-opacity="0.38"></stop></radialGradient></defs><rect width="400" height="900" filter="url(#pm)"></rect><rect width="400" height="900" filter="url(#pf)"></rect><rect width="400" height="900" filter="url(#pg)"></rect><circle cx="249" cy="668" r="6.8" fill="#8A5A1C" opacity="0.14" filter="url(#pbl)"></circle><circle cx="296" cy="830" r="2.2" fill="#8A5A1C" opacity="0.10" filter="url(#pbl)"></circle><circle cx="377" cy="584" r="7.4" fill="#8A5A1C" opacity="0.07" filter="url(#pbl)"></circle><circle cx="188" cy="222" r="5.3" fill="#8A5A1C" opacity="0.11" filter="url(#pbl)"></circle><circle cx="5" cy="195" r="3.7" fill="#8A5A1C" opacity="0.14" filter="url(#pbl)"></circle><circle cx="306" cy="144" r="6.8" fill="#8A5A1C" opacity="0.07" filter="url(#pbl)"></circle><circle cx="247" cy="114" r="2.0" fill="#8A5A1C" opacity="0.14" filter="url(#pbl)"></circle><circle cx="84" cy="194" r="7.9" fill="#8A5A1C" opacity="0.14" filter="url(#pbl)"></circle><circle cx="116" cy="865" r="5.2" fill="#8A5A1C" opacity="0.12" filter="url(#pbl)"></circle><circle cx="82" cy="847" r="6.1" fill="#8A5A1C" opacity="0.15" filter="url(#pbl)"></circle><circle cx="357" cy="269" r="4.2" fill="#8A5A1C" opacity="0.07" filter="url(#pbl)"></circle><circle cx="58" cy="59" r="3.8" fill="#8A5A1C" opacity="0.11" filter="url(#pbl)"></circle><circle cx="1" cy="610" r="4.0" fill="#8A5A1C" opacity="0.09" filter="url(#pbl)"></circle><circle cx="327" cy="433" r="3.9" fill="#8A5A1C" opacity="0.10" filter="url(#pbl)"></circle><circle cx="282" cy="51" r="7.9" fill="#8A5A1C" opacity="0.06" filter="url(#pbl)"></circle><circle cx="300" cy="760" r="2.1" fill="#8A5A1C" opacity="0.13" filter="url(#pbl)"></circle><circle cx="146" cy="521" r="2.1" fill="#8A5A1C" opacity="0.06" filter="url(#pbl)"></circle><circle cx="72" cy="860" r="3.2" fill="#8A5A1C" opacity="0.13" filter="url(#pbl)"></circle><circle cx="372" cy="848" r="4.1" fill="#8A5A1C" opacity="0.09" filter="url(#pbl)"></circle><circle cx="210" cy="698" r="2.6" fill="#8A5A1C" opacity="0.13" filter="url(#pbl)"></circle><circle cx="319" cy="774" r="2.2" fill="#8A5A1C" opacity="0.15" filter="url(#pbl)"></circle><circle cx="36" cy="307" r="5.7" fill="#8A5A1C" opacity="0.14" filter="url(#pbl)"></circle><circle cx="136" cy="832" r="5.3" fill="#8A5A1C" opacity="0.09" filter="url(#pbl)"></circle><circle cx="127" cy="160" r="2.5" fill="#8A5A1C" opacity="0.07" filter="url(#pbl)"></circle><circle cx="276" cy="897" r="3.0" fill="#8A5A1C" opacity="0.06" filter="url(#pbl)"></circle><circle cx="395" cy="480" r="4.4" fill="#8A5A1C" opacity="0.08" filter="url(#pbl)"></circle><circle cx="238" cy="744" r="4.7" fill="#8A5A1C" opacity="0.10" filter="url(#pbl)"></circle><circle cx="22" cy="824" r="2.2" fill="#8A5A1C" opacity="0.10" filter="url(#pbl)"></circle><circle cx="335" cy="118" r="6.4" fill="#8A5A1C" opacity="0.15" filter="url(#pbl)"></circle><circle cx="252" cy="709" r="2.6" fill="#8A5A1C" opacity="0.10" filter="url(#pbl)"></circle><circle cx="60" cy="760" r="3.8" fill="#8A5A1C" opacity="0.10" filter="url(#pbl)"></circle><circle cx="400" cy="767" r="7.9" fill="#8A5A1C" opacity="0.10" filter="url(#pbl)"></circle><circle cx="195" cy="657" r="4.9" fill="#8A5A1C" opacity="0.09" filter="url(#pbl)"></circle><circle cx="162" cy="132" r="4.3" fill="#8A5A1C" opacity="0.15" filter="url(#pbl)"></circle><circle cx="384" cy="564" r="5.0" fill="#8A5A1C" opacity="0.09" filter="url(#pbl)"></circle><circle cx="36" cy="245" r="6.7" fill="#8A5A1C" opacity="0.14" filter="url(#pbl)"></circle><rect width="400" height="900" fill="url(#pv)"></rect></svg></sc-if><div aria-hidden="true" style="position: absolute; top: -120px; right: -90px; width: 340px; height: 340px; border-radius: 50%; background: radial-gradient(circle at 40% 40%, var(--blob1), transparent 68%); opacity: var(--blobop); filter: blur(30px); pointer-events: none"></div>
<div aria-hidden="true" style="position: absolute; top: -60px; left: -120px; width: 300px; height: 260px; border-radius: 50%; background: radial-gradient(circle, var(--blob2), transparent 70%); opacity: var(--blobop); filter: blur(40px); pointer-events: none"></div>
<div class="scroll" style="position: absolute; inset: 0; overflow-y: auto">
<main style="position: relative; max-width: 560px; margin: 0 auto; padding: 22px 20px 120px; display: flex; flex-direction: column; gap: 24px">
<header style="display: flex; flex-direction: column; gap: 4px"><p class="cap" style="margin: 0">{{yearLabel}}</p><h1 class="serif foil" style="margin: 0; font-size: clamp(36px, 11vw, 52px); font-weight: 500; line-height: 1; letter-spacing: -0.02em">{{t.yearTitle}}</h1></header>
<section class="glass" style="border-radius: 24px; padding: 18px; display: flex; flex-direction: column; gap: 16px">
  <div style="display: flex; align-items: center; gap: 18px">
    <div style="position: relative; flex-shrink: 0; width: 96px; height: 96px">
      <svg aria-hidden="true" width="96" height="96" viewBox="0 0 96 96" style="transform: rotate(-90deg)"><circle cx="48" cy="48" r="40" fill="none" stroke="var(--line)" stroke-width="9"></circle><circle cx="48" cy="48" r="40" fill="none" stroke="var(--accent-line)" stroke-width="9" stroke-linecap="round" stroke-dasharray="{{ring}}"></circle></svg>
      <p class="serif count" style="position: absolute; inset: 0; margin: 0; display: flex; align-items: baseline; justify-content: center; padding-top: 30px; font-size: 32px; font-weight: 500; line-height: 1">{{doneCount}}<span style="font-size: 15px; color: var(--soft)">/54</span></p>
    </div>
    <div style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 8px">
      <p class="cap" style="margin: 0">{{t.parashiyotDone}}</p>
      <p style="margin: 0; font-size: 15px; line-height: 1.35"><b class="serif" style="font-size: 24px; font-weight: 500">{{G.streak}}</b> <span style="color: var(--soft)">{{t.weeks}} · {{t.streak}}</span></p>
      <sc-if value="{{hasLate}}" hint-placeholder-val="{{false}}"><p style="margin: 0; font-size: 13px; font-weight: 600; color: var(--accent)">{{lateLine}}</p></sc-if>
    </div>
  </div>
  <div style="display: flex; flex-direction: column; gap: 8px">
    <div style="display: flex; justify-content: space-between; align-items: baseline; gap: 10px"><p class="cap" style="margin: 0">{{t.untilST}}</p><p class="count" style="margin: 0; font-size: 12px; font-weight: 600; color: var(--soft)">{{weekLine}}</p></div>
    <div style="position: relative; height: 10px; border-radius: 5px; background: var(--line)"><div style="{{yearBar}}"></div><span aria-hidden="true" style="{{weekMark}}"></span></div>
  </div>
</section>
<div style="display: flex; gap: 8px 14px; flex-wrap: wrap; font-size: 12px; color: var(--soft)">
  <span style="display: flex; align-items: center; gap: 6px"><span style="width: 14px; height: 14px; border-radius: 5px; background: var(--hl); border: 1px solid var(--accent-line); box-sizing: border-box"></span>{{t.lgDone}}</span>
  <span style="display: flex; align-items: center; gap: 6px"><span style="width: 14px; height: 14px; border-radius: 5px; border: 2px solid var(--accent-line); background: var(--bg2); box-sizing: border-box"></span>{{t.lgWeek}}</span>
  <span style="display: flex; align-items: center; gap: 6px"><span style="width: 14px; height: 14px; border-radius: 5px; border: 1.5px dashed var(--accent-line); box-sizing: border-box"></span>{{t.lgLate}}</span>
  <span style="display: flex; align-items: center; gap: 6px"><span style="width: 14px; height: 14px; border-radius: 5px; border: 1px solid var(--line2); box-sizing: border-box"></span>{{t.lgLater}}</span>
</div>
<sc-for list="{{books}}" as="bk" hint-placeholder-count="5">
  <section style="display: flex; flex-direction: column; gap: 10px">
    <div style="display: flex; justify-content: space-between; align-items: baseline; border-bottom: 1px solid var(--line); padding-bottom: 6px">
      <h2 class="serif" style="margin: 0; font-size: 24px; font-weight: 500; display: flex; align-items: baseline; gap: 10px">{{bk.name}} <span class="count" style="font-family: Inter, sans-serif; font-size: 12px; font-weight: 600; color: var(--soft)">{{bk.count}}</span></h2>
      <span lang="he" dir="rtl" style="font-family: 'Frank Ruhl Libre', serif; font-size: 18px; color: var(--soft)">{{bk.heb}}</span>
    </div>
    <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(96px, 1fr)); gap: 6px">
      <sc-for list="{{bk.items}}" as="p" hint-placeholder-count="12">
        <div style="{{p.style}}">
          <span style="display: flex; align-items: center; gap: 6px; min-width: 0"><span style="flex: 1; min-width: 0; font-size: 13px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{p.name}}</span><sc-if value="{{p.isDone}}" hint-placeholder-val="{{false}}"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0"><path d="M5 12.5l4.5 4.5L19 7.5"></path></svg></sc-if></span>
          <span lang="he" dir="rtl" style="font-family: 'Frank Ruhl Libre', serif; font-size: 14px; line-height: 1.2; color: var(--soft); text-align: start">{{p.heb}}</span>
          <sc-if value="{{p.hasBar}}" hint-placeholder-val="{{false}}"><span style="display: flex; align-items: center; gap: 6px"><span style="flex: 1; height: 4px; border-radius: 2px; background: var(--line)"><span style="{{p.bar}}"></span></span><span class="count" style="font-size: 11px; font-weight: 700; color: var(--accent)">{{p.note}}</span></span></sc-if>
        </div>
      </sc-for>
    </div>
  </section>
</sc-for>
</main>
</div>
${SM_NAV('annee')}
</div>
`,
  make: function () {
const THEMES = SM_THEMES, rootVars = SM_ROOTVARS;
/* Les cinq livres : nom hébreu, et nom hébreu de chacune de leurs parachiyot (54 en tout) */
const BOOKS = [{"heb": "בראשית", "items": ["בראשית", "נח", "לך לך", "וירא", "חיי שרה", "תולדות", "ויצא", "וישלח", "וישב", "מקץ", "ויגש", "ויחי"]}, {"heb": "שמות", "items": ["שמות", "וארא", "בא", "בשלח", "יתרו", "משפטים", "תרומה", "תצוה", "כי תשא", "ויקהל", "פקודי"]}, {"heb": "ויקרא", "items": ["ויקרא", "צו", "שמיני", "תזריע", "מצורע", "אחרי מות", "קדושים", "אמור", "בהר", "בחוקותי"]}, {"heb": "במדבר", "items": ["במדבר", "נשא", "בהעלותך", "שלח", "קרח", "חקת", "בלק", "פינחס", "מטות", "מסעי"]}, {"heb": "דברים", "items": ["דברים", "ואתחנן", "עקב", "ראה", "שופטים", "כי תצא", "כי תבוא", "נצבים", "וילך", "האזינו", "וזאת הברכה"]}];
class Component extends DCLogic {
  renderVals() {
    /* Vraie progression : terminée = les 7 alyot lues cette année ; à compléter = semaine passée non terminée */
    const mode = this.props.mode || 'clair'; let k = 0;
    const Y = window.SM_YEAR ? SM_YEAR() : { year: '', done: {}, part: {}, cur: [], count: 0 };
    const first = Y.cur.length ? Math.min.apply(null, Y.cur) : -1;
    const t = SM_TR(), F = SM_FMT; let late = 0;
    const books = BOOKS.map((b, bi) => { let nb = 0; const items = b.items.map(heb => { const i = k++; const p = { name: SM_PARASHA([i]) }; p.heb = SM_HEB(p.name, heb);
      const st = Y.done[i] ? 'done' : Y.cur.indexOf(i) >= 0 ? 'cur' : (first >= 0 && i < first) ? 'late' : 'todo';
      if (st === 'done') nb++; if (st === 'late') late++;
      const n = st === 'done' ? 7 : (Y.part[i] || 0);
      return { ...p, isDone: st === 'done', hasBar: st === 'cur' || (st === 'late' && n > 0), note: n + '/7', bar: 'display: block; height: 100%; border-radius: 2px; background: var(--accent-line); width: ' + Math.round(n / 7 * 100) + '%',
        style: 'min-width: 0; min-height: 60px; padding: 8px 10px; border-radius: 14px; display: flex; flex-direction: column; justify-content: center; gap: 3px; box-sizing: border-box; ' +
          (st === 'done' ? 'background: var(--hl); border: 1px solid var(--accent-line); color: var(--text);' : st === 'cur' ? 'border: 2px solid var(--accent-line); background: var(--bg2); color: var(--text); box-shadow: var(--shadow);' :
           st === 'late' ? 'border: 1.5px dashed var(--accent-line); color: var(--text);' : 'border: 1px solid var(--line); color: var(--soft);') }; });
      return { heb: SM_HEB(SM_BOOK(bi), b.heb), name: SM_BOOK(bi), count: nb + '/' + items.length, items }; });
    /* L'anneau : la part des 54 Parachiyot terminées ; la barre : où l'on en est de l'année (la Paracha de la semaine) */
    const C = 2 * Math.PI * 40, pos = first >= 0 ? first : Y.count;
    return { themeClass: 'th-' + mode, isParch: mode === 'parchemin', rootStyle: rootVars(mode), books, yearLabel: F(t.yearN, { year: Y.year }), doneCount: Y.count,
      ring: (C * Y.count / 54).toFixed(1) + ' ' + C.toFixed(1), hasLate: late > 0, lateLine: late === 1 ? t.yearLate1 : F(t.yearLateN, { n: late }),
      weekLine: F(t.yearWeek, { n: Math.min(54, pos + 1) }),
      yearBar: 'height: 100%; border-radius: 5px; background: var(--accent-line); width: ' + Math.round(Y.count / 54 * 100) + '%',
      weekMark: 'position: absolute; top: -4px; width: 4px; height: 18px; border-radius: 2px; background: var(--text); inset-inline-start: calc(' + Math.min(100, (pos + 0.5) / 54 * 100).toFixed(1) + '% - 2px)' };
  }
}

return Component;
  }
};
