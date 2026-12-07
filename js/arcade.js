'use strict';
/* ============================================================
   ARCADE · SORTING RUSH (endless)
   Letters ride the conveyor belt; sort each one into the bin of
   its purpose before the belt overflows. New bins unlock as
   your score grows; formal letters go to the "Return" bin.
   ============================================================ */
const Rush = {
  st: null,
  start() {
    this.stop();
    const relaxed = Save.data.settings.relaxed;
    const s = this.st = { score: 0, streak: 0, hearts: relaxed ? 5 : 3, belt: [], spawn: 0.6, gap: relaxed ? 5 : 3.4, over: false, timer: null, bins: [], deck: [] };
    Music.setMood('rush'); Music.setSeason(hubSeason());
    const scr = $('#screen-rush');
    scr.innerHTML = `<div class="rush-wrap">
      <header class="rush-top"><button class="hbtn" id="ru-x" title="Back to the village">❮</button><h2>⚡ Sorting Rush</h2>
        <span>⭐ <b id="ru-s">0</b></span><span>🔥 <b id="ru-k">0</b></span><span id="ru-h"></span><span class="small">Best ${Save.data.rushBest || 0}</span></header>
      <p class="rush-help">What is each letter for? Sort the <b>front letter</b> into the right bin before the belt overflows! <span class="small">(Keys 1–8)</span></p>
      <div class="tr">Surat ini untuk apa? Masukkan surat terdepan ke tempat yang benar sebelum ban berjalan penuh. Surat FORMAL masuk ke tempat "Return".</div>
      <div class="belt-box"><div class="belt"></div><div class="belt-cap"><span>🚚 belt</span><span id="ru-cap"></span></div></div>
      <div class="front-card"></div>
      <div class="bins"></div></div>`;
    UI.show('rush');
    $('#ru-x').onclick = () => { this.stop(); showHub(); };
    this.kd = (e) => { if (UI.modalOpen) return; if (/^[1-8]$/.test(e.key) && s.bins[+e.key - 1]) this.sort(s.bins[+e.key - 1]); };
    document.addEventListener('keydown', this.kd);
    this.refreshBins(true);
    this.spawnCard();
    s.timer = setInterval(() => this.tick(0.1), 100);
    this.render();
  },
  stop() {
    if (!this.st) return;
    clearInterval(this.st.timer); document.removeEventListener('keydown', this.kd);
    this.st.over = true; this.st = null; Music.setMood('calm');
  },
  refreshBins(first) {
    const s = this.st, before = s.bins.length;
    s.bins = Object.keys(BINS).filter((k) => BINS[k].at <= s.score);
    if (!first && s.bins.length > before) {
      const nb = s.bins[s.bins.length - 1];
      UI.banner('New bin unlocked!', BINS[nb].icon + ' ' + BINS[nb].name, nb === 'formal' ? 'Formal letters are NOT personal — return them!' : '', BINS[nb].icon);
    }
    $('.bins').innerHTML = s.bins.map((k, i) => `<button class="bin" data-k="${k}"><span>${BINS[k].icon}</span><b>${esc(BINS[k].name)}</b><small>${i + 1}</small></button>`).join('');
    $$('.bin').forEach((b) => b.onclick = () => this.sort(b.dataset.k));
  },
  spawnCard() {
    const s = this.st;
    if (!s.deck.length) s.deck = shuffle(RUSH_CARDS.filter((c) => s.bins.includes(c[1])));
    s.belt.push(s.deck.pop());
    Sound.play('slide');
  },
  tick(dt) {
    const s = this.st; if (!s || s.over || UI.modalOpen) return;
    s.spawn -= dt;
    if (s.spawn <= 0) {
      s.spawn = s.gap; this.spawnCard();
      if (s.belt.length > 6) return this.end('The belt overflowed!');
      this.render();
    }
    const cap = $('#ru-cap'); if (cap) { cap.textContent = `${s.belt.length}/6`; cap.classList.toggle('warn', s.belt.length >= 5); }
  },
  sort(k) {
    const s = this.st; if (!s || s.over || !s.belt.length) return;
    const card = s.belt.shift(), ok = card[1] === k;
    const binEl = $(`.bin[data-k="${k}"]`);
    if (ok) {
      s.score++; s.streak++;
      if (s.streak && s.streak % 5 === 0) { s.score++; UI.floatTxt('🔥 Streak bonus +1', null, 160, 'coin'); }
      s.gap = Math.max(1.3, s.gap - 0.07);
      Sound.play('good'); if (binEl) { binEl.classList.add('hit'); setTimeout(() => binEl.classList.remove('hit'), 300); }
      if (Object.keys(BINS).filter((b) => BINS[b].at <= s.score).length !== s.bins.length) { this.refreshBins(false); s.deck = []; }
    } else {
      s.hearts--; s.streak = 0; Sound.play('bad'); UI.shake($('.front-card'));
      UI.toast(`❌ That one was <b>${BINS[card[1]].icon} ${esc(BINS[card[1]].name)}</b>: “${esc(card[0])}”`);
      if (s.hearts <= 0) return this.end('Out of hearts!');
    }
    if (!s.belt.length) { this.spawnCard(); s.spawn = s.gap; }
    this.render();
  },
  render() {
    const s = this.st; if (!s) return;
    $('#ru-s').textContent = s.score; $('#ru-k').textContent = s.streak;
    $('#ru-h').textContent = '❤️'.repeat(Math.max(0, s.hearts));
    $('.belt').innerHTML = s.belt.slice(1).map((c) => `<div class="env-mini">✉️</div>`).join('') || '<span class="small">empty</span>';
    const f = s.belt[0];
    $('.front-card').innerHTML = f ? `<div class="fc pop-in">✉️ “${esc(f[0])}”</div>` : '';
  },
  end(why) {
    const s = this.st; if (!s || s.over) return;
    s.over = true; clearInterval(s.timer);
    const best = s.score > (Save.data.rushBest || 0);
    if (best) Save.data.rushBest = s.score;
    Save.save();
    if (s.score >= 25) award('rush');
    addXP(s.score * 2);
    const coins = Math.floor(s.score / 2); if (coins) addCoins(coins);
    Sound.play(best ? 'fanfare' : 'sad'); if (best) UI.confetti(60);
    UI.modal(`<div class="center"><h2>📦 ${esc(why)}</h2><p class="big-num">${s.score}</p><p>${best ? '🏆 New best score!' : `Best: ${Save.data.rushBest}`}</p>
      <p>+${s.score * 2} XP · +${coins} 🪙</p>
      <div class="row-btns center"><button class="btn ghost" id="ru-back">Back to the village</button><button class="btn primary" id="ru-again">Play again</button></div></div>`, { close: false });
    $('#ru-again').onclick = () => { UI.close(); this.start(); };
    $('#ru-back').onclick = () => { UI.close(); this.stop(); showHub(); };
  },
};
