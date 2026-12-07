'use strict';
/* ============================================================
   MECHANIC 5 · VOICE MAIL (listening via text-to-speech)
   Listen to a villager's message, answer, pick the right reply.
   ============================================================ */
MECH.voice = {
  async run(root, task, next) {
    const V = VILLAGERS[task.from];
    const canSpeak = Voice.ok;
    let plays = 0, usedTranscript = false;
    root.insertAdjacentHTML('beforeend', taskHead('voice', `You have a new voice message from <b>${esc(V.name)}</b>. Listen carefully — you can replay it.`, 'Dengarkan pesan suara (bisa diulang). Membuka transkrip mengurangi poin listening.'));
    const box = document.createElement('div'); box.className = 'phone card pop-in';
    box.innerHTML = `<div class="ph-screen">
        <div class="ph-top"><span>📶 Coo-Phone</span><span>🔋</span></div>
        <div class="ph-caller">${face(task.from, { size: 'xl' })}<b>${esc(V.name)}</b><small>${V.icon} ${esc(V.house)} · voice message</small></div>
        <div class="ph-wave">${'<i></i>'.repeat(18)}</div>
        <div class="row-btns center"><button class="btn primary big ph-play">▶ Play message</button></div>
        <div class="ph-info small"></div>
      </div>
      <div class="ph-tools"><button class="btn sm ghost ph-tr">📝 Show transcript</button></div>
      <div class="ph-text hidden"><div class="vm-text">“${Rich.html(task.msg)}”</div></div>`;
    root.appendChild(box);
    const wave = $('.ph-wave', box), info = $('.ph-info', box);
    let unlock;
    const ready = new Promise((r) => { unlock = r; });
    const showText = (penalty) => {
      $('.ph-text', box).classList.remove('hidden'); $('.ph-tr', box).remove();
      if (penalty) usedTranscript = true;
      unlock();
    };
    if (!canSpeak) {
      info.innerHTML = '🔇 Voice is off or not supported on this device, so the message is shown as text (no penalty).<div class="tr">Suara mati / tidak didukung — pesan ditampilkan sebagai teks tanpa pengurangan poin.</div>';
      $('.ph-play', box).disabled = true;
      showText(false);
    }
    $('.ph-play', box).onclick = () => {
      Sound.play('beep'); plays++;
      wave.classList.add('on');
      $('.ph-play', box).textContent = '🔁 Replay';
      info.textContent = `Played ${plays}×`;
      setTimeout(() => {
        const ok = Voice.say(task.msg, { gender: V.g, pitch: V.pitch, rate: 0.9, onend: () => { wave.classList.remove('on'); unlock(); } });
        if (!ok) { wave.classList.remove('on'); showText(false); }
      }, 350);
      // never get stuck if the browser never fires "onend"
      setTimeout(unlock, 4000 + task.msg.length * 60);
    };
    $('.ph-tr', box) && ($('.ph-tr', box).onclick = () => { showText(canSpeak); if (canSpeak) UI.toast('📝 Transcript open: listening points are halved.'); });
    await ready;
    let allRight = true;
    for (const q of task.qs) {
      const skill = q.skill || 'listening';
      const r = await ask(root, { kicker: skill === 'listening' ? '🎧 Listening' : '💬 Choose the reply', q: q.q, tr: q.qId, opts: q.opts, notes: !!q.notes, where: 'Voice Mail · ' + V.name });
      let got = r.s;
      if (skill === 'listening' && usedTranscript) got /= 2;
      G.add(skill, got, 2);
      if (r.s < 2) allRight = false;
    }
    Voice.stop();
    if (allRight) { addHeart(task.from); if (!usedTranscript && canSpeak) award('ears'); }
    taskEnd(root, 'Next task ›', next);
  },
};
