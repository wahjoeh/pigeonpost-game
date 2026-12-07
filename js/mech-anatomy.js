'use strict';
/* ============================================================
   MECHANIC 2 · LETTER ANATOMY
   Drag a label onto each part of the letter — or tap a label,
   then tap the part. Works with mouse, touch and keyboard.
   ============================================================ */
MECH.anatomy = {
  async run(root, task, next) {
    const L = task.letter;
    const keys = ORDER.filter((k) => k !== 'address' || L.parts.some((p) => p.p === 'address'));
    const tags = {};
    let selected = null, checked = false;
    root.insertAdjacentHTML('beforeend', taskHead('anatomy', task.intro, task.introId));
    const box = document.createElement('div'); box.className = 'anatomy card pop-in';
    box.innerHTML = `<div class="an-hint">🏷️ <b>Drag</b> a label onto a part of the letter, or <b>tap a label</b> and then <b>tap the part</b>. Every part needs a label — some labels are used twice, some not at all!</div>
      <div class="tr">Seret label ke bagian surat, atau ketuk label lalu ketuk bagiannya. Ada label yang dipakai dua kali, ada yang tidak dipakai.</div>
      <div class="an-palette">${keys.map((k) => `<button class="chip lbl tag-${k}" data-k="${k}">${PARTS[k].icon} ${esc(PARTS[k].name)}</button>`).join('')}</div>
      <div class="an-letter"></div>${UI.tr(L.sumId)}
      <div class="an-fb"></div>
      <div class="row-btns"><span class="an-count"></span><button class="btn primary" id="an-check" disabled>✔ Check my labels</button></div>`;
    root.appendChild(box);
    const wrap = $('.an-letter', box);
    const render = () => {
      wrap.innerHTML = renderLetter(L, { tags, labels: checked });
      $$('.lp', wrap).forEach((el) => {
        if (checked) { el.classList.add(tags[+el.dataset.i] === L.parts[+el.dataset.i].p ? 'right' : 'wrong'); return; }
        el.classList.add('pickable'); el.tabIndex = 0;
        el.onclick = () => assign(+el.dataset.i);
        el.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); assign(+el.dataset.i); } };
      });
      const done = Object.keys(tags).length;
      $('.an-count', box).textContent = checked ? '' : `${done}/${L.parts.length} labelled`;
      $('#an-check', box).disabled = checked || done < L.parts.length;
    };
    const assign = (i, k = selected) => {
      if (checked) return;
      if (!k) { UI.toast('🏷️ Pick a label first!'); UI.shake($('.an-palette', box)); return; }
      if (tags[i] === k) delete tags[i]; else tags[i] = k;
      Sound.play('pop'); render();
      const el = $(`.lp[data-i="${i}"]`, wrap); if (el) el.classList.add('stuck');
    };
    const select = (k) => {
      selected = selected === k ? null : k;
      $$('.lbl', box).forEach((b) => b.classList.toggle('on', b.dataset.k === selected));
    };
    // drag & drop with pointer events (mouse + touch); a short tap = select
    $$('.lbl', box).forEach((b) => {
      b.addEventListener('pointerdown', (e) => {
        if (checked) return;
        const sx = e.clientX, sy = e.clientY; let ghost = null;
        const mv = (ev) => {
          if (!ghost && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 8) {
            ghost = document.createElement('div'); ghost.className = 'drag-ghost chip tag-' + b.dataset.k; ghost.innerHTML = b.innerHTML;
            document.body.appendChild(ghost);
          }
          if (ghost) {
            ev.preventDefault();
            ghost.style.left = ev.clientX + 'px'; ghost.style.top = ev.clientY + 'px';
            $$('.lp', wrap).forEach((x) => x.classList.remove('over'));
            const over = document.elementFromPoint(ev.clientX, ev.clientY);
            const lp = over && over.closest('.an-letter .lp'); if (lp) lp.classList.add('over');
          }
        };
        const up = (ev) => {
          document.removeEventListener('pointermove', mv); document.removeEventListener('pointerup', up);
          if (ghost) {
            ghost.remove();
            const over = document.elementFromPoint(ev.clientX, ev.clientY), lp = over && over.closest('.an-letter .lp');
            if (lp) assign(+lp.dataset.i, b.dataset.k);
            $$('.lp', wrap).forEach((x) => x.classList.remove('over'));
            b.dataset.dragged = '1'; setTimeout(() => { b.dataset.dragged = ''; }, 50);
          }
        };
        document.addEventListener('pointermove', mv, { passive: false }); document.addEventListener('pointerup', up);
      });
      b.addEventListener('click', () => { if (b.dataset.dragged) return; select(b.dataset.k); });
    });
    render();
    await new Promise((res) => { $('#an-check', box).onclick = res; });
    checked = true;
    let right = 0;
    const wrong = [];
    L.parts.forEach((p, i) => { if (tags[i] === p.p) right++; else wrong.push({ p, i, got: tags[i] }); });
    G.add('structure', right, L.parts.length);
    render();
    $('.an-palette', box).classList.add('done');
    wrong.forEach((w) => G.miss('Letter Anatomy', '“' + Rich.plain(w.p.t).slice(0, 60) + '”', PARTS[w.p.p].name, `You labelled it ${PARTS[w.got].name}. ${PARTS[w.p.p].d}`));
    const perfect = !wrong.length;
    Sound.play(perfect ? 'good' : 'ok');
    if (perfect) { UI.confetti(30); addCoins(3, $('#an-check', box)); }
    $('.an-fb', box).innerHTML = UI.fb(perfect ? 2 : right >= L.parts.length - 2 ? 1 : 0, `${right} of ${L.parts.length} labels correct.`)
      + (wrong.length ? `<ul class="an-why">${wrong.map((w) => `<li><b>“${esc(Rich.plain(w.p.t).slice(0, 48))}${w.p.t.length > 48 ? '…' : ''}”</b> is the ${PARTS[w.p.p].icon} <b>${esc(PARTS[w.p.p].name)}</b>, not ${PARTS[w.got].icon} ${esc(PARTS[w.got].name)}.<small>${esc(PARTS[w.p.p].d)}</small></li>`).join('')}</ul>` : '');
    $('#an-check', box).remove();
    for (const q of task.qs || []) {
      await ask(root, { kicker: '🧠 Quick question', q: q.q, tr: q.qId, opts: q.opts, skill: q.skill || 'reading', where: 'Letter Anatomy' });
    }
    taskEnd(root, 'Next task ›', next);
  },
};
