'use strict';
/* ============================================================
   MECHANIC 4 · MEND THE LETTER
   Find the wrong lines (too formal, wrong closing, grammar
   slip, no contraction tone) and choose the right patch.
   ============================================================ */
MECH.mend = {
  async run(root, task, next) {
    const L = cloneL(task.letter);
    const faults = L.parts.map((p, i) => (p.fix ? i : -1)).filter((i) => i >= 0);
    const fixed = new Set();
    let wrongTaps = 0, wrongFix = 0, open = false;
    root.insertAdjacentHTML('beforeend', taskHead('mend', task.intro, task.introId));
    const box = document.createElement('div'); box.className = 'mend card pop-in';
    box.innerHTML = `<div class="mend-top"><span>🩹 Problems fixed: <b class="mf">0</b>/${faults.length}</span><span class="mend-taps"></span></div>
      <div class="mend-letter"></div>${UI.tr(L.sumId)}<div class="mend-panel"></div>`;
    root.appendChild(box);
    const wrap = $('.mend-letter', box), panel = $('.mend-panel', box);
    const render = () => {
      wrap.innerHTML = renderLetter(L);
      $$('.lp', wrap).forEach((el) => {
        const i = +el.dataset.i;
        if (fixed.has(i)) el.classList.add('fixed');
        else { el.classList.add('pickable'); el.tabIndex = 0; }
        if (wrongTaps >= 3 && faults.includes(i) && !fixed.has(i)) el.classList.add('hint');
        el.onclick = () => tap(i, el);
        el.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(i, el); } };
      });
      $('.mf', box).textContent = fixed.size;
      $('.mend-taps', box).textContent = wrongTaps ? `❌ ${wrongTaps} wrong tap${wrongTaps > 1 ? 's' : ''}` : '';
    };
    let doneRes;
    const allDone = new Promise((r) => { doneRes = r; });
    const tap = (i, el) => {
      if (open) return;
      if (fixed.has(i)) { UI.toast('✨ Already mended!'); return; }
      const p = L.parts[i];
      if (!p.fix) {
        wrongTaps++; Sound.play('bad'); UI.shake(el);
        el.classList.add('fine'); setTimeout(() => el.classList.remove('fine'), 900);
        UI.toast(`✔️ That ${PARTS[p.p].name.toLowerCase()} is fine.${wrongTaps === 3 ? ' 💡 Hint: the wrong lines are glowing now.' : ''}`);
        render(); return;
      }
      open = true; Sound.play('pop');
      const seg = (p.t.match(/\{([^}]+)\}/) || [])[1] || '';
      const segEl = $('.seg', el); if (segEl) segEl.classList.add('fault');
      el.classList.add('found');
      const opts = shuffle(p.fix.opts);
      panel.innerHTML = `<div class="mp card pop-in"><div class="ask-k">🔎 Found it! · ${PARTS[p.p].icon} ${esc(PARTS[p.p].name)}</div>
        <div class="ask-q">What should replace “<span class="fault">${esc(seg)}</span>”?</div>
        <div class="ask-opts">${opts.map((o, k) => `<button class="opt" data-k="${k}"><span class="opt-l">${'ABC'[k]}</span><span class="opt-t">${esc(o.t)}</span></button>`).join('')}</div><div class="mp-fb"></div></div>`;
      panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      $$('.opt', panel).forEach((b) => b.onclick = () => {
        if (b.disabled) return;
        const o = opts[+b.dataset.k], good = opts.find((x) => x.ok);
        $$('.opt', panel).forEach((x) => { x.disabled = true; if (opts[+x.dataset.k].ok) x.classList.add('right'); });
        b.classList.add(o.ok ? 'right' : 'wrong', 'picked');
        G.add('language', o.ok ? 2 : 0, 2);
        if (o.ok) { Sound.play('good'); UI.floatTxt('+2', null, null); } else {
          wrongFix++; Sound.play('bad'); UI.shake(b);
          G.miss('Mend the Letter', `“${Rich.plain(p.t.replace(/[{}]/g, ''))}”`, `${seg} → ${good.t}`, 'You chose “' + o.t + '” — ' + o.why + ' ' + p.fix.why);
        }
        $('.mp-fb', panel).innerHTML = UI.fb(o.ok ? 2 : 0, o.why) + `<div class="fb-best"><b>Why was it wrong?</b> ${esc(p.fix.why)}</div><div class="row-btns"><button class="btn primary" id="mp-ok">🩹 Patch it ›</button></div>`;
        $('#mp-ok', panel).onclick = () => {
          p.t = p.t.replace(/\{[^}]+\}/, good.t); delete p.fix;
          fixed.add(i); open = false; panel.innerHTML = '';
          Sound.play('stamp'); render();
          const pe = $(`.lp[data-i="${i}"]`, wrap); if (pe) pe.classList.add('patched');
          if (fixed.size === faults.length) doneRes();
        };
      });
    };
    render();
    await allDone;
    const spot = Math.max(0, 2 - wrongTaps * 0.5);
    G.add('language', spot, 2);
    if (wrongTaps) G.miss('Mend the Letter', 'Spotting the wrong lines', 'Tap only the lines with a mistake', `Kamu mengetuk ${wrongTaps} baris yang sebenarnya sudah benar.`);
    const perfect = !wrongTaps && !wrongFix;
    if (perfect) { award('doctor'); addCoins(3, box); }
    UI.confetti(perfect ? 50 : 20);
    panel.innerHTML = `<div class="fb ${perfect ? 'good' : 'part'} pop-in"><span>✨</span><div>The letter is mended! ${perfect ? 'Perfect — no wrong taps, no wrong patches. Letter Doctor!' : `Wrong taps: ${wrongTaps} · wrong patches: ${wrongFix}.`}<br><small>Surat pribadi: sapaan akrab, kontraksi, tenses yang tepat, dan salam penutup informal.</small></div></div>`;
    taskEnd(root, 'Next task ›', next);
  },
};
