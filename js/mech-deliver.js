'use strict';
/* ============================================================
   MECHANIC 3 · READ & DELIVER
   The name on the envelope is smudged. Read the letter, answer
   questions, then walk the map to the right villager's house.
   ============================================================ */
MECH.deliver = {
  async run(root, task, next) {
    const L = task.letter, V = VILLAGERS[task.to];
    root.insertAdjacentHTML('beforeend', taskHead('deliver', 'Oh no — the rain smudged the name on this letter! <b>Read it carefully</b>: the clues inside tell you who it is for.', 'Nama penerima luntur kena hujan. Baca suratnya dengan teliti — petunjuk di dalamnya menunjukkan untuk siapa surat ini.'));
    const card = document.createElement('div'); card.className = 'deliver card pop-in';
    card.innerHTML = `<div class="envelope"><div class="env-flap"></div><div class="env-stamp">${pick(['🌸', '🐚', '🌻', '⛵'])}</div>
        <div class="env-to"><small>To:</small> <span class="smudge">≈≈≈≈≈≈</span><br><small>Lumi Island</small></div><div class="env-from"><small>From:</small> ${esc(L.from)}</div></div>
      <div class="dl-letter">${renderLetter(L)}</div>${UI.tr(L.sumId)}`;
    root.appendChild(card);
    Sound.play('paper');
    for (const q of task.qs) {
      await ask(root, { kicker: '📖 Reading', q: q.q, tr: q.qId, opts: q.opts, skill: q.skill || 'reading', where: 'Read & Deliver' });
    }
    // the walk
    const walk = document.createElement('div'); walk.className = 'walk card pop-in';
    walk.innerHTML = `<h3>🗺️ Who is it for? Deliver it!</h3>
      <p>Walk to the right house and knock on the door. <span class="small">Tap a house, use the arrow keys / WASD, or tap a villager card below.</span></p>
      <div class="tr">Jalan ke rumah yang benar: ketuk rumahnya, pakai tombol panah/WASD, atau ketuk kartu penduduk di bawah.</div>
      <div class="map-box"></div>
      <details class="reread"><summary>📜 Re-read the letter</summary>${renderLetter(L)}</details>
      <div class="guide">${Object.entries(VILLAGERS).map(([id, v]) => `<button class="vg" data-id="${id}">${face(id)}<div><b>${esc(v.name)}</b><small>${v.icon} ${esc(v.house)}</small><em>${esc(v.job)}</em></div></button>`).join('')}</div>`;
    root.appendChild(walk);
    walk.scrollIntoView({ behavior: 'smooth', block: 'start' });
    let tries = 0, finished = false;
    await new Promise((resolve) => {
      const knock = (id) => {
        if (finished) return;
        if (id === 'post') { UI.toast('🏤 That’s the Post Office! Find the villager the letter is for.'); return; }
        const H = VILLAGERS[id];
        const m = UI.modal(`<div class="center knock">${face(id, { size: 'xl' })}<h3>🚪 ${esc(H.house)}</h3><p>Deliver the letter to <b>${esc(H.name)}</b>?</p>
          <div class="row-btns center"><button class="btn ghost" id="k-no">Not yet</button><button class="btn primary" id="k-yes">📮 Deliver</button></div></div>`);
        $('#k-no', m).onclick = () => UI.close();
        $('#k-yes', m).onclick = () => {
          if (id === task.to) {
            finished = true;
            const pts = tries === 0 ? 2 : tries === 1 ? 1 : 0;
            G.add('reading', pts, 2);
            if (tries === 0) { Save.data.firstTry = (Save.data.firstTry || 0) + 1; Save.save(); if (Save.data.firstTry >= 6) award('navigator'); }
            Sound.play('chime'); UI.confetti(40);
            UI.modal(`<div class="center knock">${face(id, { mood: 'love', size: 'xl' })}<h3>“A letter for me? Thank you!”</h3>
              <p>${tries === 0 ? '🎯 Delivered on the first try!' : 'Delivered!'}</p><div class="fb good"><span>🔎</span><div>${esc(task.clue)}</div></div>
              <button class="btn primary big" id="k-ok">Yay! ›</button></div>`, { close: false });
            $('#k-ok').onclick = () => { UI.close(); addCoins(tries === 0 ? 4 : 2, walk); addHeart(id); resolve(); };
          } else {
            tries++;
            Sound.play('bad');
            if (tries === 1) G.miss('Read & Deliver', 'Who was the letter for?', `${V.name} (${V.house})`, 'Kamu mengantar ke ' + H.name + '. ' + task.clue);
            const reveal = tries >= 2;
            UI.modal(`<div class="center knock">${face(id, { mood: 'confused', size: 'xl' })}<h3>“Hmm… this isn’t for me!”</h3>
              <p>${esc(H.name)}: “I’m the ${esc(H.job.toLowerCase())} here. Read the letter again!”</p>
              ${reveal ? `<div class="fb part"><span>💡</span><div>Surat ini untuk <b>${esc(V.name)}</b> (${esc(V.house)}). ${esc(task.clue)}</div></div>` : '<div class="fb part"><span>💡</span><div>Petunjuk: perhatikan hobi, pekerjaan, atau tempat yang disebut di dalam surat, lalu cocokkan dengan kartu penduduk.</div></div>'}
              <button class="btn primary" id="k-ok">${reveal ? 'Walk me there ›' : 'Try again'}</button></div>`);
            $('#k-ok').onclick = () => { UI.close(); if (reveal) Village.walkToHouse(task.to); };
          }
        };
      };
      Village.mount($('.map-box', walk), { season: G.day.season, mode: 'deliver', start: [12, 4], onDoor: knock });
      G.cleanup.push(() => Village.unmount());
      $$('.vg', walk).forEach((b) => b.onclick = () => { Village.walkToHouse(b.dataset.id); $('.map-box', walk).scrollIntoView({ behavior: 'smooth', block: 'center' }); });
    });
    Village.unmount();
    $('.map-box', walk).innerHTML = `<div class="delivered pop-in">${face(task.to, { mood: 'happy', size: 'xl' })}<b>Delivered to ${esc(V.name)}!</b></div>`;
    taskEnd(root, 'Next task ›', next);
  },
};
