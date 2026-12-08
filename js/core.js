'use strict';
/* ============================================================
   CORE: helpers, save data, sound effects, lo-fi music,
         voice (TTS), villager faces, rich text
   ============================================================ */
const DAYS = [];
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const rand = (n) => Math.floor(Math.random() * n);
const pick = (a) => a[rand(a.length)];
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = rand(i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const words = (t) => String(t).trim().split(/\s+/).filter((w) => /[a-z0-9]/i.test(w));
const firstName = () => (Save.data.name || 'Carrier').split(' ')[0];

/* ---------- save ---------- */
const SAVE_KEY = 'pigeon-post-v1';
const DEFAULT_SETTINGS = { sound: true, music: true, voice: true, tr: false, relaxed: false };
function freshData(settings) {
  return {
    name: '', look: 0, xp: 0, coins: 0, stars: {}, best: {}, words: {}, badges: {}, hearts: {},
    stamps: {}, decor: {}, rushBest: 0, firstTry: 0, days: 0,
    settings: Object.assign({}, DEFAULT_SETTINGS, settings || {}), unlockAll: false,
  };
}
const Save = {
  data: freshData(),
  load() {
    try {
      const d = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null');
      if (d) { Object.assign(this.data, d); this.data.settings = Object.assign({}, DEFAULT_SETTINGS, d.settings || {}); }
    } catch (e) { /* ignore broken save */ }
  },
  save() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(this.data)); } catch (e) { /* ignore */ } },
};

/* ---------- sound effects (procedural, no files) ---------- */
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
const Sound = {
  ctx: null, master: null, music: null, noise: null,
  init() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    this.master = this.ctx.createGain(); this.master.gain.value = 0.5;
    const comp = this.ctx.createDynamicsCompressor();
    this.master.connect(comp); comp.connect(this.ctx.destination);
    // music goes through a soft low-pass filter: the "lo-fi" sound
    this.music = this.ctx.createGain(); this.music.gain.value = 0.16;
    const lp = this.ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2400; lp.Q.value = 0.4;
    this.music.connect(lp); lp.connect(this.master);
    const len = this.ctx.sampleRate;
    this.noise = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const d = this.noise.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  },
  get on() { return !!this.ctx && Save.data.settings.sound; },
  tone(f, dur, { type = 'sine', vol = 0.3, when = 0, slide = 0, out = null, attack = 0.005 } = {}) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime + Math.max(0, when);
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, f * slide), t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(out || this.master); o.start(t); o.stop(t + dur + 0.05);
  },
  hiss(dur, { vol = 0.2, when = 0, freq = 3000, q = 1, type = 'bandpass', out = null } = {}) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime + Math.max(0, when);
    const s = this.ctx.createBufferSource(); s.buffer = this.noise;
    s.playbackRate.value = 0.8 + Math.random() * 0.4;
    const f = this.ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = this.ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(out || this.master); s.start(t); s.stop(t + dur + 0.05);
  },
  play(name) {
    if (!this.on) return;
    const T = this.tone.bind(this), H = this.hiss.bind(this);
    switch (name) {
      case 'click': T(1046, 0.05, { type: 'triangle', vol: 0.07 }); break;
      case 'pop': T(620, 0.09, { vol: 0.2, slide: 1.7 }); break;
      case 'key': H(0.03, { vol: 0.07, freq: 2400 + rand(1400), q: 3 }); break;
      case 'good': T(784, 0.12, { type: 'triangle', vol: 0.2 }); T(1175, 0.24, { type: 'triangle', vol: 0.18, when: 0.08 }); break;
      case 'ok': T(659, 0.14, { type: 'triangle', vol: 0.17 }); T(784, 0.18, { type: 'triangle', vol: 0.13, when: 0.08 }); break;
      case 'bad': T(330, 0.16, { type: 'triangle', vol: 0.16, slide: 0.75 }); T(247, 0.24, { type: 'sine', vol: 0.14, when: 0.1, slide: 0.9 }); break;
      case 'paper': H(0.22, { vol: 0.14, freq: 5200, q: 0.4, type: 'highpass' }); break;
      case 'slide': H(0.4, { vol: 0.12, freq: 1800, q: 0.5 }); break;
      case 'stamp': T(90, 0.22, { vol: 0.5, slide: 0.5 }); H(0.12, { vol: 0.32, freq: 700, q: 0.6, type: 'lowpass' }); T(1600, 0.05, { type: 'triangle', vol: 0.05, when: 0.05 }); break;
      case 'whoosh': H(0.5, { vol: 0.2, freq: 1100, q: 0.7 }); T(400, 0.45, { vol: 0.05, slide: 2.5 }); break;
      case 'coo': T(392, 0.22, { vol: 0.16, slide: 0.82, attack: 0.04 }); T(349, 0.32, { vol: 0.14, slide: 0.8, when: 0.25, attack: 0.05 }); break;
      case 'flap': for (let i = 0; i < 5; i++) H(0.06, { vol: 0.12, freq: 900 + i * 60, q: 0.8, when: i * 0.07 }); break;
      case 'step': H(0.04, { vol: 0.05, freq: 500 + rand(200), q: 1.2, type: 'lowpass' }); break;
      case 'coin': T(1319, 0.08, { type: 'square', vol: 0.05 }); T(1760, 0.22, { type: 'square', vol: 0.05, when: 0.07 }); break;
      case 'door': T(523, 0.1, { type: 'triangle', vol: 0.12 }); T(659, 0.1, { type: 'triangle', vol: 0.12, when: 0.1 }); T(784, 0.25, { type: 'triangle', vol: 0.1, when: 0.2 }); break;
      case 'chime': [1047, 1319, 1568, 2093].forEach((f, i) => T(f, 0.6, { type: 'sine', vol: 0.08, when: i * 0.07 })); break;
      case 'tick': T(1900, 0.02, { type: 'square', vol: 0.03 }); break;
      case 'level': [523, 659, 784, 1047, 1319].forEach((f, i) => T(f, 0.35, { type: 'triangle', vol: 0.16, when: i * 0.08 })); break;
      case 'fanfare': [[72, 0], [76, 0.12], [79, 0.24], [84, 0.4], [79, 0.58], [84, 0.7]].forEach(([m, w]) => { T(mtof(m), 0.4, { type: 'triangle', vol: 0.17, when: w }); T(mtof(m - 12), 0.45, { type: 'sine', vol: 0.1, when: w }); }); break;
      case 'sad': [[67, 0], [64, 0.22], [60, 0.44]].forEach(([m, w]) => T(mtof(m), 0.42, { type: 'triangle', vol: 0.14, when: w })); break;
      case 'beep': T(880, 0.18, { type: 'square', vol: 0.05 }); break;
      case 'thud': T(70, 0.2, { vol: 0.4, slide: 0.6 }); break;
      default: break;
    }
  },
};

/* ---------- lo-fi music: dusty chords, soft drums, vinyl crackle ---------- */
const Music = {
  timer: null, step: 0, next: 0, mood: 'calm', season: 'spring',
  PROG: {
    spring: [[53, [64, 65, 69, 72]], [52, [62, 64, 67, 71]], [50, [60, 62, 65, 69]], [48, [59, 60, 64, 67]]],
    summer: [[48, [59, 60, 64, 67]], [45, [60, 64, 67, 71]], [50, [60, 62, 65, 69]], [43, [59, 62, 65, 69]]],
    autumn: [[45, [60, 64, 67, 71]], [50, [60, 62, 65, 69]], [43, [59, 62, 65, 69]], [48, [59, 60, 64, 67]]],
    winter: [[51, [62, 63, 67, 70]], [48, [62, 63, 67, 70]], [44, [60, 63, 67, 70]], [46, [62, 65, 68, 72]]],
  },
  start(mood) {
    if (mood) this.mood = mood;
    if (!Sound.ctx || !Save.data.settings.music || !Save.data.settings.sound) return;
    if (this.timer) return;
    this.next = Sound.ctx.currentTime + 0.1; this.step = 0;
    this.timer = setInterval(() => this.tick(), 60);
  },
  stop() { clearInterval(this.timer); this.timer = null; },
  setMood(m) { this.mood = m; },
  setSeason(s) { if (this.PROG[s]) this.season = s; },
  tick() {
    const ctx = Sound.ctx; if (!ctx) return;
    const bpm = this.mood === 'rush' ? 96 : 74;
    const spb = 60 / bpm / 2;
    while (this.next < ctx.currentTime + 0.25) {
      const swing = this.step % 2 ? spb * 0.18 : 0;
      this.note(this.step, this.next - ctx.currentTime + swing);
      this.step++; this.next += spb;
    }
  },
  note(s, when) {
    const out = Sound.music, prog = this.PROG[this.season];
    const bar = Math.floor(s / 8) % prog.length, b = s % 8;
    const [root, ch] = prog[bar];
    // kick & snare
    if (b === 0 || b === 5) Sound.tone(110, 0.22, { vol: 0.55, slide: 0.4, when, out });
    if (b === 4) Sound.hiss(0.14, { vol: 0.16, freq: 1500, q: 0.7, when, out });
    // soft hats + vinyl crackle
    if (b % 2 === 1) Sound.hiss(0.04, { vol: 0.05, freq: 8000, type: 'highpass', when, out });
    if (Math.random() < 0.35) Sound.hiss(0.012, { vol: 0.05, freq: 3000 + rand(3000), q: 6, when: when + Math.random() * 0.1, out });
    // bass
    if (b === 0 || b === 3 || b === 6) Sound.tone(mtof(root - 12 + (b === 6 ? 7 : 0)), 0.5, { type: 'triangle', vol: 0.32, when, out, attack: 0.02 });
    // dusty electric-piano chord
    if (b === 0 || (b === 4 && this.mood !== 'rush')) ch.forEach((n, i) => {
      Sound.tone(mtof(n), 1.5, { type: 'sine', vol: 0.06, when: when + i * 0.025, out, attack: 0.03 });
      Sound.tone(mtof(n + 12), 0.6, { type: 'triangle', vol: 0.012, when: when + i * 0.025, out, attack: 0.01 });
    });
    // little music-box melody
    if ((b === 2 || b === 7 || (this.mood === 'rush' && b === 5)) && Math.random() < 0.6) {
      Sound.tone(mtof(pick(ch) + 12), 0.45, { type: 'sine', vol: 0.05, when, out, attack: 0.008 });
    }
  },
};

/* ---------- voice (text-to-speech) ---------- */
const Voice = {
  voices: [],
  load() { if ('speechSynthesis' in window) this.voices = speechSynthesis.getVoices().filter((v) => /^en/i.test(v.lang)); },
  find(gender) {
    if (!this.voices.length) this.load();
    const vs = this.voices;
    const fem = /female|libby|sonia|hazel|zira|aria|jenny|samantha|susan|natasha|karen|moira|google uk english female|google us english/i;
    const mal = /male|ryan|george|david|guy|mark|daniel|thomas|alex|fred|google uk english male/i;
    const want = gender === 'm' ? mal : fem;
    return vs.find((v) => want.test(v.name) && !(gender === 'm' && /female/i.test(v.name)))
      || vs.find((v) => /en-GB/i.test(v.lang)) || vs[0] || null;
  },
  say(text, { rate = 0.92, gender = 'f', pitch = 1, onend = null } = {}) {
    if (!this.ok) { if (onend) onend(); return false; }
    this._endClip();
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    const clean = Rich.plain(text).replace(/<[^>]+>/g, '').replace(/%%/g, '').replace(/[{}]/g, '');
    let fired = false;
    const end = () => { if (fired) return; fired = true; if (this._kend === end) this._kend = null; if (onend) onend(); };
    if (window.KVoice && KVoice.play(clean, { gender, rate, onend: end })) { this._kend = end; return true; }
    if (!('speechSynthesis' in window)) { if (onend) onend(); return false; }
    const u = new SpeechSynthesisUtterance(clean);
    const v = this.find(gender);
    if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-GB';
    u.rate = rate; u.pitch = pitch;
    if (onend) { u.onend = onend; u.onerror = onend; }
    speechSynthesis.speak(u);
    return true;
  },
  // onend of the Kokoro clip still playing: fired on stop / next line, as speechSynthesis.cancel() does
  _kend: null,
  _endClip() { const f = this._kend; this._kend = null; if (window.KVoice) KVoice.stop(); if (f) f(); },
  stop() { this._endClip(); if ('speechSynthesis' in window) speechSynthesis.cancel(); },
  get ok() { return ('speechSynthesis' in window || !!window.KVoice) && Save.data.settings.voice; },
};
if ('speechSynthesis' in window) { Voice.load(); speechSynthesis.onvoiceschanged = () => Voice.load(); }

/* ---------- faces: cute animal portraits made from emoji + CSS ---------- */
const MOOD_ICON = { happy: '😊', love: '😍', sad: '😢', confused: '🤔', wow: '😮', neutral: '' };
function face(who, { mood = '', size = '' } = {}) {
  const v = typeof who === 'string' ? (VILLAGERS[who] || null) : who;
  const e = v ? v.e : '🕊️', c = v ? v.c : '#dfe9ff';
  return `<span class="face ${size}" style="--fc:${c}"><span class="face-e">${e}</span>${mood && MOOD_ICON[mood] ? `<span class="face-m">${MOOD_ICON[mood]}</span>` : ''}</span>`;
}
/* the player's mail-carrier looks */
const LOOKS = [
  { e: '🐹', c: '#ffd6a5', cap: '#ff8fab' }, { e: '🐨', c: '#d7e3fc', cap: '#7aa6ff' },
  { e: '🐶', c: '#fde4cf', cap: '#f4a261' }, { e: '🦝', c: '#e2e2ea', cap: '#8e7dbe' },
  { e: '🐭', c: '#f1e4f3', cap: '#cdb4db' }, { e: '🦔', c: '#e9d8c4', cap: '#6fbf8e' },
  { e: '🐯', c: '#ffe5b4', cap: '#e76f51' }, { e: '🐵', c: '#f3d5b5', cap: '#5fa8d3' },
];
const myLook = () => LOOKS[(Save.data.look || 0) % LOOKS.length];
const myFace = (o = {}) => face({ e: myLook().e, c: myLook().c }, o);

/* ---------- rich text: [[word]] or [[shown|key]] vocab marks ---------- */
const Rich = {
  day: null,
  vocabFor(key) {
    key = String(key).toLowerCase();
    if (this.day && this.day.vocab && this.day.vocab[key]) return this.day.vocab[key];
    if (typeof GLOSSARY !== 'undefined' && GLOSSARY[key]) return GLOSSARY[key];
    for (const d of DAYS) if (d.vocab && d.vocab[key]) return d.vocab[key];
    return null;
  },
  html(text) {
    return esc(text).replace(/\[\[([^\]]+)\]\]/g, (m, inner) => {
      const [shown, key0] = inner.includes('|') ? inner.split('|') : [inner, inner];
      const key = key0.trim().toLowerCase();
      const seen = Save.data.words[key] ? ' seen' : '';
      return `<span class="vw${seen}" data-vw="${esc(key)}">${shown}</span>`;
    }).replace(/&lt;(\/?)b&gt;/g, '<$1b>').replace(/\n/g, '<br>');
  },
  plain(text) { return String(text).replace(/<\/?b>/g, '').replace(/\[\[([^\]|]+)(\|[^\]]+)?\]\]/g, '$1'); },
};
