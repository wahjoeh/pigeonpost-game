'use strict';
/* ============================================================
   MECHANIC 6 · WRITE BACK
   The player types a short personal letter; the rule-based
   checker (data.js) finds each part, the purpose expression,
   the tone and the mechanics, with colour highlights.
   ============================================================ */
MECH.write = {
  async run(root, task, next) {
    const names = task.name ? [].concat(task.name) : null;
    const nm = names ? names[0] : 'Rina';
    const toV = task.to ? VILLAGERS[task.to] : null;
    const purposes = purposeList(task);
    const max = 6;
    root.insertAdjacentHTML('beforeend', taskHead('write', task.task, task.taskId,
      `<div class="pp-tags">${purposes.map((p) => `<span class="pill">${PURPOSES[p].icon} ${esc(PURPOSES[p].name)} · <i>${esc(PURPOSES[p].ex)}</i></span>`).join('')}<span class="pill">📏 ${task.min}–${task.max} words</span></div>`));
    const box = document.createElement('div'); box.className = 'writer card pop-in form-' + task.form;
    const chipRow = (label, list, kind) => `<div class="st-row"><small>${label}</small>${list.map((s) => `<button class="chip st" data-kind="${kind}">${esc(s.replace('{name}', nm))}</button>`).join('')}</div>`;
    const purposeStarters = [].concat(...purposes.map((p) => STARTERS.purpose[p] || []));
    box.innerHTML = `<div class="wr-to">${toV ? face(task.to) : face(COCO)}<div><small>To</small><b>${esc(toV ? toV.name : task.toName || nm)}</b>${task.form === 'email' ? `<small class="wr-mail">✉️ ${esc((toV ? toV.name : nm).toLowerCase().replace(/[^a-z]/g, ''))}@lumi.post</small>` : `<small>${{ postcard: '🏞️ Postcard', card: '🎴 Card', note: '🗒️ Note', letter: '✉️ Letter' }[task.form] || ''}</small>`}</div></div>
      <div class="starters">
        ${chipRow('👋 Greeting', STARTERS.greeting, 'line')}
        ${chipRow('💬 Opening', STARTERS.opening, 'text')}
        ${chipRow('🎯 Purpose', purposeStarters, 'text')}
        ${chipRow('🔚 Closing', STARTERS.closing, 'text')}
        ${chipRow('💌 Sign-off', STARTERS.close, 'line')}
      </div>
      <div class="pad"><textarea rows="9" maxlength="1400" spellcheck="true" placeholder="Hi ${esc(nm)},&#10;How are you? …&#10;&#10;Love,&#10;${esc(firstName())}"></textarea>
        <div class="space"><i></i></div></div>
      <div class="wb-tools"><span class="wc">0 words</span><button class="btn sm ghost ex">💡 Show a model letter</button></div>
      <div class="model hidden"><b>Model (another student's letter):</b><div class="model-t">${highlightReply(task.model, task)}</div><small>Seeing the model lowers your writing points a little (×0.75). Write your OWN letter — don't copy!</small></div>
      <div class="wr-res"></div>
      <div class="row-btns"><button class="btn ghost skip">Skip (0 pts)</button><button class="btn primary chk">✔ Check my letter</button><button class="btn good send hidden">🕊️ Send it!</button></div>`;
    root.appendChild(box);
    const ta = $('textarea', box);
    let last = null, sawModel = false;
    const wc = () => {
      const n = words(ta.value).length;
      $('.wc', box).textContent = `${n} / ${task.max} words`;
      $('.wc', box).classList.toggle('over', n > task.max);
      $('.space i', box).style.width = Math.min(100, n / task.max * 100) + '%';
      $('.space', box).classList.toggle('full', n > task.max);
    };
    ta.addEventListener('input', () => { wc(); $('.send', box).classList.add('hidden'); if (Math.random() < 0.5) Sound.play('key'); });
    $$('.st', box).forEach((b) => b.onclick = () => {
      const s = b.textContent, pos = ta.selectionStart != null ? ta.selectionStart : ta.value.length;
      const before = ta.value.slice(0, pos), after = ta.value.slice(pos);
      let ins = s;
      if (b.dataset.kind === 'line') ins = (before && !/\n$/.test(before) ? '\n' : '') + s + '\n';
      else ins = (before && !/[\s]$/.test(before) ? ' ' : '') + s + ' ';
      ta.value = before + ins + after;
      const cur = (before + ins).length; ta.focus(); ta.setSelectionRange(cur, cur); wc();
      $('.send', box).classList.add('hidden');
    });
    $('.ex', box).onclick = () => { $('.model', box).classList.toggle('hidden'); sawModel = true; };
    $('.chk', box).onclick = () => {
      const t = ta.value.trim();
      if (words(t).length < 5) { UI.shake(ta); UI.toast('✍️ Write a little more first!'); return; }
      last = checkReply(t, task);
      const ratio = last.passed / last.total;
      $('.wr-res', box).innerHTML = `<div class="score-pill ${ratio >= 0.85 ? 'good' : ratio >= 0.6 ? 'part' : 'bad'}">${last.passed}/${last.total} checks</div>
        <ul class="checks">${last.checks.map((c) => `<li class="${c.ok ? 'ok' : 'no'}">${c.ok ? '✅' : '⚠️'} ${c.icon} ${esc(c.label)}${c.ok ? '' : `<small>${esc(c.tip)}</small>`}</li>`).join('')}</ul>
        <div class="hl-legend">${HL_LEGEND.map(([k, l]) => `<mark class="${k}">${l}</mark>`).join('')}</div>
        <div class="hl-preview">${highlightReply(t, task)}</div>`;
      Sound.play(ratio >= 0.85 ? 'good' : 'ok');
      $('.send', box).classList.remove('hidden');
      $('.send', box).textContent = ratio >= 0.85 ? '🕊️ Send it!' : `🕊️ Send it anyway (${last.passed}/${last.total})`;
      $('.wr-res', box).scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };
    const result = await new Promise((resolve) => {
      $('.send', box).onclick = () => resolve('send');
      $('.skip', box).onclick = () => resolve('skip');
    });
    $$('button, textarea', box).forEach((b) => { b.disabled = true; });
    box.classList.add('answered');
    if (result === 'skip') {
      G.add('writing', 0, max);
      G.miss('Write Back', task.task, task.model, 'You skipped the writing task.');
    } else {
      const ratio = last.passed / last.total;
      const pts = Math.round(ratio * max * (sawModel ? 0.75 : 1) * 10) / 10;
      G.add('writing', pts, max);
      last.checks.filter((c) => !c.ok).forEach((c) => G.miss('Write Back', c.icon + ' ' + c.label, Rich.plain(task.model).replace(/\n/g, ' / '), c.tip));
      if (last.passed === last.total) award('writer');
      if (ratio >= 0.85) { addCoins(sawModel ? 2 : 5, box); if (task.to) addHeart(task.to); }
      // the pigeon flies off with the letter
      const bird = document.createElement('div'); bird.className = 'fly-bird'; bird.textContent = '🕊️';
      document.body.appendChild(bird); Sound.play('flap'); setTimeout(() => Sound.play('coo'), 500); setTimeout(() => bird.remove(), 2200);
      const mood = ratio >= 0.85 ? 'love' : ratio >= 0.6 ? 'happy' : 'confused';
      const who = task.to || null;
      const react = document.createElement('div'); react.className = 'react card pop-in';
      react.innerHTML = `${who ? face(who, { mood, size: 'xl' }) : face(COCO, { mood, size: 'xl' })}
        <div class="bubble"><b>${esc(who ? VILLAGERS[who].name : 'Coco')}:</b> “${esc(pick(REACT[mood]))}”<small>${mood === 'love' ? 'Suratmu lengkap dan hangat!' : mood === 'happy' ? 'Bagus! Perbaiki bagian bertanda ⚠️ lain kali.' : 'Suratmu masih kurang beberapa bagian penting — lihat daftar ⚠️.'}</small></div>`;
      await wait(900);
      root.appendChild(react);
    }
    taskEnd(root, 'Continue ›', next);
  },
};
