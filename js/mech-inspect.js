'use strict';
/* ============================================================
   MECHANIC 1 · INSPECTION DESK (Papers, Please style)
   Letters slide in; stamp SEND or RETURN + the reason.
   Flaws are added at runtime to correct letters (data.js).
   ============================================================ */
const MECH = {};

MECH.inspect = {
  run(root, task, next) {
    const rules = task.rules, relaxed = Save.data.settings.relaxed;
    const pool = shuffle(task.letters), n = pool.length;
    const nBad = clamp(Math.round(n * 0.6), 1, n - 1), used = [];
    const queue = shuffle(pool.map((L, i) => {
      if (i < nBad) {
        const can = rules.filter((r) => flawCan(L, r));
        if (can.length) { const fresh = can.filter((r) => !used.includes(r)); const f = pick(fresh.length ? fresh : can); used.push(f); return applyFlaw(L, f); }
      }
      return Object.assign(cloneL(L), { flaw: null });
    }));
    let k = 0, left = task.time, mistakes = 0, combo = 0, busy = false, paused = true, timer = null, done = false, right = 0;
    root.insertAdjacentHTML('beforeend', taskHead('inspect',
      (task.rush ? '⚡ <b>' + esc(task.title || 'Rush hour') + '!</b> ' : '') + 'Letters slide onto your desk. Check every part against the rulebook. <b>SEND</b> correct personal letters; <b>RETURN</b> broken ones and say why.' + (relaxed ? ' (Relaxed mode: no timer.)' : ''),
      'Periksa setiap surat dengan buku aturan. SEND jika benar; RETURN jika ada kesalahan, lalu pilih alasannya. Pintasan: S = send, R = return, angka = alasan.'));
    const desk = document.createElement('div'); desk.className = 'desk pop-in';
    desk.innerHTML = `<aside class="rulebook card"><h4>📕 Today's rulebook</h4>
        <p class="rb-ok">A personal letter needs: 👋 a friendly greeting · 💌 an informal sign-off · ✍️ a signature · 🔀 parts in the right order${rules.includes('no-date') ? ' · 📅 a date (letters only)' : ''}.</p>
        <ul>${rules.map((r) => `<li>${FLAWS[r].icon} <b>${FLAWS[r].name}</b><small>${esc(FLAWS[r].id)}</small></li>`).join('')}</ul>
        <button class="btn sm ghost" id="rb-hb">📖 Letter parts</button></aside>
      <div class="desk-main">
        <div class="desk-top"><span class="d-count">✉️ <b>0</b>/${n}</span>${relaxed ? '<span class="d-timer">🐢 relaxed</span>' : `<span class="d-timer">⏱ <b>${left}</b>s</span>`}
          <span class="d-miss" title="Mistakes">${'<i></i>'.repeat(3)}</span><span class="d-combo"></span></div>
        ${relaxed ? '' : '<div class="d-bar"><i style="width:100%"></i></div>'}
        <div class="desk-slot"><div class="desk-wait"><p>🕊️ Coco is waiting with the mail bag…</p><button class="btn primary big" id="d-start">Open the window · start shift ›</button></div></div>
        <div class="stamps hidden"><button class="stamp-btn send" data-a="send">✅ SEND <small>S</small></button><button class="stamp-btn ret" data-a="ret">↩️ RETURN <small>R</small></button></div>
        <div class="reasons hidden"><b>Why are you returning it?</b><div>${rules.map((r, i) => `<button class="chip rs" data-r="${r}">${FLAWS[r].icon} ${FLAWS[r].name} <small>${i + 1}</small></button>`).join('')}</div><button class="btn sm ghost" id="rs-cancel">Cancel</button></div>
        <div class="citation"></div>
      </div>`;
    root.appendChild(desk);
    $('#rb-hb', desk).onclick = () => handbook('structure');
    const slot = $('.desk-slot', desk), stamps = $('.stamps', desk), reasons = $('.reasons', desk), cit = $('.citation', desk);
    const hud = () => {
      $('.d-count b', desk).textContent = Math.min(k + 1, n);
      $$('.d-miss i', desk).forEach((x, i) => x.classList.toggle('on', i < mistakes));
      $('.d-combo', desk).innerHTML = combo >= 2 ? `🔥 Combo ×${combo}` : '';
      if (!relaxed) { $('.d-timer b', desk).textContent = Math.max(0, left); $('.d-bar i', desk).style.width = (left / task.time * 100) + '%'; $('.d-timer', desk).classList.toggle('low', left <= 15); }
    };
    const show = () => {
      if (done) return;
      if (k >= n) return finish();
      busy = false; paused = false;
      const L = queue[k];
      slot.innerHTML = `<div class="desk-letter slide-in">${renderLetter(L, { stamp: pick(['🌸', '🐚', '🌺', '⛵', '🍍']) })}</div>`;
      stamps.classList.remove('hidden'); reasons.classList.add('hidden'); cit.innerHTML = '';
      Sound.play('slide'); hud();
    };
    const inkStamp = (txt, cls) => {
      const lt = $('.desk-letter', slot); if (!lt) return;
      lt.insertAdjacentHTML('beforeend', `<div class="ink ${cls}">${txt}</div>`);
      Sound.play('stamp'); desk.classList.add('thump'); setTimeout(() => desk.classList.remove('thump'), 250);
    };
    const resolveL = (action, reason) => {
      if (busy || done) return; busy = true; paused = true;
      const L = queue[k];
      let got = 0, msg = '';
      if (action === 'send') {
        if (!L.flaw) { got = 2; } else msg = `❌ This letter should be <b>RETURNED</b>: ${FLAWS[L.flaw].icon} <b>${FLAWS[L.flaw].name}</b>.<br><small>${esc(FLAWS[L.flaw].why)}</small>`;
      } else if (!L.flaw) {
        msg = `❌ This letter was <b>fine</b> — you can SEND it! It has a friendly greeting, an informal sign-off and a signature, in the right order.<br><small>Surat ini sudah benar. "${FLAWS[reason].name}" bukan masalahnya.</small>`;
      } else if (L.flaw === reason) got = 2;
      else { got = 1; msg = `🟡 Right to return it, but the real problem is ${FLAWS[L.flaw].icon} <b>${FLAWS[L.flaw].name}</b>.<br><small>${esc(FLAWS[L.flaw].why)}</small>`; }
      G.add('structure', got, 2);
      inkStamp(action === 'send' ? 'SENT ✓' : 'RETURNED', action === 'send' ? 'ok' : 'ret');
      stamps.classList.add('hidden'); reasons.classList.add('hidden');
      if (got === 2) {
        right++; combo++; Sound.play('good');
        if (combo > 0 && combo % 3 === 0) { addCoins(2, $('.d-combo', desk)); }
        hud();
        setTimeout(() => { const lt = $('.desk-letter', slot); if (lt) lt.classList.add(action === 'send' ? 'slide-out' : 'slide-back'); }, 380);
        setTimeout(() => { k++; show(); }, 820);
        return;
      }
      combo = 0; if (got === 0) { mistakes++; Sound.play('bad'); UI.shake(desk); } else Sound.play('ok');
      G.miss('Inspection Desk', `Letter from ${L.from}`, L.flaw ? `RETURN · ${FLAWS[L.flaw].name}` : 'SEND (the letter was correct)', Rich.plain(msg.replace(/<[^>]+>/g, '')));
      hud();
      slot.innerHTML = `<div class="desk-letter">${renderLetter(L, { reveal: true, stamp: '🔍' })}<div class="ink ${got ? 'part' : 'bad'}">${got ? 'ALMOST' : 'OOPS'}</div></div>`;
      cit.innerHTML = `<div class="cite-slip pop-in"><div class="cs-h">📋 CITATION · Mistake ${mistakes}${mistakes >= 3 ? ' — <i>Careful, carrier!</i>' : ''}</div><div>${msg}</div><button class="btn primary" id="cs-ok">Got it · next letter ›</button></div>`;
      $('#cs-ok', cit).onclick = () => { k++; show(); };
    };
    const finish = () => {
      if (done) return; done = true; paused = true; clearInterval(timer);
      document.removeEventListener('keydown', kd);
      const unanswered = n - k;
      for (let i = k; i < n; i++) { G.add('structure', 0, 2); G.miss('Inspection Desk', `Letter from ${queue[i].from}`, queue[i].flaw ? 'RETURN · ' + FLAWS[queue[i].flaw].name : 'SEND', 'Waktu habis sebelum surat ini diperiksa.'); }
      stamps.classList.add('hidden'); reasons.classList.add('hidden'); cit.innerHTML = '';
      const perfect = !mistakes && !unanswered && right === n;
      if (perfect) { award('eagle'); UI.confetti(50); }
      Sound.play(perfect ? 'level' : 'chime');
      if (!relaxed && left > 0 && !unanswered) addCoins(Math.ceil(left / 15), slot);
      slot.innerHTML = `<div class="desk-done pop-in"><h3>${unanswered ? '⏰ Time’s up!' : '🔔 Shift complete!'}</h3>
        <p><b>${right}</b> of ${n} letters handled perfectly · ${mistakes} mistake${mistakes === 1 ? '' : 's'}${unanswered ? ` · ${unanswered} not checked` : ''}</p>
        <p class="small">${perfect ? '🦉 Grandpa Ollie: "Not a single mistake! You have the eyes of an owl."' : '🦉 Grandpa Ollie: "Remember: greeting, informal sign-off, signature, right order!"'}</p></div>`;
      taskEnd(root, 'Next task ›', next);
    };
    const kd = (e) => {
      if (busy || done || paused || UI.modalOpen || /INPUT|TEXTAREA/.test(e.target.tagName)) return;
      const key = e.key.toLowerCase();
      if (key === 's' && !stamps.classList.contains('hidden')) resolveL('send');
      else if (key === 'r' && !stamps.classList.contains('hidden')) { reasons.classList.remove('hidden'); }
      else if (/^[1-9]$/.test(key) && !reasons.classList.contains('hidden') && rules[+key - 1]) resolveL('ret', rules[+key - 1]);
    };
    document.addEventListener('keydown', kd);
    G.cleanup.push(() => document.removeEventListener('keydown', kd));
    $$('.stamp-btn', desk).forEach((b) => b.onclick = () => {
      if (b.dataset.a === 'send') resolveL('send'); else { reasons.classList.remove('hidden'); reasons.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
    });
    $$('.rs', desk).forEach((b) => b.onclick = () => resolveL('ret', b.dataset.r));
    $('#rs-cancel', desk).onclick = () => reasons.classList.add('hidden');
    $('#d-start', desk).onclick = () => {
      Music.setMood(task.rush ? 'rush' : 'calm');
      if (!relaxed) {
        timer = setInterval(() => {
          if (paused || done || UI.modalOpen) return;
          left--; hud();
          if (left <= 10 && left > 0) Sound.play('tick');
          if (left <= 0) finish();
        }, 1000);
        G.timers.push(timer);
      }
      show();
    };
  },
};
