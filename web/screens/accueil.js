/* Écran « Accueil » — gabarit (tpl) puis logique (make). */
SCREENS.accueil = {
  title: "Accueil",
  tpl: `

<div class="t {{themeClass}}" style="{{rootStyle}}; position: relative; width: 100%; height: 100vh; overflow: hidden; background: var(--bg); color: var(--text); font-family: Inter, 'Heebo', sans-serif">
<sc-if value="{{isParch}}" hint-placeholder-val="{{false}}"><svg aria-hidden="true" viewBox="0 0 400 900" preserveAspectRatio="none" style="position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none"><defs><filter id="pm" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.011" numOctaves="5" seed="5"></feTurbulence><feColorMatrix values="0 0 0 0 0.50  0 0 0 0 0.33  0 0 0 0 0.12  0 0 0 0.55 -0.12"></feColorMatrix></filter><filter id="pf" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.018 0.9" numOctaves="2" seed="8"></feTurbulence><feColorMatrix values="0 0 0 0 0.40  0 0 0 0 0.27  0 0 0 0 0.10  0 0 0 0.16 0"></feColorMatrix></filter><filter id="pg" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" stitchTiles="stitch"></feTurbulence><feColorMatrix values="0 0 0 0 0.35  0 0 0 0 0.24  0 0 0 0 0.10  0 0 0 0.15 0"></feColorMatrix></filter><filter id="pbl"><feGaussianBlur stdDeviation="2"></feGaussianBlur></filter><radialGradient id="pv" cx="50%" cy="45%" r="75%"><stop offset="0.55" stop-color="#6B4415" stop-opacity="0"></stop><stop offset="0.86" stop-color="#6B4415" stop-opacity="0.15"></stop><stop offset="1" stop-color="#4A2C0A" stop-opacity="0.38"></stop></radialGradient></defs><rect width="400" height="900" filter="url(#pm)"></rect><rect width="400" height="900" filter="url(#pf)"></rect><rect width="400" height="900" filter="url(#pg)"></rect><circle cx="249" cy="668" r="6.8" fill="#8A5A1C" opacity="0.14" filter="url(#pbl)"></circle><circle cx="296" cy="830" r="2.2" fill="#8A5A1C" opacity="0.10" filter="url(#pbl)"></circle><circle cx="377" cy="584" r="7.4" fill="#8A5A1C" opacity="0.07" filter="url(#pbl)"></circle><circle cx="188" cy="222" r="5.3" fill="#8A5A1C" opacity="0.11" filter="url(#pbl)"></circle><circle cx="5" cy="195" r="3.7" fill="#8A5A1C" opacity="0.14" filter="url(#pbl)"></circle><circle cx="306" cy="144" r="6.8" fill="#8A5A1C" opacity="0.07" filter="url(#pbl)"></circle><circle cx="247" cy="114" r="2.0" fill="#8A5A1C" opacity="0.14" filter="url(#pbl)"></circle><circle cx="84" cy="194" r="7.9" fill="#8A5A1C" opacity="0.14" filter="url(#pbl)"></circle><circle cx="116" cy="865" r="5.2" fill="#8A5A1C" opacity="0.12" filter="url(#pbl)"></circle><circle cx="82" cy="847" r="6.1" fill="#8A5A1C" opacity="0.15" filter="url(#pbl)"></circle><circle cx="357" cy="269" r="4.2" fill="#8A5A1C" opacity="0.07" filter="url(#pbl)"></circle><circle cx="58" cy="59" r="3.8" fill="#8A5A1C" opacity="0.11" filter="url(#pbl)"></circle><circle cx="1" cy="610" r="4.0" fill="#8A5A1C" opacity="0.09" filter="url(#pbl)"></circle><circle cx="327" cy="433" r="3.9" fill="#8A5A1C" opacity="0.10" filter="url(#pbl)"></circle><circle cx="282" cy="51" r="7.9" fill="#8A5A1C" opacity="0.06" filter="url(#pbl)"></circle><circle cx="300" cy="760" r="2.1" fill="#8A5A1C" opacity="0.13" filter="url(#pbl)"></circle><circle cx="146" cy="521" r="2.1" fill="#8A5A1C" opacity="0.06" filter="url(#pbl)"></circle><circle cx="72" cy="860" r="3.2" fill="#8A5A1C" opacity="0.13" filter="url(#pbl)"></circle><circle cx="372" cy="848" r="4.1" fill="#8A5A1C" opacity="0.09" filter="url(#pbl)"></circle><circle cx="210" cy="698" r="2.6" fill="#8A5A1C" opacity="0.13" filter="url(#pbl)"></circle><circle cx="319" cy="774" r="2.2" fill="#8A5A1C" opacity="0.15" filter="url(#pbl)"></circle><circle cx="36" cy="307" r="5.7" fill="#8A5A1C" opacity="0.14" filter="url(#pbl)"></circle><circle cx="136" cy="832" r="5.3" fill="#8A5A1C" opacity="0.09" filter="url(#pbl)"></circle><circle cx="127" cy="160" r="2.5" fill="#8A5A1C" opacity="0.07" filter="url(#pbl)"></circle><circle cx="276" cy="897" r="3.0" fill="#8A5A1C" opacity="0.06" filter="url(#pbl)"></circle><circle cx="395" cy="480" r="4.4" fill="#8A5A1C" opacity="0.08" filter="url(#pbl)"></circle><circle cx="238" cy="744" r="4.7" fill="#8A5A1C" opacity="0.10" filter="url(#pbl)"></circle><circle cx="22" cy="824" r="2.2" fill="#8A5A1C" opacity="0.10" filter="url(#pbl)"></circle><circle cx="335" cy="118" r="6.4" fill="#8A5A1C" opacity="0.15" filter="url(#pbl)"></circle><circle cx="252" cy="709" r="2.6" fill="#8A5A1C" opacity="0.10" filter="url(#pbl)"></circle><circle cx="60" cy="760" r="3.8" fill="#8A5A1C" opacity="0.10" filter="url(#pbl)"></circle><circle cx="400" cy="767" r="7.9" fill="#8A5A1C" opacity="0.10" filter="url(#pbl)"></circle><circle cx="195" cy="657" r="4.9" fill="#8A5A1C" opacity="0.09" filter="url(#pbl)"></circle><circle cx="162" cy="132" r="4.3" fill="#8A5A1C" opacity="0.15" filter="url(#pbl)"></circle><circle cx="384" cy="564" r="5.0" fill="#8A5A1C" opacity="0.09" filter="url(#pbl)"></circle><circle cx="36" cy="245" r="6.7" fill="#8A5A1C" opacity="0.14" filter="url(#pbl)"></circle><rect width="400" height="900" fill="url(#pv)"></rect></svg></sc-if><div aria-hidden="true" style="position: absolute; top: -120px; right: -90px; width: 340px; height: 340px; border-radius: 50%; background: radial-gradient(circle at 40% 40%, var(--blob1), transparent 68%); opacity: var(--blobop); filter: blur(30px); pointer-events: none"></div>
<div aria-hidden="true" style="position: absolute; top: -60px; left: -120px; width: 300px; height: 260px; border-radius: 50%; background: radial-gradient(circle, var(--blob2), transparent 70%); opacity: var(--blobop); filter: blur(40px); pointer-events: none"></div>
<div class="scroll" style="position: absolute; inset: 0; overflow-y: auto">
<main style="position: relative; max-width: 560px; margin: 0 auto; padding: 22px 20px 120px; display: flex; flex-direction: column; gap: 26px">

  <header style="display: flex; justify-content: space-between; align-items: center">
    <p style="margin: 0; font-size: 13px; color: var(--soft)">{{G.date}}</p>
    <a href="V2-Imprimer.dc.html" aria-label="{{t.printTitle}}" class="glass" style="height: 40px; padding: 0 14px; border-radius: 20px; display: flex; align-items: center; gap: 8px; color: var(--text); text-decoration: none; font-size: 13px; font-weight: 600"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 9V3h10v6"></path><rect x="4" y="9" width="16" height="8" rx="2"></rect><path d="M7 14h10v7H7z"></path></svg><span>{{t.shabbat}}</span></a>
  </header>

  <section style="display: flex; flex-direction: column; gap: 6px">
    <p class="cap" style="margin: 0">{{t.parashaOfWeek}}</p>
    <div style="display: flex; align-items: baseline; justify-content: space-between; gap: 12px; flex-wrap: wrap">
      <h1 class="serif foil" style="margin: 0; font-size: clamp(40px, 13vw, 60px); font-weight: 500; line-height: 0.95; letter-spacing: -0.02em">{{G.parasha}}</h1>
      <p lang="he" dir="rtl" class="foil" style="margin: 0; font-family: 'Frank Ruhl Libre', serif; font-size: clamp(26px, 8vw, 36px); color: var(--soft)">{{G.parashaHe}}</p>
    </div>
    <p style="margin: 0; font-size: 14px; color: var(--soft)">{{G.parashaRef}}</p>
  </section>

  <sc-if value="{{G.hasPrev}}" hint-placeholder-val="{{false}}">
    <section aria-label="{{t.catchUp}}" style="border-radius: 22px; padding: 14px 16px; border: 2px solid var(--accent-line); display: flex; align-items: center; gap: 12px; flex-wrap: wrap">
      <div style="flex: 1; min-width: 160px">
        <p class="cap" style="margin: 0">{{G.prev.title}}</p>
        <p class="serif" style="margin: 2px 0 0; font-size: 24px; font-weight: 500; line-height: 1.1">{{G.prev.name}}</p>
        <p style="margin: 2px 0 0; font-size: 13px; color: var(--soft)">{{G.prev.line}}</p>
      </div>
      <a href="{{G.prev.href}}" style="flex-shrink: 0; height: 48px; padding: 0 20px; border-radius: 24px; background: var(--pill); color: var(--on-pill); display: flex; align-items: center; font-size: 15px; font-weight: 600; text-decoration: none">{{t.continue}}</a>
    </section>
  </sc-if>
  <section aria-label="{{t.weekProgress}}" class="glass" style="border-radius: 24px; padding: 16px 16px 14px; display: flex; flex-direction: column; gap: 16px">
    <div style="display: flex; justify-content: space-between; align-items: flex-end; gap: 12px">
      <div style="min-width: 0">
        <p class="cap" style="margin: 0">{{wk.cap}}</p>
        <p class="serif count" style="margin: 4px 0 0; font-size: 36px; font-weight: 500; line-height: 1">{{wk.big}}<span style="font-family: Inter, sans-serif; font-size: 15px; font-weight: 600; margin-inline-start: 4px">{{wk.unit}}</span></p>
        <p class="count" style="margin: 5px 0 0; font-size: 13px; color: var(--soft)">{{wk.line}}</p>
      </div>
      <sc-if value="{{G.deadline.cap}}" hint-placeholder-val="{{true}}"><div style="flex-shrink: 0; text-align: end">
        <p class="cap" style="margin: 0">{{G.deadline.cap}}</p>
        <p class="serif count" style="margin: 4px 0 0; font-size: 22px; font-weight: 500; line-height: 1.05">{{G.deadline.when}}</p>
        <p class="count" style="margin: 5px 0 0; font-size: 13px; font-weight: 600; color: var(--accent)">{{G.deadline.rel}}</p>
      </div></sc-if>
    </div>
    <div role="list" style="position: relative; display: grid; grid-template-columns: repeat(7, minmax(0, 1fr))">
      <sc-if value="{{wk.hasToday}}" hint-placeholder-val="{{true}}"><span aria-hidden="true" style="{{wk.today}}"></span></sc-if>
      <span aria-hidden="true" style="position: absolute; top: 30px; height: 2px; border-radius: 1px; background: var(--line2); inset-inline-start: 7.14%; width: 85.72%"></span>
      <span aria-hidden="true" style="{{wk.fill}}"></span>
      <sc-for list="{{pts}}" as="p" hint-placeholder-count="7">
        <button role="listitem" onClick="{{p.pick}}" aria-label="{{p.aria}}" style="position: relative; min-width: 0; min-height: 80px; padding: 0 0 6px; border: none; background: none; font-family: inherit; color: var(--text); display: flex; flex-direction: column; align-items: center; gap: 4px; cursor: pointer">
          <span style="{{p.dayStyle}}">{{p.day}}</span>
          <span style="width: 100%; height: 26px; display: flex; align-items: center; justify-content: center"><span style="{{p.dot}}"><sc-if value="{{p.read}}" hint-placeholder-val="{{false}}"><svg aria-hidden="true" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="var(--bg)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"></path></svg></sc-if></span></span>
          <span style="{{p.nameStyle}}">{{p.name}}</span>
          <span class="count" style="font-size: 10px; line-height: 12px; color: var(--soft)">{{p.min}}</span>
        </button>
      </sc-for>
    </div>
    <div style="display: flex; justify-content: space-between; align-items: flex-end; gap: 12px; padding-top: 14px; border-top: 1px solid var(--line)">
      <div style="min-width: 0">
        <p class="cap" style="margin: 0">{{sel.day}}{{sel.status}}</p>
        <p class="serif" style="margin: 4px 0 0; font-size: clamp(28px, 9vw, 34px); font-weight: 500; line-height: 1; letter-spacing: -0.01em">{{sel.name}}</p>
        <p style="margin: 4px 0 0"><span lang="he" dir="rtl" style="font-family: 'Frank Ruhl Libre', serif; font-size: 18px; color: var(--soft)">{{sel.heb}}</span></p>
      </div>
      <div style="flex-shrink: 0; display: flex; gap: 16px">
        <div><p class="cap" style="margin: 0">{{t.verses}}</p><p class="count" style="margin: 3px 0 0; font-size: 15px; font-weight: 600; white-space: nowrap">{{sel.verses}}</p></div>
        <div><p class="cap" style="margin: 0">{{t.duration}}</p><p class="count" style="margin: 3px 0 0; font-size: 15px; font-weight: 600; white-space: nowrap">{{sel.min}} {{t.min}}</p></div>
      </div>
    </div>
  </section>
  <div style="margin-top: -14px; display: flex; flex-direction: column; gap: 4px; padding: 0 4px">
    <p style="margin: 0; font-size: 12.5px; line-height: 1.45; color: var(--soft)">{{G.candleNote}}</p>
    <sc-if value="{{G.hochaana}}" hint-placeholder-val="{{false}}"><p style="margin: 0; font-size: 14px; font-weight: 600; line-height: 1.45; color: var(--accent)">{{t.hrToday}}</p></sc-if>
    <sc-if value="{{G.friday}}" hint-placeholder-val="{{false}}">
      <a href="V2-Imprimer.dc.html" style="min-height: 44px; display: flex; align-items: center; gap: 8px; color: var(--accent); font-size: 14px; font-weight: 600; text-decoration: none"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V3h12v6"></path><rect x="3" y="9" width="18" height="8" rx="2"></rect><path d="M7 14h10v7H7z"></path></svg><span>{{t.printRest}}</span></a>
    </sc-if>
  </div>

  <sc-if value="{{notFinished}}" hint-placeholder-val="{{true}}">
    <div style="display: flex; gap: 10px">
      <a href="{{readHref}}" style="flex: 1; min-width: 0; height: 56px; border-radius: 28px; background: var(--pill); color: var(--on-pill); display: flex; align-items: center; justify-content: center; gap: 10px; text-decoration: none; font-size: 16px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; padding: 0 18px"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" style="flex-shrink: 0"><path d="M6 4l14 8-14 8z" fill="currentColor"></path></svg><span style="display: flex; flex-direction: column; align-items: flex-start; min-width: 0; line-height: 1.15"><span style="max-width: 100%; overflow: hidden; text-overflow: ellipsis">{{readLabel}}</span><span class="count" style="font-size: 12.5px; font-weight: 500; opacity: 0.7">{{readMin}}</span></span></a>
      <button onClick="{{markRead}}" aria-label="{{markLabel}}" class="glass" style="flex-shrink: 0; height: 56px; padding: 0 18px; border-radius: 28px; color: var(--text); display: flex; align-items: center; gap: 8px; font-family: Inter, sans-serif; font-size: 15px; font-weight: 600"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"></path></svg><span>{{t.stRead}}</span></button>
    </div>
  </sc-if>
  <sc-if value="{{finished}}" hint-placeholder-val="{{false}}">
    <div class="rise" style="text-align: center; display: flex; flex-direction: column; gap: 8px; align-items: center">
      <p class="serif" style="margin: 0; font-size: 30px; font-weight: 500">{{t.doneAll}}</p>
      <p style="margin: 0; color: var(--soft); font-size: 14px">{{G.allReadLine}}</p>
    </div>
  </sc-if>

<sc-if value="{{G.hasMeguila}}" hint-placeholder-val="{{false}}">
    <section aria-label="{{t.meguila}}" class="glass" style="border-radius: 22px; padding: 14px 16px; display: flex; flex-direction: column; gap: 8px">
      <p class="cap" style="margin: 0">{{G.meguila.when}}</p>
      <div style="display: flex; align-items: baseline; justify-content: space-between; gap: 12px">
        <h2 class="serif" style="margin: 0; font-size: 24px; font-weight: 500; line-height: 1.15">{{G.meguila.name}}</h2>
        <span lang="he" dir="rtl" style="flex-shrink: 0; font-family: 'Frank Ruhl Libre', serif; font-size: 18px; color: var(--soft)">{{G.meguila.he}}</span>
      </div>
      <p style="margin: 0; font-size: 14px; line-height: 1.5; color: var(--soft)">{{G.meguila.note}}</p>
      <div style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap">
        <a href="{{G.meguila.href}}" style="min-height: 44px; padding: 0 20px; border-radius: 22px; display: inline-flex; align-items: center; background: var(--text); color: var(--bg); font-size: 15px; font-weight: 600; text-decoration: none">{{t.read}}</a>
        <span style="flex: 1; min-width: 0; font-size: 13px; color: var(--soft)">{{G.meguila.label}}</span>
      </div>
    </section>
  </sc-if>

  <section aria-label="{{t.haftaraAndHalakhot}}" style="display: flex; flex-direction: column">
    <sc-if value="{{G.hasHaftara}}" hint-placeholder-val="{{true}}">
      <a href="{{G.haftara.href}}" style="min-height: 64px; padding: 10px 0; display: flex; align-items: center; gap: 12px; border-top: 1px solid var(--line); color: var(--text); text-decoration: none">
        <span style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px">
          <span class="cap">{{hCap}}</span>
          <span class="serif" style="font-size: 22px; font-weight: 500; line-height: 1.15">{{G.haftara.ref}}</span>
          <sc-if value="{{G.haftara.hasReason}}" hint-placeholder-val="{{false}}"><span style="font-size: 12px; color: var(--soft)">{{G.haftara.reason}}</span></sc-if>
          <sc-if value="{{G.haftara.hasExtra}}" hint-placeholder-val="{{false}}"><span style="font-size: 12px; color: var(--soft)">{{G.haftara.extra}}</span></sc-if>
        </span>
        <sc-if value="{{G.haftara.todo}}" hint-placeholder-val="{{true}}"><span style="flex-shrink: 0; font-size: 13px; font-weight: 600; color: var(--accent)">{{hRead}}</span></sc-if>
        <sc-if value="{{G.haftara.done}}" hint-placeholder-val="{{false}}"><span style="flex-shrink: 0; font-size: 13px; font-weight: 600; color: var(--soft)">{{t.stRead}}</span></sc-if>
      </a>
    </sc-if>
    <sc-if value="{{G.haftara.hasContexte}}" hint-placeholder-val="{{false}}">
      <button onClick="{{toggleCtx}}" aria-expanded="{{ctxAria}}" style="align-self: flex-start; min-height: 44px; padding: 0; border: none; background: none; color: var(--accent); font-family: inherit; font-size: 13px; font-weight: 600; display: inline-flex; align-items: center; gap: 6px"><span>{{ctxLabel}}</span><span style="{{ctxChev}}"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"></path></svg></span></button>
      <sc-if value="{{ctxOpen}}" hint-placeholder-val="{{false}}">
        <div class="glass" style="border-radius: 20px; padding: 14px 16px 4px; margin-bottom: 12px; display: flex; flex-direction: column">
          <p class="cap" style="margin: 0">{{ctxCap}}</p>
          <p style="margin: 2px 0 8px; font-size: 12px; line-height: 1.45; color: var(--soft)">{{ctxHint}}</p>
          <sc-for list="{{ctx}}" as="c" hint-placeholder-count="5">
            <div style="display: flex; gap: 10px; padding-top: 10px; border-top: 1px solid var(--line)">
              <span class="count" aria-hidden="true" style="flex-shrink: 0; width: 18px; padding-top: 3px; font-size: 12px; font-weight: 700; color: var(--accent)">{{c.n}}</span>
              <div style="flex: 1; min-width: 0; display: flex; flex-direction: column">
                <p lang="{{ctxLang}}" style="margin: 0; font-size: 15px; line-height: 1.6"><sc-for list="{{c.segs}}" as="g" hint-placeholder-count="1"><span>{{g.t}}</span><sc-if value="{{g.sup}}" hint-placeholder-val="{{false}}"><sup style="font-size: 10.5px; line-height: 0; font-weight: 700; color: var(--accent); padding: 0 1px 0 2px">{{g.sup}}</sup></sc-if></sc-for></p>
                <button onClick="{{c.toggle}}" aria-expanded="{{c.aria}}" style="align-self: flex-start; min-height: 44px; padding: 0; border: none; background: none; font-family: inherit; display: inline-flex; align-items: center"><span style="padding: 4px 10px; border-radius: 12px; border: 1px solid var(--line2); background: var(--bg2); color: var(--accent); font-size: 12px; font-weight: 600; display: inline-flex; align-items: center; gap: 5px"><span>{{c.label}}</span><span style="{{c.chev}}"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"></path></svg></span></span></button>
                <sc-if value="{{c.open}}" hint-placeholder-val="{{false}}">
                  <div style="display: flex; flex-direction: column; gap: 6px; padding-bottom: 12px">
                    <sc-for list="{{c.sources}}" as="q" hint-placeholder-count="2">
                      <div style="border-radius: 12px; background: var(--hl); padding: 8px 12px; display: flex; flex-direction: column; gap: 2px">
                        <span style="display: flex; align-items: baseline; gap: 6px"><sc-if value="{{q.note}}" hint-placeholder-val="{{false}}"><span aria-hidden="true" style="flex-shrink: 0; font-size: 12px; font-weight: 700; color: var(--accent)">{{q.note}}</span></sc-if><a href="{{q.lien}}" style="font-size: 12.5px; font-weight: 600; line-height: 1.4; overflow-wrap: anywhere">{{q.ref}}</a></span>
                        <sc-if value="{{q.hasCitation}}" hint-placeholder-val="{{true}}"><p lang="he" dir="rtl" style="margin: 0; font-family: 'Frank Ruhl Libre', serif; font-size: 17px; line-height: 1.7; color: var(--text)">{{q.citation}}</p></sc-if>
                      </div>
                    </sc-for>
                  </div>
                </sc-if>
              </div>
            </div>
          </sc-for>
        </div>
      </sc-if>
    </sc-if>
    <a href="V2-Halakhot.dc.html" style="min-height: 64px; padding: 10px 0; display: flex; align-items: center; gap: 12px; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); color: var(--text); text-decoration: none">
      <span style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px">
        <span class="cap">{{t.halakhotCap}}</span>
        <span class="serif" style="font-size: 22px; font-weight: 500; line-height: 1.15">{{t.halakhotTitle}}</span>
        <span style="font-size: 12px; color: var(--soft)">{{t.halakhotSub}}</span>
      </span>
      <span class="flip" style="flex-shrink: 0; display: inline-flex; color: var(--soft)"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"></path></svg></span>
    </a>
  </section>

  <sc-if value="{{G.hasCarnet}}" hint-placeholder-val="{{false}}">
    <section aria-label="{{t.notebook}}" style="display: flex; flex-direction: column">
      <h2 class="cap" style="margin: 0 0 4px">{{G.stLabel}}</h2>
      <sc-for list="{{G.carnet}}" as="k" hint-placeholder-count="2">
        <a href="{{k.href}}" style="min-height: 52px; display: flex; align-items: center; justify-content: space-between; gap: 12px; border-top: 1px solid var(--line); color: var(--text); text-decoration: none">
          <span class="serif" style="flex: 1; min-width: 0; font-size: 20px; font-weight: 500">{{k.name}}</span>
          <span style="flex-shrink: 0; width: 64px; height: 5px; border-radius: 3px; background: var(--line)"><span style="{{k.bar}}"></span></span>
          <span class="count" style="flex-shrink: 0; font-size: 13px; font-weight: 600; color: var(--soft)">{{k.label}}</span>
        </a>
      </sc-for>
    </section>
  </sc-if>
  <section style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px">
    <div class="glass" style="border-radius: 22px; padding: 16px; display: flex; flex-direction: column; gap: 6px">
      <p class="cap" style="margin: 0; display: flex; align-items: center; gap: 6px">{{t.streak}}</p>
      <p class="serif" style="margin: 0; font-size: 32px; font-weight: 500; line-height: 1">{{G.streak}} <span style="font-family: Inter, sans-serif; font-size: 13px; font-weight: 500; color: var(--soft)">{{t.weeks}}</span></p>
    </div>
    <a href="V2-Annee.dc.html" class="glass" style="border-radius: 22px; padding: 16px; display: flex; flex-direction: column; gap: 6px; color: var(--text); text-decoration: none">
      <p class="cap" style="margin: 0">{{t.thisYear}}</p>
      <p class="serif" style="margin: 0; font-size: 32px; font-weight: 500; line-height: 1">{{G.yearDone}}<span style="font-size: 20px; color: var(--soft)">/54</span> <span style="font-family: Inter, sans-serif; font-size: 13px; font-weight: 500; color: var(--soft)">{{t.finishedPl}}</span></p>
      <span style="display: block; height: 5px; border-radius: 3px; background: var(--line); margin-top: 10px"><span style="{{yearBar}}"></span></span>
    </a>
  </section>

  <section aria-label="{{t.nextParashiyot}}" style="display: flex; flex-direction: column; gap: 4px">
    <h2 class="cap" style="margin: 0 0 6px">{{t.nextParashiyot}}</h2>
    <sc-for list="{{next}}" as="w" hint-placeholder-count="3">
      <a href="{{w.href}}" aria-disabled="{{w.locked}}" style="display: flex; align-items: center; gap: 12px; min-height: 64px; padding: 8px 0; border-top: 1px solid var(--line); color: var(--text); text-decoration: none">
        <span style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px">
          <span style="display: flex; align-items: baseline; gap: 10px; flex-wrap: wrap"><span class="serif" style="font-size: 22px; font-weight: 500; line-height: 1.1">{{w.name}}</span><span lang="he" dir="rtl" style="font-family: 'Frank Ruhl Libre', serif; font-size: 17px; color: var(--soft)">{{w.heb}}</span></span>
          <span style="font-size: 12px; color: var(--soft)">{{w.when}}</span><span style="font-size: 12px; color: var(--soft)">{{w.ref}}</span>
        </span>
        <sc-if value="{{w.canRead}}" hint-placeholder-val="{{true}}"><span style="flex-shrink: 0; font-size: 13px; font-weight: 600; color: var(--accent)">{{t.readAhead}}</span></sc-if>
      </a>
    </sc-for>
  </section>
</main>
</div>
${SM_NAV('accueil')}
<sc-if value="{{showToast}}" hint-placeholder-val="{{false}}">
  <div style="position: absolute; left: 16px; right: 16px; bottom: 82px; display: flex; justify-content: center; z-index: 6; pointer-events: none">
    <div class="toast glass" role="status" style="width: 100%; max-width: 420px; padding: 14px 18px; border-radius: 22px; box-shadow: var(--shadow); display: flex; justify-content: space-between; gap: 10px; font-size: 14px; font-weight: 600">
      <span>{{toastLine}}</span><span class="count" style="flex-shrink: 0; color: var(--soft)">−{{toastMin}} {{t.min}}</span>
    </div>
  </div>
</sc-if>
</div>
`,
  make: function () {
const THEMES = SM_THEMES, rootVars = SM_ROOTVARS;
const ALYOT = (window.SM_ALYOT && SM_ALYOT()) || [{"name": "Rishon", "heb": "רִאשׁוֹן", "day": "Dimanche", "verses": "28:10 – 22", "min": 5}, {"name": "Sheni", "heb": "שֵׁנִי", "day": "Lundi", "verses": "29:1 – 17", "min": 6}, {"name": "Shlishi", "heb": "שְׁלִישִׁי", "day": "Mardi", "verses": "29:18 – 30:13", "min": 12}, {"name": "Revi'i", "heb": "רְבִיעִי", "day": "Mercredi", "verses": "30:14 – 27", "min": 5}, {"name": "Hamishi", "heb": "חֲמִישִׁי", "day": "Jeudi", "verses": "30:28 – 31:16", "min": 12}, {"name": "Shishi", "heb": "שִׁשִּׁי", "day": "Vendredi", "verses": "31:17 – 42", "min": 10}, {"name": "Shvi'i", "heb": "שְׁבִיעִי", "day": "Shabbat", "verses": "31:43 – 32:3", "min": 6}];
const READER = 'V2-Lecteur.dc.html';

class Component extends DCLogic {
  componentWillUnmount() { clearInterval(this.cnt); clearTimeout(this.tt); }
  st() { const s = this.state || {}; const total = (d) => { const sec = ALYOT.slice(d).reduce((a, x) => a + (x.sec || x.min * 60), 0); return sec ? Math.max(1, Math.round(sec / 60)) : 0; }; const done = s.done ?? (APP.get('done') ?? 0); return { mode: this.props.mode || 'clair', done, sel: Math.min(6, s.sel ?? done), shown: s.shown ?? total(done), toast: !!s.toast, total, toastName: s.toastName, toastMin: s.toastMin }; }
  markRead() {
    const s = this.st(); if (s.done >= 7) return;
    const target = s.total(s.done + 1), from = s.shown;
    this.setState({ done: s.done + 1, sel: Math.min(6, s.done + 1), toast: true, toastName: SM_ALYA(s.done), toastMin: ALYOT[s.done].min });
    clearInterval(this.cnt); const t0 = performance.now();
    this.cnt = setInterval(() => { const p = Math.min(1, (performance.now() - t0) / 700); this.setState({ shown: Math.round(from + (target - from) * p) }); if (p >= 1) clearInterval(this.cnt); }, 30);
    clearTimeout(this.tt); this.tt = setTimeout(() => this.setState({ toast: false }), 2400);
  }
  renderVals() {
    const s = this.st();
    if (!this._x) this._x = { mr: () => this.markRead(), rs: () => this.setState({ done: 2, sel: 2, shown: undefined, toast: false }) };
    const special = !!(window.SM_PLAN && SM_PLAN().special);
    /* Prochaine séance selon le rythme choisi : une alya, plusieurs, ou toute la paracha */
    const t = SM_TR(), F = SM_FMT, plan = window.SM_PLAN ? SM_PLAN() : { rh: 0, from: Math.min(s.done, 6), to: Math.min(s.done, 6), today: new Date().getDay() };
    /* Le jour de l'Alya choisie : celui de sa séance (2 ou 3 séances, la Paracha d'un coup) ; aucun en lecture libre */
    const sSel = (plan.sessions || [{ from: s.sel, to: s.sel, day: s.sel }]).find(x => s.sel >= x.from && s.sel <= x.to);
    const a = { ...ALYOT[s.sel], name: SM_ALYA(s.sel), day: special ? t.beforeST : !sSel ? '' : sSel.day === 6 ? t.shabbat : SM_WEEKDAY(sSel.day) };
    a.day = a.day ? a.day.charAt(0).toUpperCase() + a.day.slice(1) + ' · ' : ''; a.heb = SM_HEB(a.name, a.heb);
    const from = Math.min(s.done, 6), late = s.done < 7 ? (plan.late || 0) : 0;
    /* En retard : le bouton enchaîne ce qui reste jusqu'à la séance d'aujourd'hui (pas de reproche, un seul geste) */
    const to = Math.max(from, plan.to, late > 0 && plan.dueToday !== undefined ? Math.min(6, plan.dueToday) : -1);
    const status = s.sel < s.done ? t.stRead : (late > 0 && s.sel >= from && s.sel < from + late) ? t.stLate : (s.sel >= from && s.sel <= to) ? (plan.rh === 0 && s.sel === plan.today ? t.stToday : t.stToRead) : t.stLater;
    const today = ALYOT[from];
    const readLabel = from === to ? F(t.readOne, { name: SM_ALYA(from) }) : (from === 0 && to === 6) ? t.readAll : (to === 6 && plan.rh === 1) ? t.readRest : SM_ALYA(from) + ' – ' + SM_ALYA(to);   /* deux noms et la durée : « Lire » se lit dans le bouton ▶ */
    /* La Haftara et son contexte : des phrases numérotées ; sous chacune, ses sources (en notes), repliées. Tout est replié par défaut. */
    const G0 = window.SM_G ? SM_G() : {}, haftara = G0.haftara || {};
    const ctxOpen = !!(this.state && this.state.ctx), ctxSrc = (this.state && this.state.ctxSrc) || {};
    const chevron = (on) => 'display: inline-flex; flex-shrink: 0; transition: transform .2s ease; transform: rotate(' + (on ? 180 : 0) + 'deg)';
    const ctxLang = ((haftara.contexte || [])[0] || {}).lang || 'fr';
    const ctx = (haftara.contexte || []).map((c, i) => { const on = !!ctxSrc[i], n = c.sources.length;
      const fin = (x) => (ctxLang === 'fr' ? x.replace(/ ([;:?!»])/g, ' $1').replace(/« /g, '« ') : x);
      return { n: i + 1, text: fin(c.text), segs: (c.segs || [{ t: c.text, sup: '' }]).map(g => ({ t: fin(g.t), sup: g.sup })), sources: c.sources, open: on, aria: String(on), chev: chevron(on),
        label: F(c.notes ? (n > 1 ? t.ctxNotesN : t.ctxNotes1) : (n > 1 ? t.ctxSourcesN : t.ctxSources1), { n }),
        toggle: () => { const o = (this.state && this.state.ctxSrc) || {}; this.setState({ ctxSrc: Object.assign({}, o, { [i]: !o[i] }) }); } }; });
    const ctxVals = { ctx, ctxLang, ctxChev: chevron(ctxOpen), ctxCap: t.ctxCap, ctxHint: ctx.some(c => c.segs.some(g => g.sup)) ? t.ctxHintNotes : t.ctxHint,
      ctxOpen, ctxAria: String(ctxOpen), ctxLabel: ctxOpen ? t.ctxHide : t.ctxCap, toggleCtx: () => this.setState({ ctx: !ctxOpen }),
      hCap: F(t.haftaraCap, { rite: haftara.rite || '' }), hRead: F(t.readMin, { min: haftara.min || 0 }) };
    /* La frise de la semaine : un point par Alya ; pleine et cochée = lue, contour = à lire maintenant, pointillé = en retard,
       petit point = à venir. Au-dessus, le jour de chaque séance selon le rythme (une Alya par jour, la Paracha d'un coup,
       2 ou 3 séances ; rien en lecture libre ni avant Sim'hat Torah) ; une bande marque la séance d'aujourd'hui.
       Dessous, le nom et la durée. Toucher un point montre son Alya. */
    const lateTo = from + late - 1, todayIdx = plan.today, sess = plan.special ? [] : (plan.sessions || []);
    const sToday = sess.find(x => x.day === todayIdx);
    const pts = [0, 1, 2, 3, 4, 5, 6].map(i => { const read = i < s.done, now = !read && i >= from && i <= to, isLate = !read && late > 0 && i <= lateTo, on = i === s.sel;
      const size = read ? 16 : on ? 18 : now || isLate ? 14 : 8;
      const dot = 'display: flex; align-items: center; justify-content: center; box-sizing: border-box; width: ' + size + 'px; height: ' + size + 'px; border-radius: 50%; transition: all .25s ease; ' +
        (read ? 'background: var(--accent-line);' : isLate ? 'border: 2px dashed var(--accent-line); background: var(--bg);' : now ? 'border: 3px solid var(--accent-line); background: var(--bg);' : 'background: var(--line2);') +
        (on ? ' box-shadow: 0 0 0 5px var(--hl);' : '');
      const se = sess.find(x => x.from === i), inToday = !!sToday && i >= sToday.from && i <= sToday.to;
      const day = se ? (se.day === 6 ? t.shabbatShort : SM_WEEKDAY(se.day, 'short').replace('.', '')) : '';
      return { pick: () => this.setState({ sel: i }), dot, read, day, name: SM_ALYA(i), min: ALYOT[i] ? ALYOT[i].min + ' ' + t.min : '',
        aria: SM_ALYA(i) + ' · ' + (read ? t.stRead : isLate ? t.stLate : now ? t.stToRead : t.stLater) + (ALYOT[i] ? ' · ' + ALYOT[i].min + ' ' + t.min : ''),
        dayStyle: 'height: 14px; font-size: 10.5px; line-height: 14px; letter-spacing: 0.04em; text-transform: uppercase; white-space: nowrap; ' + (inToday ? 'font-weight: 800; color: var(--accent);' : 'font-weight: 600; color: var(--soft);'),
        nameStyle: 'max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 11px; line-height: 14px; ' + (on ? 'font-weight: 700; color: var(--text);' : read ? 'font-weight: 600; color: var(--text);' : 'font-weight: 500; color: var(--soft);') }; });
    const fillTo = Math.min(s.done, 6);
    const wk = { hasToday: !!sToday && s.done < 7, today: sToday ? 'position: absolute; top: -4px; bottom: 0; border-radius: 14px; background: var(--hl); opacity: 0.7; inset-inline-start: calc(' + (sToday.from / 7 * 100).toFixed(2) + '% + 2px); width: calc(' + ((sToday.to - sToday.from + 1) / 7 * 100).toFixed(2) + '% - 4px)' : '',
      cap: s.done >= 7 ? t.weekProgress : t.remaining, big: s.done >= 7 ? '7/7' : s.shown, unit: s.done >= 7 ? '' : t.min,
      line: (s.done >= 7 ? G0.allReadLine || t.doneAll : F(t.wkLine, { n: s.done })) + (late > 0 ? F(late === 1 ? t.wkLate1 : t.wkLateN, { n: late }) : ''),
      fill: 'position: absolute; top: 30px; height: 2px; border-radius: 1px; background: var(--accent-line); inset-inline-start: 7.14%; transition: width .4s ease; width: ' + (fillTo / 7 * 100).toFixed(2) + '%' };
    const readSec = ALYOT.slice(from, to + 1).reduce((a, x) => a + (x.sec || x.min * 60), 0);
    const progVals = { pts, wk, readMin: Math.max(1, Math.round(readSec / 60)) + ' ' + t.min };
    progVals.yearBar = 'display: block; height: 100%; border-radius: 3px; background: var(--accent-line); width: ' + Math.round(((window.SM_G ? G0.yearDone : 0) || 0) / 54 * 100) + '%';
    return { ...ctxVals, ...progVals, next: window.SM_NEXT ? SM_NEXT().map(w => ({ ...w, locked: !w.canRead })) : [], themeClass: 'th-' + s.mode, isParch: s.mode === 'parchemin', rootStyle: rootVars(s.mode),
      sel: { ...a, status }, today, minLeft: s.shown, markRead: this._x.mr, reset: this._x.rs, readLabel, markLabel: F(t.markRead, { name: SM_ALYA(from) }), toastLine: F(t.toast, { name: s.toastName || '' }), readHref: 'V2-Lecteur.dc.html?par=0&alya=' + from + '&to=' + to,
      finished: s.done >= 7, notFinished: s.done < 7, showToast: s.toast, toastName: s.toastName || '', toastMin: s.toastMin || 0 };
  }
}

return Component;
  }
};
