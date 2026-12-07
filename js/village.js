'use strict';
/* ============================================================
   VILLAGE: the little top-down tile map of Lumi Island.
   Tap/click to walk (path-finding) or use arrow keys / WASD.
   ============================================================ */
const MAP_W = 24, MAP_H = 15, TS = 32;
const TILE = { GRASS: 0, PATH: 1, WATER: 2, SAND: 3, TREE: 4, HOUSE: 5, FLOWER: 6, PLAZA: 7, FOUNTAIN: 8, PIER: 9 };
const WALKABLE = new Set([TILE.GRASS, TILE.PATH, TILE.SAND, TILE.FLOWER, TILE.PLAZA, TILE.PIER]);
const HOUSES = [
  { id: 'bo', x: 1, y: 1, w: 4, h: 3 }, { id: 'kiki', x: 6, y: 1, w: 3, h: 3 }, { id: 'post', x: 10, y: 1, w: 4, h: 3 },
  { id: 'mimi', x: 15, y: 1, w: 3, h: 3 }, { id: 'ollie', x: 19, y: 1, w: 4, h: 3 },
  { id: 'rara', x: 1, y: 6, w: 3, h: 3 }, { id: 'tomo', x: 6, y: 6, w: 3, h: 3 },
  { id: 'lili', x: 15, y: 6, w: 3, h: 3 }, { id: 'pip', x: 19, y: 6, w: 4, h: 3 },
];
HOUSES.forEach((h) => { h.door = [h.x + Math.floor(h.w / 2), h.y + h.h]; });
const houseInfo = (id) => (id === 'post' ? { name: 'Post Office', icon: '🏤', c: '#9ec5f8', e: '🕊️' } : { name: VILLAGERS[id].house, icon: VILLAGERS[id].icon, c: VILLAGERS[id].c, e: VILLAGERS[id].e });

const PALETTE = {
  spring: { grass: '#c9ecb4', grass2: '#bde4a5', leaf: '#f6b3cf', leaf2: '#a5dc8f', path: '#f3e3c3', sand: '#f8e8b9', water: '#a8dcf3', flower: ['#ff8fb8', '#ffe07a', '#ffffff'], particle: '#ffb7d0' },
  summer: { grass: '#b6e69a', grass2: '#a6dc88', leaf: '#6cc46a', leaf2: '#8fd67a', path: '#f5e1b7', sand: '#fbe6a8', water: '#86d1f2', flower: ['#ffcf3f', '#ff7f6e', '#ffffff'], particle: '#fff6a0' },
  autumn: { grass: '#e1d79b', grass2: '#d6cb88', leaf: '#f2a65a', leaf2: '#e07a5f', path: '#eed7b3', sand: '#f1dfb3', water: '#9cc8dc', flower: ['#e07a5f', '#f2c14e', '#a0522d'], particle: '#e8894a' },
  winter: { grass: '#eef4fa', grass2: '#e3ecf6', leaf: '#ffffff', leaf2: '#cfe0ef', path: '#d9dfea', sand: '#e9edf2', water: '#b3d3e8', flower: ['#ffffff', '#cfe0ef', '#ff9aa2'], particle: '#ffffff' },
};

function buildGrid() {
  const g = [];
  for (let y = 0; y < MAP_H; y++) { g.push([]); for (let x = 0; x < MAP_W; x++) g[y].push(TILE.GRASS); }
  const set = (x, y, t) => { if (x >= 0 && y >= 0 && x < MAP_W && y < MAP_H) g[y][x] = t; };
  for (let x = 0; x < MAP_W; x++) set(x, 0, TILE.TREE);
  for (let y = 0; y <= 10; y++) { set(0, y, TILE.TREE); set(MAP_W - 1, y, TILE.TREE); }
  for (let x = 1; x < MAP_W - 1; x++) { set(x, 4, TILE.PATH); set(x, 9, TILE.PATH); }
  for (let y = 4; y <= 9; y++) { set(5, y, TILE.PATH); set(18, y, TILE.PATH); }
  for (let x = 10; x <= 14; x++) for (let y = 5; y <= 8; y++) set(x, y, TILE.PLAZA);
  for (let x = 11; x <= 13; x++) for (let y = 6; y <= 7; y++) set(x, y, TILE.FOUNTAIN);
  set(12, 10, TILE.PATH);
  for (let x = 0; x < MAP_W; x++) { set(x, 11, TILE.SAND); for (let y = 12; y < MAP_H; y++) set(x, y, TILE.WATER); }
  for (let y = 10; y <= 13; y++) set(21, y, TILE.PIER);
  HOUSES.forEach((h) => { for (let x = h.x; x < h.x + h.w; x++) for (let y = h.y; y < h.y + h.h; y++) set(x, y, TILE.HOUSE); });
  [[5, 2], [9, 2], [14, 2], [18, 2], [4, 7], [9, 6], [2, 10], [8, 10], [16, 10], [19, 10]].forEach(([x, y]) => set(x, y, TILE.TREE));
  let r = 7; const rnd = () => ((r = (r * 9301 + 49297) % 233280) / 233280);
  for (let i = 0; i < 26; i++) { const x = 1 + Math.floor(rnd() * 22), y = 1 + Math.floor(rnd() * 10); if (g[y][x] === TILE.GRASS) set(x, y, TILE.FLOWER); }
  return g;
}

const Village = {
  grid: buildGrid(), canvas: null, ctx: null, raf: 0, opts: null, dpr: 1,
  player: { tx: 12, ty: 4, px: 12, py: 4, path: [], bob: 0, face: 1 },
  keys: {}, hover: null, parts: [], t0: 0, lastDoor: null, stepT: 0,
  mount(el, opts = {}) {
    this.unmount();
    this.opts = Object.assign({ season: 'spring', mode: 'hub', onDoor: null }, opts);
    const c = document.createElement('canvas');
    c.className = 'village-cv'; c.setAttribute('aria-label', 'Map of Lumi Island. Tap a house to walk there.');
    this.dpr = Math.min(2, window.devicePixelRatio || 1);
    c.width = MAP_W * TS * this.dpr; c.height = MAP_H * TS * this.dpr;
    el.appendChild(c);
    this.canvas = c; this.ctx = c.getContext('2d');
    const start = opts.start || [12, 4];
    Object.assign(this.player, { tx: start[0], ty: start[1], px: start[0], py: start[1], path: [] });
    this.lastDoor = this.doorAt(start[0], start[1]);
    this.parts = [];
    for (let i = 0; i < 28; i++) this.parts.push({ x: Math.random() * MAP_W * TS, y: Math.random() * MAP_H * TS, s: 0.5 + Math.random(), p: Math.random() * 6 });
    c.addEventListener('pointerdown', this._down = (e) => this.onDown(e));
    c.addEventListener('pointermove', this._move = (e) => { this.hover = this.houseAtTile(...this.tileOf(e)); c.style.cursor = this.hover ? 'pointer' : 'default'; });
    c.addEventListener('pointerleave', this._leave = () => { this.hover = null; });
    window.addEventListener('keydown', this._kd = (e) => this.onKey(e, true));
    window.addEventListener('keyup', this._ku = (e) => this.onKey(e, false));
    this.t0 = performance.now(); this.last = this.t0;
    const loop = (t) => { if (!this.canvas) return; this.update(t); this.draw(t); this.raf = requestAnimationFrame(loop); };
    this.raf = requestAnimationFrame(loop);
  },
  unmount() {
    if (!this.canvas) return;
    cancelAnimationFrame(this.raf);
    window.removeEventListener('keydown', this._kd); window.removeEventListener('keyup', this._ku);
    this.canvas.remove(); this.canvas = null; this.ctx = null; this.keys = {};
  },
  tileOf(e) {
    const r = this.canvas.getBoundingClientRect();
    return [Math.floor((e.clientX - r.left) / r.width * MAP_W), Math.floor((e.clientY - r.top) / r.height * MAP_H)];
  },
  houseAtTile(x, y) { return HOUSES.find((h) => x >= h.x && x < h.x + h.w && y >= h.y - 1 && y <= h.y + h.h) || null; },
  doorAt(x, y) { const h = HOUSES.find((k) => k.door[0] === x && k.door[1] === y); return h ? h.id : null; },
  walkable(x, y) { return x >= 0 && y >= 0 && x < MAP_W && y < MAP_H && WALKABLE.has(this.grid[y][x]); },
  findPath(sx, sy, gx, gy) {
    if (!this.walkable(gx, gy)) return null;
    const key = (x, y) => y * MAP_W + x, prev = new Map([[key(sx, sy), -1]]), q = [[sx, sy]];
    while (q.length) {
      const [x, y] = q.shift();
      if (x === gx && y === gy) break;
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dy]) => {
        const nx = x + dx, ny = y + dy;
        if (this.walkable(nx, ny) && !prev.has(key(nx, ny))) { prev.set(key(nx, ny), key(x, y)); q.push([nx, ny]); }
      });
    }
    if (!prev.has(key(gx, gy))) return null;
    const path = []; let k = key(gx, gy);
    while (k !== key(sx, sy)) { path.unshift([k % MAP_W, Math.floor(k / MAP_W)]); k = prev.get(k); }
    return path;
  },
  walkTo(x, y) {
    const p = this.player, path = this.findPath(p.tx, p.ty, x, y);
    if (path) { p.path = path; if (!path.length) this.arrive(true); }
  },
  walkToHouse(id) { const h = HOUSES.find((k) => k.id === id); if (h) this.walkTo(h.door[0], h.door[1]); },
  onDown(e) {
    Sound.init();
    const [x, y] = this.tileOf(e), h = this.houseAtTile(x, y);
    if (h) this.walkTo(h.door[0], h.door[1]);
    else if (this.walkable(x, y)) this.walkTo(x, y);
  },
  onKey(e, down) {
    if (!this.canvas) return;
    const tag = (e.target && e.target.tagName) || '';
    if (/INPUT|TEXTAREA|SELECT/.test(tag) || (UI.modalOpen && down)) return;
    const dir = { ArrowUp: 'u', KeyW: 'u', ArrowDown: 'd', KeyS: 'd', ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r' }[e.code];
    if (dir) {
      if (down && this.canvas.getBoundingClientRect().bottom > 0) e.preventDefault();
      this.keys[dir] = down;
      if (down) this.player.path = [];
    }
    if (down && (e.code === 'Enter' || e.code === 'Space') && !/BUTTON/.test(tag)) {
      const d = this.doorAt(this.player.tx, this.player.ty);
      if (d && this.opts.onDoor) { e.preventDefault(); this.opts.onDoor(d); }
    }
  },
  arrive(force) {
    const p = this.player, d = this.doorAt(p.tx, p.ty);
    if (d && (force || d !== this.lastDoor) && this.opts.onDoor) { Sound.play('door'); this.opts.onDoor(d); }
    this.lastDoor = d;
  },
  update(t) {
    const dt = Math.min(0.05, (t - this.last) / 1000); this.last = t;
    const p = this.player, speed = 6.5 * dt;
    if (!p.path.length && p.px === p.tx && p.py === p.ty && !UI.modalOpen) {
      const k = this.keys, d = k.u ? [0, -1] : k.d ? [0, 1] : k.l ? [-1, 0] : k.r ? [1, 0] : null;
      if (d) { if (d[0]) p.face = d[0]; if (this.walkable(p.tx + d[0], p.ty + d[1])) p.path = [[p.tx + d[0], p.ty + d[1]]]; }
    }
    if (p.path.length) {
      const [nx, ny] = p.path[0];
      if (nx !== p.tx || ny !== p.ty) { if (nx !== p.tx) p.face = nx > p.tx ? 1 : -1; p.tx = nx; p.ty = ny; }
      const dx = p.tx - p.px, dy = p.ty - p.py, dist = Math.hypot(dx, dy);
      if (dist <= speed) {
        p.px = p.tx; p.py = p.ty; p.path.shift();
        this.stepT++; if (this.stepT % 2 === 0) Sound.play('step');
        if (!p.path.length) this.arrive(false); else this.lastDoor = this.doorAt(p.tx, p.ty) || null;
      } else { p.px += dx / dist * speed; p.py += dy / dist * speed; }
      p.bob += dt * 14;
    }
  },
  draw(t) {
    const c = this.ctx, P = PALETTE[this.opts.season] || PALETTE.spring, sec = (t - this.t0) / 1000;
    c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    c.clearRect(0, 0, MAP_W * TS, MAP_H * TS);
    const g = this.grid;
    // ground
    for (let y = 0; y < MAP_H; y++) for (let x = 0; x < MAP_W; x++) {
      const k = g[y][x], X = x * TS, Y = y * TS;
      let col = (x + y) % 2 ? P.grass : P.grass2;
      if (k === TILE.PATH || k === TILE.PIER) col = P.path;
      if (k === TILE.PLAZA || k === TILE.FOUNTAIN) col = shadeHex(P.path, -0.04);
      if (k === TILE.SAND) col = P.sand;
      if (k === TILE.WATER) col = P.water;
      c.fillStyle = col; c.fillRect(X, Y, TS, TS);
      if (k === TILE.PLAZA) { c.strokeStyle = 'rgba(0,0,0,.05)'; c.strokeRect(X + 0.5, Y + 0.5, TS - 1, TS - 1); }
      if (k === TILE.PATH) { c.fillStyle = 'rgba(0,0,0,.05)'; c.fillRect(X + 6, Y + 10, 3, 3); c.fillRect(X + 21, Y + 22, 3, 3); }
      if (k === TILE.WATER) {
        c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 2; c.beginPath();
        const o = Math.sin(sec * 1.6 + x * 0.7 + y) * 4;
        c.moveTo(X + 6 + o, Y + 14); c.quadraticCurveTo(X + 12 + o, Y + 9, X + 18 + o, Y + 14); c.stroke();
      }
      if (k === TILE.FLOWER) { P.flower.forEach((fc, i) => { c.fillStyle = fc; c.beginPath(); c.arc(X + 8 + i * 8, Y + 12 + (i % 2) * 9, 3, 0, 7); c.fill(); }); }
    }
    // pier planks
    c.fillStyle = '#c99a6b'; for (let y = 10; y <= 13; y++) { c.fillRect(21 * TS + 4, y * TS, TS - 8, TS); c.fillStyle = '#b4875a'; c.fillRect(21 * TS + 4, y * TS + 14, TS - 8, 3); c.fillStyle = '#c99a6b'; }
    // fountain
    const fx = 11 * TS, fy = 6 * TS;
    c.fillStyle = '#d7dde8'; roundRect(c, fx + 4, fy + 4, TS * 3 - 8, TS * 2 - 8, 18); c.fill();
    c.fillStyle = P.water; roundRect(c, fx + 12, fy + 12, TS * 3 - 24, TS * 2 - 24, 12); c.fill();
    c.fillStyle = 'rgba(255,255,255,.8)'; c.beginPath(); c.arc(fx + TS * 1.5, fy + TS - 2 - Math.abs(Math.sin(sec * 3)) * 6, 4, 0, 7); c.fill();
    // trees
    for (let y = 0; y < MAP_H; y++) for (let x = 0; x < MAP_W; x++) if (g[y][x] === TILE.TREE) this.tree(c, x, y, P, sec);
    // houses
    HOUSES.forEach((h) => this.house(c, h, P, sec));
    // villagers by their doors
    if (this.opts.mode === 'hub') HOUSES.forEach((h, i) => {
      if (h.id === 'post') return;
      const v = VILLAGERS[h.id], vx = (h.door[0] + (h.w > 3 ? 1 : -1)) * TS + TS / 2, vy = h.door[1] * TS + TS / 2 + Math.sin(sec * 2 + i) * 1.5;
      this.blob(c, vx, vy, v.c, v.e, 0.85);
    });
    // player
    const p = this.player, px = p.px * TS + TS / 2, py = p.py * TS + TS / 2 - Math.abs(Math.sin(p.bob)) * (p.path.length ? 3 : 0);
    const L = myLook();
    this.blob(c, px, py, L.c, L.e, 1, L.cap);
    // Coco the pigeon circling the island
    const cx = MAP_W * TS / 2 + Math.cos(sec * 0.35) * 300, cy = 5.5 * TS + Math.sin(sec * 0.7) * 110;
    c.fillStyle = 'rgba(0,0,0,.08)'; c.beginPath(); c.ellipse(cx + 18, cy + 40, 9, 3, 0, 0, 7); c.fill();
    c.font = '20px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.save(); c.translate(cx, cy); if (Math.sin(sec * 0.35) > 0) c.scale(-1, 1); c.fillText('🕊️', 0, 0); c.restore();
    // seasonal particles
    this.parts.forEach((q) => {
      const s = this.opts.season;
      q.y += (s === 'winter' ? 0.5 : s === 'summer' ? -0.15 : 0.6) * q.s; q.x += Math.sin(sec + q.p) * 0.4 + (s === 'autumn' ? 0.4 : 0);
      if (q.y > MAP_H * TS) q.y = -6; if (q.y < -6) q.y = MAP_H * TS; if (q.x > MAP_W * TS) q.x = 0;
      c.fillStyle = P.particle; c.globalAlpha = s === 'summer' ? 0.4 + 0.4 * Math.sin(sec * 3 + q.p) : 0.85;
      c.beginPath();
      if (s === 'spring' || s === 'autumn') c.ellipse(q.x, q.y, 3.5 * q.s, 2 * q.s, sec + q.p, 0, 7); else c.arc(q.x, q.y, 2 * q.s, 0, 7);
      c.fill(); c.globalAlpha = 1;
    });
    // hover / door label
    const near = this.hover || HOUSES.find((h) => h.door[0] === p.tx && h.door[1] === p.ty);
    if (near) {
      const I = houseInfo(near.id), label = I.icon + ' ' + I.name;
      c.font = 'bold 13px Nunito, sans-serif';
      const w = c.measureText(label).width + 16, lx = clamp((near.x + near.w / 2) * TS - w / 2, 4, MAP_W * TS - w - 4), ly = near.y * TS - 10;
      c.fillStyle = 'rgba(74,63,92,.92)'; roundRect(c, lx, Math.max(2, ly - 12), w, 22, 11); c.fill();
      c.fillStyle = '#fff'; c.textAlign = 'left'; c.fillText(label, lx + 8, Math.max(2, ly - 12) + 11);
    }
  },
  tree(c, x, y, P, sec) {
    const X = x * TS + TS / 2, Y = y * TS + TS / 2;
    c.fillStyle = 'rgba(0,0,0,.1)'; c.beginPath(); c.ellipse(X, Y + 12, 11, 4, 0, 0, 7); c.fill();
    c.fillStyle = '#9b7653'; c.fillRect(X - 3, Y + 2, 6, 11);
    const sway = Math.sin(sec * 1.2 + x * 0.9) * 1.2;
    c.fillStyle = P.leaf2; c.beginPath(); c.arc(X + sway, Y - 3, 12, 0, 7); c.fill();
    c.fillStyle = P.leaf; c.beginPath(); c.arc(X - 4 + sway, Y - 6, 8, 0, 7); c.arc(X + 5 + sway, Y - 2, 7, 0, 7); c.fill();
  },
  house(c, h, P, sec) {
    const I = houseInfo(h.id), X = h.x * TS, Y = h.y * TS, W = h.w * TS, H = h.h * TS;
    const wall = this.opts.season === 'winter' ? '#fdfdff' : '#fff8ec', roof = shadeHex(I.c, -0.22);
    c.fillStyle = 'rgba(0,0,0,.1)'; c.fillRect(X + 4, Y + H - 4, W - 4, 8);
    c.fillStyle = wall; roundRect(c, X + 4, Y + H * 0.38, W - 8, H * 0.62, 4); c.fill();
    c.strokeStyle = 'rgba(74,63,92,.25)'; c.lineWidth = 1.5; c.stroke();
    c.fillStyle = roof; c.beginPath(); c.moveTo(X - 2, Y + H * 0.45); c.lineTo(X + W / 2, Y - 6); c.lineTo(X + W + 2, Y + H * 0.45); c.closePath(); c.fill();
    if (this.opts.season === 'winter') { c.fillStyle = '#fff'; c.beginPath(); c.moveTo(X + W * 0.2, Y + H * 0.18); c.lineTo(X + W / 2, Y - 6); c.lineTo(X + W * 0.8, Y + H * 0.18); c.closePath(); c.fill(); }
    // door + windows
    const dx = h.door[0] * TS;
    c.fillStyle = shadeHex(I.c, -0.35); roundRect(c, dx + 9, Y + H - 26, 14, 26, 5); c.fill();
    c.fillStyle = '#ffe9a8'; c.fillRect(X + 10, Y + H * 0.5, 13, 11); c.fillRect(X + W - 23, Y + H * 0.5, 13, 11);
    // sign (icon)
    c.font = '18px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = '#fff'; c.beginPath(); c.arc(X + W / 2, Y + H * 0.24, 12, 0, 7); c.fill();
    c.fillText(I.icon, X + W / 2, Y + H * 0.25);
    // mailbox
    const mx = dx + (h.door[0] - h.x < h.w / 2 ? 26 : -4), my = (h.y + h.h) * TS + 4;
    c.fillStyle = '#8a6a4f'; c.fillRect(mx + 3, my + 8, 3, 12);
    c.fillStyle = h.id === 'post' ? '#e76f51' : '#7aa6ff'; roundRect(c, mx - 2, my, 13, 10, 3); c.fill();
    if (h === this.hover) { c.strokeStyle = '#ff8fab'; c.lineWidth = 3; c.setLineDash([6, 4]); roundRect(c, X - 4, Y - 10, W + 8, H + 14 + TS, 10); c.stroke(); c.setLineDash([]); }
  },
  blob(c, x, y, col, e, sc = 1, cap = null) {
    c.fillStyle = 'rgba(0,0,0,.14)'; c.beginPath(); c.ellipse(x, y + 12 * sc, 10 * sc, 4 * sc, 0, 0, 7); c.fill();
    c.fillStyle = col; c.beginPath(); c.arc(x, y, 13 * sc, 0, 7); c.fill();
    c.strokeStyle = 'rgba(74,63,92,.35)'; c.lineWidth = 1.5; c.stroke();
    c.font = `${Math.round(18 * sc)}px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(e, x, y + 1);
    if (cap) {
      c.fillStyle = cap; c.beginPath(); c.arc(x, y - 9, 9, Math.PI, 0); c.fill(); c.fillRect(x - 2, y - 11, 14, 4);
      c.fillStyle = '#c49a6c'; roundRect(c, x + 8, y + 2, 9, 8, 2); c.fill();
    }
  },
};
function roundRect(c, x, y, w, h, r) {
  c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
}
function shadeHex(hex, amt) {
  let n = parseInt(hex.slice(1).length === 3 ? hex.slice(1).replace(/./g, '$&$&') : hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  if (amt >= 0) { r += (255 - r) * amt; g += (255 - g) * amt; b += (255 - b) * amt; } else { r *= 1 + amt; g *= 1 + amt; b *= 1 + amt; }
  return '#' + ((1 << 24) | (Math.round(r) << 16) | (Math.round(g) << 8) | Math.round(b)).toString(16).slice(1);
}
