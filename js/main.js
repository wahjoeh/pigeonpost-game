'use strict';
/* ============================================================
   MAIN: title, profile, village hub, calendar, the day flow,
         shift report, handbook, word bank, badges, settings,
         villagers, post office (decorations, shop, album)
   ============================================================ */
const dayIdx = (d) => DAYS.indexOf(d);
const dayOpen = (d) => Save.data.unlockAll || dayIdx(d) === 0 || (Save.data.stars[DAYS[dayIdx(d) - 1].id] || 0) >= 1;
const nextDay = () => DAYS.find((d) => dayOpen(d) && !(Save.data.stars[d.id] >= 1)) || DAYS.filter(dayOpen).pop() || DAYS[0];
const hubSeason = () => nextDay().season;
function setSeason(s) { document.body.dataset.season = s; Music.setSeason(s); }

/* ---------- title ---------- */
function showTitle() {
  Village.unmount(); Music.stop();
  setSeason(hubSeason());
  const env = Array.from({ length: 9 }, (_, i) => `<span class="t-env" style="--d:${i * 0.9}s;--x:${(i * 11 + 4) % 96}%">${['✉️', '💌', '📮', '🌸', '✉️', '🍃', '💌', '✨', '📬'][i]}</span>`).join('');
  $('#screen-title').innerHTML = `<div class="title-sky">${env}<div class="t-sun"></div><div class="t-hills"></div></div>
    <div class="title-box pop-in">
      <div class="t-badge">SMA · English · Personal Letters</div>
      <div class="t-bird">🕊️</div>
      <h1>Pigeon <span>Post</span></h1>
      <p class="t-sub">You’re the new mail carrier on <b>Lumi Island</b>. Inspect the mail, deliver smudged letters, mend messy ones and write back to your villager friends.</p>
      <div class="t-steps">${Object.values(TASK_INFO).map((t) => `<span>${t.icon}<small>${t.name}</small></span>`).join('')}</div>
      <button class="btn primary big" id="t-go">${Save.data.name ? 'Continue as ' + esc(firstName()) : 'Start your first day'} ›</button>
      ${Save.data.name ? '<button class="btn ghost" id="t-new">New carrier</button>' : ''}
      <div class="t-foot">🎧 Sound on · Letters · Emails · Postcards · Cards · Reading · Listening · Writing · Grammar</div>
    </div>`;
  UI.show('title');
  $('#t-go').onclick = () => { Sound.init(); Music.start('calm'); Sound.play('coo'); if (Save.data.name) showHub(); else profile(); };
  const n = $('#t-new'); if (n) n.onclick = () => { Sound.init(); profile(true); };
}

/* ---------- profile ---------- */
function profile(fresh = false) {
  let look = fresh ? 0 : Save.data.look || 0;
  const card = UI.modal(`<div class="prof"><h2>🪪 Mail carrier ID card</h2>
    <p class="tr" style="display:block">Ketik namamu dan pilih karakter pengantar suratmu.</p>
    <label>Your name <input id="pf-name" maxlength="24" value="${fresh ? '' : esc(Save.data.name)}" placeholder="e.g. Dewi Anggraini"></label>
    <div class="looks">${LOOKS.map((l, i) => `<button class="look${i === look ? ' on' : ''}" data-i="${i}" style="--cap:${l.cap}">${face({ e: l.e, c: l.c }, { size: 'lg' })}<i class="cap"></i></button>`).join('')}</div>
    ${fresh && Save.data.name ? '<p class="warn">⚠️ A new carrier resets your progress.</p>' : ''}
    <button class="btn primary big" id="pf-go">Get my mail bag ›</button></div>`, { close: !!Save.data.name });
  $$('.look', card).forEach((b) => b.onclick = () => { look = +b.dataset.i; $$('.look', card).forEach((x) => x.classList.toggle('on', x === b)); Sound.play('pop'); });
  const inp = $('#pf-name', card); inp.focus();
  const go = () => {
    const nm = inp.value.trim().replace(/\s+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    if (nm.length < 2) { UI.shake(inp); return; }
    if (fresh) Save.data = freshData(Save.data.settings);
    Save.data.name = nm; Save.data.look = look; Save.save();
    UI.close(); Music.start('calm'); showHub();
    if (!Save.data.days) setTimeout(() => dayIntro(DAYS[0]), 600);
  };
  $('#pf-go', card).onclick = go;
  inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
}

/* ---------- village hub ---------- */
function showHub() {
  if (G) { cleanupDay(); G = null; }
  Rich.day = null; Music.setMood('calm');
  const season = hubSeason(); setSeason(season);
  const rk = rankOf(Save.data.xp);
  const prog = rk.next ? Math.round((Save.data.xp - rk.from) / (rk.next - rk.from) * 100) : 100;
  const nd = nextDay(), passed = DAYS.filter((d) => Save.data.stars[d.id] >= 1).length;
  $('#screen-hub').innerHTML = `<header class="topbar">
      <div class="me">${myFace({ size: 'lg' })}<div><b>${esc(Save.data.name)}</b><span>${rk.icon} ${rk.name} · ${Save.data.xp} XP</span><div class="bar"><i style="width:${prog}%"></i></div></div></div>
      <div class="stats"><span title="Coins">🪙 ${Save.data.coins}</span><span title="Stamps">🏷️ ${stampCount()}</span><span title="Days passed">📬 ${passed}/${DAYS.length}</span><span title="Words">📚 ${Object.keys(Save.data.words).length}</span></div>
      <div class="tools"><button class="hbtn" id="h-hb" title="Handbook">📖<span>Handbook</span></button><button class="hbtn" id="h-wb" title="Word Bank">📚<span>Words</span></button>
        <button class="hbtn" id="h-bd" title="Badges">🏅</button><button class="hbtn tr-btn" id="h-tr" title="Indonesian translation">ID</button><button class="hbtn" id="h-set" title="Settings">⚙️</button></div>
    </header>
    <div class="hub">
      <div class="map-col"><div class="map-head"><h2>${SEASONS[season].icon} Lumi Island · ${SEASONS[season].name}</h2><span class="small">Walk with ⬆⬇⬅➡ / WASD or tap. Visit the 🏤 Post Office to start work, or knock on a friend’s door.</span></div>
        <div class="map-box"></div></div>
      <aside class="side">
        <div class="today card"><small>📬 Today’s mail</small><h3>Day ${nd.n} · ${nd.icon} ${esc(nd.title)}</h3><p>${SEASONS[nd.season].icon} ${esc(SEASONS[nd.season].sub)}</p>
          <div class="today-tasks">${nd.tasks.map((t) => `<span title="${esc(TASK_INFO[t.type].name)}">${TASK_INFO[t.type].icon}</span>`).join('')}</div>
          <button class="btn primary big" id="h-go">Start the shift ›</button></div>
        <div class="cal card"><h4>📅 Calendar</h4>${SEASON_ORDER.map((s) => `<div class="cal-s"><b>${SEASONS[s].icon} ${SEASONS[s].name}</b><small>${esc(SEASONS[s].sub)}</small>
          <div class="cal-days">${DAYS.filter((d) => d.season === s).map((d) => { const open = dayOpen(d), st = Save.data.stars[d.id] || 0; return `<button class="cd ${open ? '' : 'locked'} ${d === nd ? 'now' : ''}" data-id="${d.id}" ${open ? '' : 'disabled'} title="${esc(d.title)}"><span>${open ? d.icon : '🔒'}</span><small>Day ${d.n}</small><i>${'★'.repeat(st)}${'☆'.repeat(3 - st)}</i></button>`; }).join('')}</div></div>`).join('')}</div>
        <div class="extras">
          <button class="extra" id="x-rush"><span>⚡</span><div><b>Sorting Rush</b><small>Endless letter sorting · best ${Save.data.rushBest || 0}</small></div></button>
          <button class="extra" id="x-po"><span>🏤</span><div><b>My Post Office</b><small>Decorate · stamp shop · album</small></div></button>
          <button class="extra" id="x-vb"><span>🐾</span><div><b>Villagers</b><small>Who lives where? Friendship hearts</small></div></button>
        </div>
        <label class="teacher"><input type="checkbox" id="x-unlock" ${Save.data.unlockAll ? 'checked' : ''}> 👩‍🏫 Teacher mode: unlock all days</label>
        <p class="small center">ℹ️ All villagers, people, shops and places on Lumi Island are fictional.</p>
      </aside></div>`;
  UI.show('hub');
  Village.mount($('#screen-hub .map-box'), { season, mode: 'hub', start: [12, 4], onDoor: hubDoor });
  $('#h-go').onclick = () => dayIntro(nd);
  $$('.cd').forEach((b) => b.onclick = () => dayIntro(DAYS.find((d) => d.id === b.dataset.id)));
  $('#h-hb').onclick = () => handbook();
  $('#h-wb').onclick = wordBank; $('#h-bd').onclick = badgesView; $('#h-set').onclick = settings;
  $('#h-tr').onclick = () => UI.setTr(!Save.data.settings.tr);
  $('#x-rush').onclick = () => { Village.unmount(); Rush.start(); };
  $('#x-po').onclick = () => postOffice('room');
  $('#x-vb').onclick = villagersBook;
  $('#x-unlock').onchange = (e) => { Save.data.unlockAll = e.target.checked; Save.save(); showHub(); };
  UI.setTr(Save.data.settings.tr);
}
function hubDoor(id) {
  if (id === 'post') {
    const nd = nextDay();
    const m = UI.modal(`<div class="center">${face('ollie', { size: 'xl', mood: 'happy' })}<h3>🏤 The Post Office</h3>
      <p>🦉 “Ah, ${esc(firstName())}! The mail bag for <b>Day ${nd.n} · ${esc(nd.title)}</b> is ready.”</p>
      <div class="row-btns center"><button class="btn ghost" id="po-room">🏡 My office</button><button class="btn primary" id="po-go">Start the shift ›</button></div></div>`);
    $('#po-go', m).onclick = () => dayIntro(nd);
    $('#po-room', m).onclick = () => postOffice('room');
  } else villagerCard(id);
}
function villagerCard(id) {
  const v = VILLAGERS[id], h = Save.data.hearts[id] || 0;
  UI.modal(`<div class="vcard">${face(id, { size: 'xl', mood: h >= 3 ? 'love' : 'happy' })}<h2>${esc(v.name)}</h2><p class="small">${v.icon} ${esc(v.house)} · ${esc(v.job)}</p>
    <p>${esc(v.about)}</p>${UI.tr(v.aboutId)}<div class="hearts">${'❤️'.repeat(h)}${'🤍'.repeat(5 - h)}</div>
    <p class="small">Deliver letters, answer voice mail and write good replies to make friends!</p></div>`);
  Sound.play('door');
}
function villagersBook() {
  UI.modal(`<div class="vbook"><h2>🐾 Villagers of Lumi Island</h2><div class="vb-grid">${Object.entries(VILLAGERS).map(([id, v]) => { const h = Save.data.hearts[id] || 0; return `<div class="vb-it">${face(id, { size: 'lg' })}<div><b>${esc(v.name)}</b><small>${v.icon} ${esc(v.house)}</small><em>${esc(v.job)}</em><p>${esc(v.about)}</p>${UI.tr(v.aboutId)}<span>${'❤️'.repeat(h)}${'🤍'.repeat(5 - h)}</span></div></div>`; }).join('')}</div></div>`, { cls: 'wide' });
}

/* ---------- a day ---------- */
function dayIntro(d) {
  if (!d || !dayOpen(d)) return;
  Rich.day = d;
  const m = UI.modal(`<div class="intro">
    <div class="in-h">${face('ollie', { size: 'xl', mood: 'happy' })}<div><small>${SEASONS[d.season].icon} ${SEASONS[d.season].name} · Day ${d.n}</small><h2>${d.icon} ${esc(d.title)}</h2></div></div>
    <p class="speech">🦉 “${esc(d.intro.replace('{name}', firstName()))}”</p>${UI.tr(d.introId)}
    <div class="in-tasks">${d.tasks.map((t, i) => `<div class="it"><span>${TASK_INFO[t.type].icon}</span><b>${i + 1}. ${esc(TASK_INFO[t.type].name)}</b><small>${esc(TASK_INFO[t.type].id)}</small></div>`).join('')}</div>
    <div class="in-stamp">Reward stamp: <span class="stamp-art">${d.stamp.e}</span> ${esc(d.stamp.name)} ${Save.data.stamps['day-' + d.id] ? '✓' : ''}</div>
    <div class="row-btns center"><button class="btn primary big" id="in-go">Let’s go! ›</button></div></div>`, { cls: 'wide' });
  $('#in-go', m).onclick = () => { UI.close(); startDay(d); };
  Sound.play('coo');
}
function cleanupDay() {
  if (!G) return;
  G.timers.forEach(clearInterval); G.timers = [];
  G.cleanup.forEach((f) => { try { f(); } catch (e) { /* ignore */ } }); G.cleanup = [];
  Voice.stop(); Village.unmount();
}
function startDay(d) {
  Village.unmount();
  Rich.day = d; setSeason(d.season);
  G = {
    day: d, ti: 0, coins: 0, streak: 0, review: [], timers: [], cleanup: [],
    sk: { structure: [0, 0], reading: [0, 0], listening: [0, 0], language: [0, 0], writing: [0, 0] },
    add(skill, got, max) { if (!this.sk[skill]) return; this.sk[skill][0] += Math.max(0, got); this.sk[skill][1] += max; updateHud(); },
    miss(where, q, a, why) { const pq = Rich.plain(q); if (!this.review.some((r) => r.where === where && r.q === pq)) this.review.push({ where, q: pq, a: Rich.plain(a || ''), why: Rich.plain(why || '') }); },
  };
  $('#hud-day').innerHTML = `<span class="hd-ic">${d.icon}</span><div><b>Day ${d.n} · ${esc(d.title)}</b><small>${SEASONS[d.season].icon} ${SEASONS[d.season].name}</small></div>`;
  UI.show('play');
  runTask();
}
function runPct() {
  if (!G) return 0;
  let got = 0, max = 0;
  Object.values(G.sk).forEach(([g, mx]) => { got += g; max += mx; });
  return max ? clamp(Math.round((got / max) * 100), 0, 100) : 0;
}
function updateHud() {
  if (!G) return;
  $('#hud-track').innerHTML = G.day.tasks.map((t, i) => `<div class="pip ${i < G.ti ? 'done' : i === G.ti ? 'now' : ''}"><span>${i < G.ti ? '✓' : TASK_INFO[t.type].icon}</span><small>${TASK_INFO[t.type].name}</small></div>`).join('<i class="pip-line"></i>');
  $('#hud-score').textContent = runPct() + '%';
  $('#hud-coins').textContent = '🪙 ' + G.coins;
}
function runTask() {
  cleanupDay();
  if (G.ti >= G.day.tasks.length) return finishDay();
  const task = G.day.tasks[G.ti], T = TASK_INFO[task.type];
  updateHud(); Music.setMood('calm');
  UI.banner(`Task ${G.ti + 1} of ${G.day.tasks.length}`, T.icon + ' ' + T.name, T.id, T.icon);
  const root = $('#stage');
  root.innerHTML = ''; root.className = 'stage-' + task.type;
  window.scrollTo(0, 0);
  const myG = G;
  MECH[task.type].run(root, task, () => {
    if (!G || G !== myG) return;
    G.ti++; runTask();
  });
}
function leaveDay() {
  const m = UI.modal(`<div class="center"><h3>Go back to the village?</h3><p>Today’s progress will be lost.</p>
    <div class="row-btns center"><button class="btn ghost" id="lv-no">Keep working</button><button class="btn primary" id="lv-yes">Leave</button></div></div>`);
  $('#lv-no', m).onclick = () => UI.close();
  $('#lv-yes', m).onclick = () => { UI.close(); showHub(); };
}
function finishDay() {
  const d = G.day, pct = runPct();
  const stars = pct >= 90 ? 3 : pct >= 75 ? 2 : pct >= PASS ? 1 : 0;
  const prevStars = Save.data.stars[d.id] || 0;
  Save.data.stars[d.id] = Math.max(prevStars, stars);
  Save.data.best[d.id] = Math.max(Save.data.best[d.id] || 0, pct);
  Save.data.days = (Save.data.days || 0) + 1;
  Save.save();
  addXP(pct);
  const bonus = Math.round(pct / 4) + stars * 5;
  Save.data.coins += bonus; Save.save();
  const newStamp = stars >= 1 && giveStamp('day-' + d.id);
  award('first');
  SEASON_ORDER.forEach((s) => { if (DAYS.filter((x) => x.season === s).every((x) => Save.data.stars[x.id] >= 1)) award(s); });
  if (DAYS.filter((x) => Save.data.stars[x.id] === 3).length >= 5) award('stars');
  const root = $('#stage'); root.className = 'stage-report'; root.innerHTML = '';
  G.ti = d.tasks.length; updateHud();
  const nd = DAYS[dayIdx(d) + 1];
  root.innerHTML = `<div class="report card pop-in">
    <div class="rp-head">${face('ollie', { size: 'xl', mood: stars >= 2 ? 'love' : stars ? 'happy' : 'confused' })}<div><small>Shift report · Day ${d.n}</small><h2>${d.icon} ${esc(d.title)}</h2>
      <div class="rp-stars">${[1, 2, 3].map((i) => `<i class="${i <= stars ? 'on' : ''}" style="--d:${i * 0.25}s">★</i>`).join('')}</div>
      <p class="rp-pct"><b>${pct}%</b> ${stars ? (stars === 3 ? '· Outstanding!' : stars === 2 ? '· Great work!' : '· Passed!') : `· You need ${PASS}% to pass. Try again!`}</p></div></div>
    <div class="rp-rew"><span>🪙 +${G.coins + bonus} coins</span><span>✨ +${pct} XP</span>${newStamp ? `<span class="stamp-new"><span class="stamp-art">${d.stamp.e}</span> New stamp: ${esc(d.stamp.name)}!</span>` : ''}</div>
    <h3>Skills</h3><div class="rp-skills">${Object.entries(G.sk).filter(([, v]) => v[1] > 0).map(([k, v]) => { const p = Math.round(v[0] / v[1] * 100); return `<div class="rsk"><span>${SKILLS[k].icon} ${SKILLS[k].name}<small>${SKILLS[k].id}</small></span><div class="bar"><i style="width:${p}%"></i></div><b>${p}%</b></div>`; }).join('')}</div>
    <h3>📝 Things to review ${G.review.length ? `(${G.review.length})` : ''}</h3>
    ${G.review.length ? `<ul class="rp-miss">${G.review.map((r) => `<li><small>${esc(r.where)}</small><b>${esc(r.q)}</b>${r.a ? `<span>✅ ${esc(r.a)}</span>` : ''}${r.why ? `<em>${esc(r.why)}</em>` : ''}</li>`).join('')}</ul>` : '<p>🎉 No mistakes today. Perfect shift!</p>'}
    <div class="row-btns center"><button class="btn ghost" id="rp-again">↻ Replay day</button><button class="btn ghost" id="rp-hub">🏘️ Village</button>${nd && dayOpen(nd) ? `<button class="btn primary" id="rp-next">Next day: ${esc(nd.title)} ›</button>` : ''}</div></div>`;
  Sound.play(stars ? 'fanfare' : 'sad');
  if (stars >= 2) UI.confetti(stars === 3 ? 110 : 60);
  $('#rp-again').onclick = () => startDay(d);
  $('#rp-hub').onclick = showHub;
  const nx = $('#rp-next'); if (nx) nx.onclick = () => dayIntro(nd);
  window.scrollTo(0, 0);
}

/* ---------- extras ---------- */
function handbook(open) {
  const card = UI.modal(`<div class="hb"><h2>📖 Carrier’s Handbook</h2>
    <div class="hb-tabs">${HANDBOOK.map((h, i) => `<button class="chip${(open ? h.id === open : i === 0) ? ' on' : ''}" data-i="${i}">${h.icon} ${esc(h.title)}</button>`).join('')}</div>
    <div class="hb-body" id="hb-body"></div></div>`, { cls: 'wide' });
  const show = (i) => {
    $('#hb-body', card).innerHTML = `<h3>${HANDBOOK[i].icon} ${esc(HANDBOOK[i].title)}</h3>` + HANDBOOK[i].html.replace('{{EXAMPLE}}', renderLetter(EXAMPLE_LETTER, { labels: true, cls: 'labelled' }));
    $$('.hb-tabs .chip', card).forEach((c) => c.classList.toggle('on', +c.dataset.i === i));
  };
  $$('.hb-tabs .chip', card).forEach((c) => c.onclick = () => show(+c.dataset.i));
  show(Math.max(0, HANDBOOK.findIndex((h) => h.id === open)));
}
function wordBank() {
  const keys = Object.keys(Save.data.words).sort();
  UI.modal(`<div class="wb"><h2>📚 Word Bank <small>${keys.length} collected</small></h2>
    <p class="tr" style="display:block">Ketuk kata bergaris di dalam surat untuk mengumpulkannya.</p>
    ${keys.length ? `<div class="wb-list">${keys.map((k) => { const v = Rich.vocabFor(k); return v ? `<div class="wb-it"><b>${esc(k)}</b> ${UI.say(k)}<span>${esc(v.d)}</span><em>🇮🇩 ${esc(v.id)}</em></div>` : ''; }).join('')}</div>` : '<p class="center">No words yet. Tap the <span class="vw">underlined words</span> in the letters!</p>'}
    <h3>Letter words</h3><div class="wb-list">${Object.keys(GLOSSARY).map((k) => `<div class="wb-it"><b>${Rich.html('[[' + k + ']]')}</b><span>${esc(GLOSSARY[k].d)}</span></div>`).join('')}</div></div>`, { cls: 'wide' });
}
function badgesView() {
  UI.modal(`<div class="bd"><h2>🏅 Badges</h2><div class="bd-grid">${Object.entries(BADGES).map(([id, b]) => `<div class="bd-it ${Save.data.badges[id] ? 'on' : ''}"><span>${b.icon}</span><b>${esc(b.name)}</b><small>${esc(b.d)}</small></div>`).join('')}</div>
    <h3>Carrier ranks</h3><div class="ladder">${RANKS.map((r) => `<span class="${Save.data.xp >= r[0] ? 'on' : ''}">${r[2]} ${r[1]}<small>${r[0]} XP</small></span>`).join('')}</div></div>`, { cls: 'wide' });
}
function settings() {
  const s = Save.data.settings;
  const card = UI.modal(`<div class="set"><h2>⚙️ Settings</h2>
    ${[['sound', '🔊 Sound effects'], ['music', '🎵 Lo-fi music'], ['voice', '🗣️ Voices (text-to-speech)'], ['tr', '🇮🇩 Indonesian translations'], ['relaxed', '🐢 Relaxed mode: no timers, slower Sorting Rush']].map(([k, l]) => `<label class="sw"><input type="checkbox" data-k="${k}" ${s[k] ? 'checked' : ''}> ${l}</label>`).join('')}
    <div class="row-btns"><button class="btn ghost" id="set-prof">✏️ Edit profile</button><button class="btn ghost danger" id="set-reset">Reset all progress</button></div></div>`);
  $$('[data-k]', card).forEach((c) => c.onchange = () => {
    s[c.dataset.k] = c.checked; Save.save();
    if (c.dataset.k === 'music') { if (c.checked) Music.start(); else Music.stop(); }
    if (c.dataset.k === 'tr') UI.setTr(c.checked);
    if (c.dataset.k === 'voice' && !c.checked) Voice.stop();
    syncSound();
  });
  $('#set-prof', card).onclick = () => { UI.close(); profile(false); };
  $('#set-reset', card).onclick = () => { if (confirm('Reset all progress? This cannot be undone.')) { UI.close(); Village.unmount(); profile(true); } };
}
function syncSound() { const b = $('#hud-sound'); if (b) b.textContent = Save.data.settings.sound ? '🔊' : '🔇'; }

/* ---------- my post office: room, shop, album ---------- */
const ROOM_SLOTS = ['ceiling', 'wall1', 'window', 'wall2', 'shelf', 'desk', 'corner', 'floor1', 'rug', 'floor2'];
function postOffice(tab = 'room') {
  const card = UI.modal(`<div class="po"><h2>🏤 My Post Office <small>🪙 <b id="po-c">${Save.data.coins}</b></small></h2>
    <div class="hb-tabs"><button class="chip" data-t="room">🏡 Room</button><button class="chip" data-t="shop">🛍️ Shop</button><button class="chip" data-t="album">🏷️ Stamp album</button></div>
    <div id="po-body"></div></div>`, { cls: 'wide', onClose: () => { if ($('#screen-hub').classList.contains('active')) showHub(); } });
  const draw = (t) => {
    $$('.hb-tabs .chip', card).forEach((c) => c.classList.toggle('on', c.dataset.t === t));
    $('#po-c', card).textContent = Save.data.coins;
    const body = $('#po-body', card);
    if (t === 'room') {
      const have = (slot) => DECOR.find((x) => x.slot === slot && Save.data.decor[x.id]);
      body.innerHTML = `<div class="room">${ROOM_SLOTS.map((s) => { const it = have(s); return `<div class="slot s-${s}${it ? ' on' : ''}" title="${it ? esc(it.name) : 'empty'}">${it ? it.e : ''}</div>`; }).join('')}
        <div class="room-desk">📮 ${myFace()}<span>${esc(firstName())}’s counter</span></div></div>
        <p class="small center">${Object.keys(Save.data.decor).length}/${DECOR.length} decorations · Buy more in the shop!</p>`;
    } else if (t === 'shop') {
      const row = (x, owned, kind) => `<div class="shop-it ${owned ? 'owned' : ''}"><span class="shop-e">${x.e}</span><b>${esc(x.name)}</b>${owned ? '<small>✓ owned</small>' : `<button class="btn sm primary buy" data-id="${x.id}" data-k="${kind}" ${Save.data.coins < x.cost ? 'disabled' : ''}>🪙 ${x.cost}</button>`}</div>`;
      body.innerHTML = `<h3>🏡 Decorations</h3><div class="shop-grid">${DECOR.map((x) => row(x, Save.data.decor[x.id], 'decor')).join('')}</div>
        <h3>🏷️ Stamps</h3><div class="shop-grid">${SHOP_STAMPS.map((x) => row(x, Save.data.stamps[x.id], 'stamp')).join('')}</div>
        <p class="small">💡 Earn coins by finishing days, perfect shifts, good letters and Sorting Rush.</p>`;
      $$('.buy', body).forEach((b) => b.onclick = () => {
        const list = b.dataset.k === 'decor' ? DECOR : SHOP_STAMPS, x = list.find((y) => y.id === b.dataset.id);
        if (!x || Save.data.coins < x.cost) return;
        Save.data.coins -= x.cost;
        if (b.dataset.k === 'decor') { Save.data.decor[x.id] = 1; if (Object.keys(Save.data.decor).length >= 5) award('cozy'); } else giveStamp(x.id);
        Save.save(); Sound.play('coin'); UI.toast(`${x.e} <b>${esc(x.name)}</b> is yours!`); draw('shop');
      });
    } else {
      const all = [...DAYS.map((d) => ({ id: 'day-' + d.id, e: d.stamp.e, name: d.stamp.name, how: 'Pass Day ' + d.n })), ...SHOP_STAMPS.map((x) => ({ id: x.id, e: x.e, name: x.name, how: '🪙 ' + x.cost }))];
      body.innerHTML = `<p class="center"><b>${stampCount()}</b> / ${all.length} stamps</p><div class="album">${all.map((x) => `<div class="stamp ${Save.data.stamps[x.id] ? 'on' : ''}"><span>${Save.data.stamps[x.id] ? x.e : '?'}</span><b>${esc(x.name)}</b><small>${esc(x.how)}</small></div>`).join('')}</div>`;
    }
  };
  $$('.hb-tabs .chip', card).forEach((c) => c.onclick = () => draw(c.dataset.t));
  draw(tab);
}

/* ---------- boot ---------- */
window.addEventListener('DOMContentLoaded', () => {
  Save.load();
  UI.setTr(Save.data.settings.tr);
  $('#hud-exit').onclick = leaveDay;
  $('#hud-book').onclick = () => handbook(G ? TASK_INFO[G.day.tasks[Math.min(G.ti, G.day.tasks.length - 1)].type].hb : null);
  $('#hud-tr').onclick = () => UI.setTr(!Save.data.settings.tr);
  $('#hud-sound').onclick = () => {
    Save.data.settings.sound = !Save.data.settings.sound; Save.save(); syncSound();
    if (!Save.data.settings.sound) { Music.stop(); Voice.stop(); } else if (Save.data.settings.music) Music.start();
  };
  syncSound();
  showTitle();
});
