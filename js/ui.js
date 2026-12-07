'use strict';
/* ============================================================
   UI: screens, modal, toasts, vocab pop-ups, the letter
       renderer, the reusable question card, XP/coins/badges
   ============================================================ */
let G = null; // the current day being played

const UI = {
  show(id) {
    $$('.screen').forEach((s) => s.classList.toggle('active', s.id === 'screen-' + id));
    window.scrollTo(0, 0);
  },
  modal(html, { cls = '', close = true, onClose = null } = {}) {
    const m = $('#modal'), card = $('.modal-card', m);
    card.className = 'modal-card pop-in ' + cls;
    card.innerHTML = (close ? '<button class="m-x" title="Close">✕</button>' : '') + html;
    m.classList.remove('hidden');
    m._onClose = onClose; m._closable = close;
    const x = $('.m-x', card); if (x) x.onclick = () => UI.close();
    card.scrollTop = 0;
    return card;
  },
  get modalOpen() { return !$('#modal').classList.contains('hidden'); },
  close() {
    const m = $('#modal'); if (m.classList.contains('hidden')) return;
    m.classList.add('hidden'); Voice.stop();
    const f = m._onClose; m._onClose = null; if (f) f();
  },
  toast(html, type = '') {
    const t = document.createElement('div'); t.className = 'toast ' + type; t.innerHTML = html;
    $('#toasts').appendChild(t);
    setTimeout(() => t.classList.add('out'), 2800); setTimeout(() => t.remove(), 3300);
  },
  tr(text) { return text ? `<div class="tr">${esc(text)}</div>` : ''; },
  say(text, who) {
    const v = VILLAGERS[who] || {};
    return `<button class="say" data-say="${esc(Rich.plain(text))}" data-g="${v.g || 'f'}" data-p="${v.pitch || 1}" title="Listen">🔊</button>`;
  },
  floatTxt(txt, x, y, cls = '') {
    const f = document.createElement('div'); f.className = 'float-xp ' + cls; f.textContent = txt;
    f.style.left = (x == null ? window.innerWidth / 2 : x) + 'px'; f.style.top = (y == null ? window.innerHeight / 2 : y) + 'px';
    document.body.appendChild(f); setTimeout(() => f.remove(), 1300);
  },
  setTr(on) {
    Save.data.settings.tr = on; Save.save();
    document.body.classList.toggle('show-tr', on);
    $$('.tr-btn').forEach((b) => b.classList.toggle('on', on));
  },
  banner(kicker, title, sub = '', icon = '📮') {
    const old = $('.fx-banner'); if (old) old.remove();
    const b = document.createElement('div');
    b.className = 'fx-banner';
    b.innerHTML = `<div class="fxb-card"><span class="fxb-ic">${icon}</span><small>${esc(kicker)}</small><b>${esc(title)}</b>${sub ? `<span>${esc(sub)}</span>` : ''}</div>`;
    document.body.appendChild(b);
    Sound.play('chime');
    setTimeout(() => b.remove(), 2000);
  },
  confetti(n = 70) {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const box = document.createElement('div'); box.className = 'confetti';
    const bits = ['🌸', '✉️', '💌', '⭐', '🍃', '✨'];
    for (let i = 0; i < n; i++) {
      const p = document.createElement('i');
      if (i % 4 === 0) { p.textContent = pick(bits); p.className = 'em'; } else p.style.background = pick(['#f7a8c4', '#ffd57e', '#9fd8c8', '#b8c6ff', '#ffb38a', '#d7b8ff']);
      p.style.left = Math.random() * 100 + '%';
      p.style.animationDelay = Math.random() * 0.6 + 's'; p.style.animationDuration = 2 + Math.random() * 1.8 + 's';
      p.style.setProperty('--r', (Math.random() * 720 - 360) + 'deg'); p.style.setProperty('--x', (Math.random() * 160 - 80) + 'px');
      box.appendChild(p);
    }
    document.body.appendChild(box); setTimeout(() => box.remove(), 4400);
  },
  shake(el) { if (!el) return; el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); setTimeout(() => el.classList.remove('shake'), 500); },
  fb(s, text) {
    const cls = s === 2 ? 'fb good' : s === 1 ? 'fb part' : 'fb bad';
    const icon = s === 2 ? '✅' : s === 1 ? '🟡' : '❌';
    return `<div class="${cls}"><span>${icon}</span><div>${esc(Rich.plain(text))}</div></div>`;
  },
};

/* ---------- letter renderer ----------
   opts: labels (show part names), reveal (inspection answer), fault (show {wrong} segments),
         tags (object index -> part key chosen by the player), cls */
const meText = (t) => String(t).replace(/\{me\}/g, firstName());
function letterText(t, opts = {}) {
  let h = Rich.html(meText(t));
  h = h.replace(/%%/g, '<span class="smudge" title="The ink is smudged">≈≈≈≈</span>');
  h = h.replace(/\{([^}]+)\}/g, opts.fault ? '<span class="fault">$1</span>' : '<span class="seg">$1</span>');
  return h;
}
function renderLetter(L, opts = {}) {
  const tags = opts.tags || {};
  const partHtml = (p, i) => {
    const tag = opts.labels ? p.p : tags[i];
    const T = tag ? PARTS[tag] : null;
    const bad = opts.reveal && L.badAt === i ? ' bad' : '';
    return `<div class="lp lp-${p.p}${bad}" data-i="${i}">${T ? `<span class="lp-tag tag-${tag}">${T.icon} ${esc(T.name)}</span>` : '<span class="lp-tag empty"></span>'}<span class="lp-t">${letterText(p.t, opts)}</span></div>`;
  };
  let inner = '';
  L.parts.forEach((p, i) => {
    if (opts.reveal && L.ghost && L.ghost.at === i) inner += ghostLine(L.ghost.p);
    inner += partHtml(p, i);
  });
  if (opts.reveal && L.ghost && L.ghost.at >= L.parts.length) inner += ghostLine(L.ghost.p);
  const cls = `ltr ltr-${L.form} ${opts.cls || ''}`;
  if (L.form === 'email') {
    const h = L.head || {};
    return `<div class="${cls}"><div class="em-bar"><span></span><span></span><span></span><b>✉️ LumiMail</b></div>
      <div class="em-head"><div><small>From</small> ${esc(h.from || '')}</div><div><small>To</small> ${esc(h.to || '')}</div><div><small>Subject</small> <b>${esc(h.subject || '')}</b></div></div>
      <div class="em-body">${inner}</div></div>`;
  }
  if (L.form === 'postcard') {
    return `<div class="${cls}"><div class="pc-msg">${inner}</div><div class="pc-side"><div class="pc-stamp">${opts.stamp || '🌺'}</div><div class="pc-pm">LUMI ✦ POST</div>
      <div class="pc-addr">${(L.addr || []).map((a) => `<div>${letterText(a)}</div>`).join('')}</div></div></div>`;
  }
  if (L.form === 'card') return `<div class="${cls}"><div class="card-deco">❀ ✿ ❀</div>${inner}<div class="card-deco">✿ ❀ ✿</div></div>`;
  return `<div class="${cls}">${L.form === 'note' ? '<div class="note-pin">📌</div>' : ''}${inner}</div>`;
}
function ghostLine(p) { return `<div class="lp ghost"><span class="lp-t">⚠️ Missing: ${PARTS[p].icon} ${esc(PARTS[p].name)}</span></div>`; }

/* ---------- reusable multiple-choice card ----------
   opts: [{ t, ok?, part?, why }]  → resolves { s: 0|1|2, opt } after "Next" */
function ask(root, { kicker = '', q, tr = '', opts, skill, max = 2, where = '', cls = '', notes = false, after = null, nextLabel = 'Next ›' }) {
  return new Promise((resolve) => {
    const list = shuffle(opts).map((o) => Object.assign({ s: o.ok ? 2 : o.part ? 1 : 0 }, o));
    const box = document.createElement('div');
    box.className = 'ask card pop-in ' + cls + (notes ? ' notes' : '');
    box.innerHTML = `${kicker ? `<div class="ask-k">${kicker}</div>` : ''}<div class="ask-q">${Rich.html(q)}</div>${UI.tr(tr)}
      <div class="ask-opts">${list.map((o, i) => `<button class="opt" data-i="${i}"><span class="opt-l">${'ABCDE'[i]}</span><span class="opt-t">${notes ? letterText(o.t) : Rich.html(o.t)}</span></button>`).join('')}</div>
      <div class="ask-fb"></div>`;
    root.appendChild(box);
    box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    const choose = (b) => {
      if (box.dataset.done) return; box.dataset.done = 1;
      const o = list[+b.dataset.i];
      const best = list.find((x) => x.s === 2);
      $$('.opt', box).forEach((x) => { x.disabled = true; if (list[+x.dataset.i].s === 2) x.classList.add('right'); });
      b.classList.add(o.s === 2 ? 'right' : o.s === 1 ? 'part' : 'wrong', 'picked');
      const got = (o.s / 2) * max;
      if (skill && G) G.add(skill, got, max);
      Sound.play(o.s === 2 ? 'good' : o.s === 1 ? 'ok' : 'bad');
      if (o.s === 2) { const r = b.getBoundingClientRect(); UI.floatTxt('+' + got, r.right - 40, r.top); if (G) G.streak++; } else { UI.shake(b); if (G) G.streak = 0; }
      if (o.s < 2 && where && G) G.miss(where, q, best ? meText(best.t) : '', 'You chose: “' + Rich.plain(meText(o.t)).replace(/\n/g, ' / ') + '” — ' + o.why);
      let html = UI.fb(o.s, o.why || '');
      if (o.s < 2 && best) html += `<div class="fb-best"><b>Best answer:</b> ${notes ? letterText(best.t) : Rich.html(best.t)}<br><small>${esc(best.why)}</small></div>`;
      const fbBox = $('.ask-fb', box);
      fbBox.innerHTML = html + (after ? `<div class="ask-after">${after(o)}</div>` : '') + `<div class="row-btns"><button class="btn primary nx">${nextLabel}</button></div>`;
      $('.nx', fbBox).onclick = () => { $('.nx', fbBox).remove(); box.classList.add('answered'); resolve({ s: o.s, opt: o }); };
      fbBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };
    $$('.opt', box).forEach((b) => { b.onclick = () => choose(b); });
  });
}

/* a big "continue" button at the end of a task */
function taskEnd(root, label, next) {
  const b = document.createElement('div'); b.className = 'row-btns center task-end pop-in';
  b.innerHTML = `<button class="btn primary big">${label}</button>`;
  root.appendChild(b); b.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  $('button', b).onclick = () => { b.remove(); next(); };
}
/* a header card for each task */
function taskHead(type, intro, introId, extra = '') {
  const T = TASK_INFO[type];
  return `<div class="task-head card pop-in"><div class="th-ic">${T.icon}</div><div><small>${esc(T.name)}</small><p>${Rich.html(intro || '')}</p>${UI.tr(introId || T.id)}${extra}</div></div>`;
}

/* ---------- XP, coins, hearts, badges ---------- */
function rankOf(xp) {
  let r = RANKS[0], i = 0; RANKS.forEach((x, k) => { if (xp >= x[0]) { r = x; i = k; } });
  return { name: r[1], icon: r[2], idx: i, next: RANKS[i + 1] ? RANKS[i + 1][0] : null, from: r[0] };
}
function addXP(n) {
  const before = rankOf(Save.data.xp).idx;
  Save.data.xp += n; Save.save();
  const now = rankOf(Save.data.xp);
  if (now.idx > before) setTimeout(() => { UI.toast(`${now.icon} Promotion! You are now a <b>${now.name}</b>.`, 'gold'); Sound.play('level'); }, 900);
}
function addCoins(n, el) {
  if (!n) return;
  Save.data.coins += n; Save.save();
  if (G) { G.coins += n; updateHud(); }
  let x = null, y = null;
  if (el) { const r = el.getBoundingClientRect(); x = r.left + r.width / 2; y = r.top; }
  UI.floatTxt('+' + n + ' 🪙', x, y, 'coin'); Sound.play('coin');
}
function addHeart(vid, n = 1) {
  if (!VILLAGERS[vid]) return;
  const before = Save.data.hearts[vid] || 0;
  Save.data.hearts[vid] = Math.min(5, before + n); Save.save();
  if (Save.data.hearts[vid] > before) UI.toast(`${VILLAGERS[vid].e} ${esc(VILLAGERS[vid].name)} likes you more! ${'❤️'.repeat(Save.data.hearts[vid])}`);
  if (Save.data.hearts[vid] >= 5) award('friend');
}
function award(id) {
  if (Save.data.badges[id] || !BADGES[id]) return false;
  Save.data.badges[id] = Date.now(); Save.save();
  const b = BADGES[id];
  setTimeout(() => { UI.toast(`<span class="tb-ic">${b.icon}</span> Badge unlocked: <b>${esc(b.name)}</b>`, 'gold'); Sound.play('fanfare'); }, 700);
  return true;
}
function stampCount() { return Object.keys(Save.data.stamps).length; }
function giveStamp(id) {
  if (Save.data.stamps[id]) return false;
  Save.data.stamps[id] = Date.now(); Save.save();
  if (stampCount() >= 12) award('album');
  return true;
}

/* ---------- global click handlers ---------- */
document.addEventListener('click', (e) => {
  Sound.init();
  const say = e.target.closest('[data-say]');
  if (say) { e.stopPropagation(); Voice.say(say.dataset.say, { gender: say.dataset.g || 'f', pitch: +say.dataset.p || 1 }); return; }
  const vw = e.target.closest('[data-vw]');
  if (vw && !vw.closest('.lp.pickable')) { e.stopPropagation(); showWord(vw.dataset.vw, vw); return; }
  if (!e.target.closest('#vw-pop')) $('#vw-pop').classList.add('hidden');
  if (e.target.id === 'modal' && $('#modal')._closable) UI.close();
  if (e.target.closest('button')) Sound.play('click');
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { if (UI.modalOpen && $('#modal')._closable) UI.close(); $('#vw-pop').classList.add('hidden'); }
});

function showWord(key, el) {
  const v = Rich.vocabFor(key); if (!v) return;
  const pop = $('#vw-pop');
  const isNew = !Save.data.words[key];
  if (isNew) {
    Save.data.words[key] = 1; Save.save();
    $$(`[data-vw="${CSS.escape(key)}"]`).forEach((x) => x.classList.add('seen'));
    if (Object.keys(Save.data.words).length >= 25) award('words');
  }
  pop.innerHTML = `<div class="vw-h"><b>${esc(key)}</b> ${UI.say(key)} ${isNew ? '<span class="vw-new">+ Word Bank</span>' : ''}</div>
    <div class="vw-d">${esc(v.d)}</div><div class="vw-id">🇮🇩 ${esc(v.id)}</div><div class="vw-ex">“${esc(v.ex)}”</div>`;
  pop.classList.remove('hidden');
  const r = el.getBoundingClientRect(), pw = Math.min(300, window.innerWidth - 20);
  pop.style.width = pw + 'px';
  pop.style.left = clamp(r.left + r.width / 2 - pw / 2, 10, window.innerWidth - pw - 10) + 'px';
  const below = r.bottom + 8, ph = pop.offsetHeight;
  pop.style.top = (below + ph > window.innerHeight - 10 ? Math.max(10, r.top - ph - 8) : below) + 'px';
  if (isNew) Sound.play('pop');
}
