/* Écran « Bienvenue » — gabarit (tpl) puis logique (make). */
SCREENS.bienvenue = {
  title: "Bienvenue",
  tpl: `

<div class="t {{themeClass}}" dir="{{dir}}" style="{{rootStyle}}; position: relative; width: 100%; height: 100vh; overflow: hidden; background: var(--bg); color: var(--text); font-family: Inter, 'Heebo', 'Noto Sans Arabic', sans-serif">
<sc-if value="{{isParch}}" hint-placeholder-val="{{false}}"><svg aria-hidden="true" viewBox="0 0 400 900" preserveAspectRatio="none" style="position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none"><defs><filter id="pm" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.011" numOctaves="5" seed="5"></feTurbulence><feColorMatrix values="0 0 0 0 0.50  0 0 0 0 0.33  0 0 0 0 0.12  0 0 0 0.55 -0.12"></feColorMatrix></filter><filter id="pf" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.018 0.9" numOctaves="2" seed="8"></feTurbulence><feColorMatrix values="0 0 0 0 0.40  0 0 0 0 0.27  0 0 0 0 0.10  0 0 0 0.16 0"></feColorMatrix></filter><filter id="pg" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" stitchTiles="stitch"></feTurbulence><feColorMatrix values="0 0 0 0 0.35  0 0 0 0 0.24  0 0 0 0 0.10  0 0 0 0.15 0"></feColorMatrix></filter><filter id="pbl"><feGaussianBlur stdDeviation="2"></feGaussianBlur></filter><radialGradient id="pv" cx="50%" cy="45%" r="75%"><stop offset="0.55" stop-color="#6B4415" stop-opacity="0"></stop><stop offset="0.86" stop-color="#6B4415" stop-opacity="0.15"></stop><stop offset="1" stop-color="#4A2C0A" stop-opacity="0.38"></stop></radialGradient></defs><rect width="400" height="900" filter="url(#pm)"></rect><rect width="400" height="900" filter="url(#pf)"></rect><rect width="400" height="900" filter="url(#pg)"></rect><circle cx="249" cy="668" r="6.8" fill="#8A5A1C" opacity="0.14" filter="url(#pbl)"></circle><circle cx="296" cy="830" r="2.2" fill="#8A5A1C" opacity="0.10" filter="url(#pbl)"></circle><circle cx="377" cy="584" r="7.4" fill="#8A5A1C" opacity="0.07" filter="url(#pbl)"></circle><circle cx="188" cy="222" r="5.3" fill="#8A5A1C" opacity="0.11" filter="url(#pbl)"></circle><circle cx="5" cy="195" r="3.7" fill="#8A5A1C" opacity="0.14" filter="url(#pbl)"></circle><circle cx="306" cy="144" r="6.8" fill="#8A5A1C" opacity="0.07" filter="url(#pbl)"></circle><circle cx="247" cy="114" r="2.0" fill="#8A5A1C" opacity="0.14" filter="url(#pbl)"></circle><circle cx="84" cy="194" r="7.9" fill="#8A5A1C" opacity="0.14" filter="url(#pbl)"></circle><circle cx="116" cy="865" r="5.2" fill="#8A5A1C" opacity="0.12" filter="url(#pbl)"></circle><circle cx="82" cy="847" r="6.1" fill="#8A5A1C" opacity="0.15" filter="url(#pbl)"></circle><circle cx="357" cy="269" r="4.2" fill="#8A5A1C" opacity="0.07" filter="url(#pbl)"></circle><circle cx="58" cy="59" r="3.8" fill="#8A5A1C" opacity="0.11" filter="url(#pbl)"></circle><circle cx="1" cy="610" r="4.0" fill="#8A5A1C" opacity="0.09" filter="url(#pbl)"></circle><circle cx="327" cy="433" r="3.9" fill="#8A5A1C" opacity="0.10" filter="url(#pbl)"></circle><circle cx="282" cy="51" r="7.9" fill="#8A5A1C" opacity="0.06" filter="url(#pbl)"></circle><circle cx="300" cy="760" r="2.1" fill="#8A5A1C" opacity="0.13" filter="url(#pbl)"></circle><circle cx="146" cy="521" r="2.1" fill="#8A5A1C" opacity="0.06" filter="url(#pbl)"></circle><circle cx="72" cy="860" r="3.2" fill="#8A5A1C" opacity="0.13" filter="url(#pbl)"></circle><circle cx="372" cy="848" r="4.1" fill="#8A5A1C" opacity="0.09" filter="url(#pbl)"></circle><circle cx="210" cy="698" r="2.6" fill="#8A5A1C" opacity="0.13" filter="url(#pbl)"></circle><circle cx="319" cy="774" r="2.2" fill="#8A5A1C" opacity="0.15" filter="url(#pbl)"></circle><circle cx="36" cy="307" r="5.7" fill="#8A5A1C" opacity="0.14" filter="url(#pbl)"></circle><circle cx="136" cy="832" r="5.3" fill="#8A5A1C" opacity="0.09" filter="url(#pbl)"></circle><circle cx="127" cy="160" r="2.5" fill="#8A5A1C" opacity="0.07" filter="url(#pbl)"></circle><circle cx="276" cy="897" r="3.0" fill="#8A5A1C" opacity="0.06" filter="url(#pbl)"></circle><circle cx="395" cy="480" r="4.4" fill="#8A5A1C" opacity="0.08" filter="url(#pbl)"></circle><circle cx="238" cy="744" r="4.7" fill="#8A5A1C" opacity="0.10" filter="url(#pbl)"></circle><circle cx="22" cy="824" r="2.2" fill="#8A5A1C" opacity="0.10" filter="url(#pbl)"></circle><circle cx="335" cy="118" r="6.4" fill="#8A5A1C" opacity="0.15" filter="url(#pbl)"></circle><circle cx="252" cy="709" r="2.6" fill="#8A5A1C" opacity="0.10" filter="url(#pbl)"></circle><circle cx="60" cy="760" r="3.8" fill="#8A5A1C" opacity="0.10" filter="url(#pbl)"></circle><circle cx="400" cy="767" r="7.9" fill="#8A5A1C" opacity="0.10" filter="url(#pbl)"></circle><circle cx="195" cy="657" r="4.9" fill="#8A5A1C" opacity="0.09" filter="url(#pbl)"></circle><circle cx="162" cy="132" r="4.3" fill="#8A5A1C" opacity="0.15" filter="url(#pbl)"></circle><circle cx="384" cy="564" r="5.0" fill="#8A5A1C" opacity="0.09" filter="url(#pbl)"></circle><circle cx="36" cy="245" r="6.7" fill="#8A5A1C" opacity="0.14" filter="url(#pbl)"></circle><rect width="400" height="900" fill="url(#pv)"></rect></svg></sc-if><div aria-hidden="true" style="position: absolute; top: -120px; right: -90px; width: 340px; height: 340px; border-radius: 50%; background: radial-gradient(circle at 40% 40%, var(--blob1), transparent 68%); opacity: var(--blobop); filter: blur(30px); pointer-events: none"></div>
<div aria-hidden="true" style="position: absolute; top: -60px; left: -120px; width: 300px; height: 260px; border-radius: 50%; background: radial-gradient(circle, var(--blob2), transparent 70%); opacity: var(--blobop); filter: blur(40px); pointer-events: none"></div>
<div class="scroll" style="position: absolute; inset: 0; overflow-y: auto">
<main style="position: relative; max-width: 560px; margin: 0 auto; padding: 22px 20px 40px; display: flex; flex-direction: column; gap: 24px">
<div role="group" aria-label="{{stepLabel}}" style="display: flex; flex-direction: column; gap: 8px; padding-top: 6px">
  <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px"><sc-for list="{{dots}}" as="d" hint-placeholder-count="3"><span style="{{d}}"></span></sc-for></div>
  <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px"><sc-for list="{{steps}}" as="x" hint-placeholder-count="3"><span style="{{x.style}}">{{x.name}}</span></sc-for></div>
</div>

<sc-if value="{{s0}}" hint-placeholder-val="{{true}}">
  <div class="rise" style="display: flex; flex-direction: column; gap: 22px">
    <div><p lang="he" dir="rtl" class="foil" style="margin: 0 0 6px; text-align: left; font-family: 'Frank Ruhl Libre', serif; font-size: 34px">שְׁנַיִם מִקְרָא</p>
    <h1 class="serif" style="margin: 0; font-size: clamp(32px, 10vw, 44px); font-weight: 500; line-height: 1.05">{{t.welcome}}<br>{{t.whichLang}}</h1>
    <p style="margin: 10px 0 0; font-size: 15px; line-height: 1.5; color: var(--soft); text-wrap: pretty">{{t.tagline}}</p></div>
    <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px">
      <sc-for list="{{langs}}" as="l" hint-placeholder-count="6"><button onClick="{{l.pick}}" aria-pressed="{{l.on}}" style="{{l.style}}"><span dir="{{l.dir}}" style="font-size: 17px; font-weight: 700">{{l.native}}</span><sc-if value="{{l.hasSub}}" hint-placeholder-val="{{true}}"><span style="font-size: 12px; color: var(--soft)">{{l.sub}}</span></sc-if></button></sc-for>
    </div>
    <ul style="list-style: none; margin: 4px 0 0; padding: 0; display: flex; flex-direction: column; gap: 10px">
      <sc-for list="{{feats}}" as="f" hint-placeholder-count="3"><li style="display: flex; align-items: center; gap: 12px; font-size: 14px; line-height: 1.4"><span aria-hidden="true" style="flex-shrink: 0; width: 34px; height: 34px; border-radius: 17px; display: flex; align-items: center; justify-content: center; background: var(--hl); color: var(--accent)"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" ref="{{f.icon}}"></svg></span><span>{{f.text}}</span></li></sc-for>
    </ul>
  </div>
</sc-if>

<sc-if value="{{s1}}" hint-placeholder-val="{{false}}">
  <div class="rise" style="display: flex; flex-direction: column; gap: 22px">
    <h1 class="serif" style="margin: 0; font-size: clamp(32px, 10vw, 44px); font-weight: 500; line-height: 1.05">{{t.whereLive}}</h1>
    <p style="margin: -10px 0 0; font-size: 15px; line-height: 1.5; color: var(--soft)">{{t.whereHelp}}</p>
    <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px">
      <sc-for list="{{places}}" as="p" hint-placeholder-count="2"><button onClick="{{p.pick}}" aria-pressed="{{p.on}}" style="{{p.style}}"><span style="font-size: 17px; font-weight: 700">{{p.name}}</span></button></sc-for>
    </div>
    <label style="display: flex; flex-direction: column; gap: 8px"><span class="cap">{{t.city}}</span><select class="field" aria-label="{{t.city}}" ref="{{fillCities}}" onChange="{{pickCity}}"></select></label>
    <p style="margin: -6px 0 0; font-size: 13px; line-height: 1.5; color: var(--soft)">{{G.candleLine}}</p>
    <div style="display: flex; flex-direction: column; gap: 8px">
      <span class="cap">{{t.yourRite}}</span>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px">
        <sc-for list="{{rites}}" as="r" hint-placeholder-count="4"><button onClick="{{r.pick}}" aria-pressed="{{r.on}}" style="{{r.style}}"><span style="font-size: 15px; font-weight: 700">{{r.title}}</span><span style="font-size: 11.5px; line-height: 1.3; color: var(--soft); text-align: center">{{r.sub}}</span></button></sc-for>
      </div>
      <p style="margin: 0; font-size: 12.5px; line-height: 1.45; color: var(--soft)">{{t.riteHelp}}</p>
    </div>
  </div>
</sc-if>

<sc-if value="{{s2}}" hint-placeholder-val="{{false}}">
  <div class="rise" style="display: flex; flex-direction: column; gap: 22px">
    <h1 class="serif" style="margin: 0; font-size: clamp(32px, 10vw, 44px); font-weight: 500; line-height: 1.05">{{t.yourRhythm}}</h1>
    <div role="radiogroup" aria-label="{{t.rhythm}}" style="display: flex; flex-direction: column; gap: 8px">
      <sc-for list="{{rhythms}}" as="r" hint-placeholder-count="4"><button role="radio" aria-checked="{{r.on}}" onClick="{{r.pick}}" style="{{r.style}}"><span style="{{r.dot}}"></span><span style="flex: 1; min-width: 0; text-align: start"><span style="display: block; font-size: 15px; font-weight: 600">{{r.title}}</span><span style="display: block; font-size: 13px; color: var(--soft)">{{r.sub}}</span></span></button></sc-for>
    </div>
    <div style="display: flex; flex-direction: column; gap: 8px">
      <span class="cap">{{t.rhPreview}}</span>
      <div style="display: grid; grid-template-columns: repeat(7, 1fr); gap: 6px">
        <sc-for list="{{days}}" as="d" hint-placeholder-count="7"><span style="{{d.style}}"><span style="font-size: 11.5px; font-weight: 700">{{d.name}}</span><span class="count" style="font-size: 10.5px">{{d.al}}</span></span></sc-for>
      </div>
      <p style="margin: 2px 0 0; font-size: 13px; line-height: 1.45; color: var(--soft)">{{rhLine}}</p>
    </div>
    <label style="display: flex; flex-direction: column; gap: 8px"><span class="cap">{{t.remTime}}</span><input class="field" type="time" value="{{remAt}}" onChange="{{pickRemAt}}"></label>
  </div>
</sc-if>

<div style="display: flex; flex-direction: column; gap: 10px; margin-top: 6px">
  <div style="display: flex; gap: 10px">
  <sc-if value="{{canBack}}" hint-placeholder-val="{{false}}"><button onClick="{{back}}" class="glass" style="flex-shrink: 0; height: 56px; padding: 0 20px; border-radius: 28px; color: var(--text); font: 600 15px Inter, sans-serif">{{t.back}}</button></sc-if>
  <sc-if value="{{notLast}}" hint-placeholder-val="{{true}}"><button onClick="{{next}}" style="flex: 1; min-width: 0; height: 56px; border-radius: 28px; border: none; background: var(--pill); color: var(--on-pill); font: 600 16px Inter, sans-serif">{{nextLabel}}</button></sc-if>
  <sc-if value="{{last}}" hint-placeholder-val="{{false}}"><a href="V2-Accueil.dc.html" style="flex: 1; min-width: 0; height: 56px; border-radius: 28px; background: var(--pill); color: var(--on-pill); display: flex; align-items: center; justify-content: center; text-decoration: none; font: 600 16px Inter, sans-serif">{{t.letsGo}}</a></sc-if>
  </div>
  <p style="margin: 0; text-align: center; font-size: 12px; color: var(--soft)">{{t.changeAnytime}}</p>
</div>
</main>
</div>

</div>
`,
  make: function () {
const THEMES = SM_THEMES, rootVars = SM_ROOTVARS, LANGS = SM_LANGS;
class Component extends DCLogic {
  renderVals() {
    const mode = this.props.mode || 'clair'; const s = this.state || {}; const step = s.step ?? (this.props.step ?? 0);
    const lang = s.lang ?? APP.get('lang'), place = s.place ?? APP.get('place'), rh = s.rh ?? (APP.get('rh') ?? 0);
    const card = (on) => 'min-height: 60px; border-radius: 18px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1px; font-family: inherit; color: var(--text); background: ' + (on ? 'var(--glass)' : 'transparent') + '; border: ' + (on ? '2px solid var(--accent-line)' : '1px solid var(--line2)');
    const t = SM_TR(); const R = [0, 1, 2, 3].map(i => ({ title: t['rh' + i], sub: t['rh' + i + 's'] }));
    const rite = s.rite ?? (APP.get('rite') || 'edot');
    /* Les jours de lecture du rythme choisi (comme dans les Réglages : jour unique jeudi, trois séances dimanche, mardi, jeudi) */
    const plan = rh === 1 ? { 4: [0, 6] } : rh === 2 ? { 0: [0, 2], 2: [3, 4], 4: [5, 6] } : rh === 3 ? {} : { 0: [0, 0], 1: [1, 1], 2: [2, 2], 3: [3, 3], 4: [4, 4], 5: [5, 5], 6: [6, 6] };
    /* La durée de chaque séance cette semaine (le calcul de l'accueil), et une phrase de total */
    const A = (window.SM_ALYOT && SM_ALYOT()) || [], F = SM_FMT;
    const secOf = (a, b) => A.slice(a, b + 1).reduce((x, y) => x + (y.sec || 0), 0), minOf = (a, b) => Math.max(1, Math.round(secOf(a, b) / 60));
    const nSess = Object.keys(plan).length, total = A.length ? minOf(0, 6) : 0, parasha = (window.SM_G && SM_G().parasha) || '';
    const rhLine = !A.length ? '' : nSess === 0 ? F(t.rhLineFree, { parasha, min: total }) : nSess === 1 ? F(t.rhLine1, { parasha, min: total }) : F(t.rhLine, { parasha, n: nSess, min: total });
    const ICONES = ['<path d="M4 6h16M4 12h10M4 18h7"></path>', '<path d="M12 3v12m0 0l-4-4m4 4l4-4"></path><path d="M5 21h14"></path>', '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.7 21a2 2 0 0 1-3.4 0"></path>'];
    return { rhLine, remAt: s.remAt ?? (APP.get('remAt') || '07:30'), pickRemAt: (e) => { if (e.target.value) this.setState({ remAt: e.target.value }); },
      themeClass: 'th-' + mode, isParch: mode === 'parchemin', rootStyle: rootVars(mode), stepNum: step + 1, stepLabel: SM_FMT(SM_TR().stepOf, { n: step + 1 }),
      dots: [0, 1, 2].map(i => 'height: 4px; border-radius: 2px; transition: background .3s; background: ' + (i <= step ? 'var(--accent-line)' : 'var(--line2)')),
      steps: [t.stepLang, t.stepPlace, t.stepRhythm].map((n, i) => ({ name: n, style: 'font-size: 11px; font-weight: ' + (i === step ? 700 : 500) + '; letter-spacing: 0.04em; text-transform: uppercase; color: ' + (i === step ? 'var(--text)' : 'var(--soft)') })),
      nextLabel: step === 0 ? F(t.continueTo, { step: t.stepPlace }) : F(t.continueTo, { step: t.stepRhythm }),
      s0: step === 0, s1: step === 1, s2: step === 2, notLast: step < 2, last: step === 2, canBack: step > 0,
      feats: [t.feat1, t.feat2, t.feat3].map((x, i) => ({ text: x, icon: (el) => { if (el && el.innerHTML !== ICONES[i]) el.innerHTML = ICONES[i]; } })),
      rites: ['edot', 'sefard', 'ashkenaz', 'habad'].map((k, i) => ({ title: t.riteOpts[i][0], sub: t.riteOpts[i][1], on: k === rite, pick: () => this.setState({ rite: k }),
        style: card(k === rite) + '; min-height: 70px; padding: 8px 10px' })),
      days: [0, 1, 2, 3, 4, 5, 6].map(i => { const r = plan[i];
        return { name: i === 6 ? t.shabbatShort : SM_WEEKDAY(i, 'short').replace('.', ''), al: r ? minOf(r[0], r[1]) + ' ' + t.min : '',
          style: 'min-width: 0; height: 52px; border-radius: 14px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; box-sizing: border-box; ' +
            (r ? 'background: var(--hl); border: 1.5px solid var(--accent-line); color: var(--text);' : 'border: 1px solid var(--line); color: var(--soft);') }; }),
      next: () => this.setState({ step: Math.min(2, step + 1) }), back: () => this.setState({ step: Math.max(0, step - 1) }),
      langs: LANGS.map(l => ({ ...l, hasSub: l.sub !== l.native, on: l.id === lang, pick: () => this.setState({ lang: l.id }), style: card(l.id === lang) })),
      places: [SM_TR().israel, SM_TR().diaspora].map((n, i) => ({ name: n, on: i === place, pick: () => this.setState({ place: i }), style: card(i === place) })),
      fillCities: (el) => { const L = SM_CITY_LIST(); el.innerHTML = L.map(c => '<option value="' + c.id + '">' + c.name + '</option>').join(''); const on = L.find(c => c.on); if (on) el.value = on.id; }, pickCity: (e) => this.setState({ city: e.target.value }),
      rhythms: R.map((r, i) => ({ ...r, on: i === rh, pick: () => this.setState({ rh: i }),
        style: 'display: flex; align-items: center; gap: 12px; min-height: 64px; padding: 10px 16px; border-radius: 20px; font-family: inherit; color: var(--text); background: ' + (i === rh ? 'var(--glass)' : 'transparent') + '; border: ' + (i === rh ? '2px solid var(--accent-line)' : '1px solid var(--line)'),
        dot: 'flex-shrink: 0; width: 20px; height: 20px; border-radius: 50%; box-sizing: border-box; ' + (i === rh ? 'border: 6px solid var(--accent-line)' : 'border: 2px solid var(--line2)') })) };
  }
}

return Component;
  }
};
