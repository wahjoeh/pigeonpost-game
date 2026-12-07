// Validates every day in js/seasons/ — run:  node tools/check-seasons.js
//
// Day schema (see js/seasons/spring.js for full examples):
//   id, season ('spring'|'summer'|'autumn'|'winter'), n (1..), icon, title, stamp {e, name},
//   intro, introId, vocab { word: { d, id, ex } }, tasks[] (>= 3 different types per day)
//
// Letter: { form ('letter'|'postcard'|'email'|'card'|'note'), from, parts[{ p, t }], sumId?,
//           head {from,to,subject} (email), addr[] (postcard), smudge (deliver) }
//   part keys: address, date, greeting, opening, body, closing, close, sign, ps (in this order)
//   text marks: [[word]] / [[shown|key]] vocab · %% smudged name · {wrong words} in a mend task
//
// Tasks:
//   inspect  { time, rush?, rules[] (keys of FLAWS), letters[] (CORRECT letters; flaws are added at runtime) }
//   anatomy  { intro, introId, letter, qs[]? }
//   deliver  { to (villager id), clue, letter (smudge:true, greeting 'Dear %%,'), qs[] }
//   mend     { intro, introId, letter with parts { t:'… {bad} …', fix: { why, opts[] } } }
//   voice    { from (villager id), msg, qs[] }
//   write    { purpose (key of PURPOSES or array), form, name? (string|array), to?, toName?,
//              task, taskId, keywords[], min, max, model (must pass every check) }
//   question { q, qId, opts[{ t, ok?:true, part?:true, why }], skill?, notes? }
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const ctx = { console, window: {}, document: { addEventListener() {} }, localStorage: { getItem: () => null, setItem() {} } };
vm.createContext(ctx);
const EXPORT = ['DAYS', 'VILLAGERS', 'FLAWS', 'PARTS', 'ORDER', 'PURPOSES', 'GLOSSARY', 'BINS', 'RUSH_CARDS', 'SEASONS', 'TASK_INFO', 'BADGES', 'SHOP_STAMPS', 'DECOR',
  'letterIssues', 'flawCan', 'applyFlaw', 'checkReply', 'highlightReply'];
const load = (f) => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8') + '\n;' + EXPORT.map((k) => `if(typeof ${k}!=="undefined")this.${k}=${k};`).join(''), ctx, { filename: f });
load('js/core.js'); load('js/data.js');
const seasonFiles = fs.readdirSync(path.join(root, 'js/seasons')).filter((f) => f.endsWith('.js'));
seasonFiles.forEach((f) => load('js/seasons/' + f));
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const C = ctx;
let errors = 0, warns = 0;
const err = (id, msg) => { errors++; console.log(`✗ ${id}: ${msg}`); };
const warn = (id, msg) => { warns++; console.log(`! ${id}: ${msg}`); };
const need = (id, o, keys, where) => keys.forEach((k) => { if (o == null || o[k] == null || o[k] === '') err(id, `missing ${where}.${k}`); });
const FORMS = ['letter', 'postcard', 'email', 'card', 'note'];
const vocabKeys = new Set(Object.keys(C.GLOSSARY));
C.DAYS.forEach((d) => Object.keys(d.vocab || {}).forEach((k) => vocabKeys.add(k.toLowerCase())));

/* script tags */
seasonFiles.forEach((f) => { if (!html.includes(`js/seasons/${f}`)) err(f, `index.html has no <script src="js/seasons/${f}">`); });
const tags = [...html.matchAll(/<(?:script src|link rel="stylesheet" href)="([^"]+)"/g)].map((m) => m[1]);
tags.forEach((t) => {
  if (!/\?v=\d+/.test(t)) err('index.html', `${t} has no ?v= cache-buster`);
  const file = t.split('?')[0];
  if (!/^https?:/.test(file) && !fs.existsSync(path.join(root, file))) err('index.html', `${file} does not exist`);
});

function checkText(id, s) {
  String(s).replace(/\[\[([^\]]+)\]\]/g, (m, inner) => {
    const key = (inner.includes('|') ? inner.split('|')[1] : inner).trim().toLowerCase();
    if (!vocabKeys.has(key)) err(id, `vocab mark [[${inner}]] has no entry for "${key}"`);
    return m;
  });
}
function checkQ(id, q, where) {
  need(id, q, ['q', 'qId', 'opts'], where);
  if (!q.opts) return;
  if (q.opts.length < 3) err(id, `${where} needs at least 3 options`);
  if (q.opts.filter((o) => o.ok).length !== 1) err(id, `${where} needs exactly one ok option`);
  q.opts.forEach((o, i) => { need(id, o, ['t', 'why'], `${where}.opts[${i}]`); checkText(id, o.t); });
  if (new Set(q.opts.map((o) => o.t)).size !== q.opts.length) err(id, `${where} has duplicate options`);
  if (q.skill && !['structure', 'reading', 'listening', 'language', 'writing'].includes(q.skill)) err(id, `${where} bad skill ${q.skill}`);
}
function checkLetter(id, L, where, { smudge = false, mend = false } = {}) {
  need(id, L, ['form', 'from', 'parts'], where);
  if (!L || !L.parts) return;
  if (!FORMS.includes(L.form)) err(id, `${where} bad form "${L.form}"`);
  if (L.form === 'email') need(id, L.head, ['from', 'to', 'subject'], where + '.head');
  if (L.form === 'postcard' && !Array.isArray(L.addr)) err(id, `${where} postcard needs addr[]`);
  L.parts.forEach((p, i) => {
    if (!C.PARTS[p.p]) err(id, `${where}.parts[${i}] unknown part "${p.p}"`);
    if (!p.t) err(id, `${where}.parts[${i}] has no text`);
    checkText(id, p.t);
    if (!mend && /[{}]/.test(p.t)) err(id, `${where}.parts[${i}] has { } outside a mend task`);
  });
  if (smudge && !L.parts.some((p) => p.p === 'greeting' && p.t.includes('%%'))) err(id, `${where} should smudge the greeting with %%`);
  if (!smudge && L.parts.some((p) => p.t.includes('%%'))) err(id, `${where} uses %% but is not a smudged letter`);
}

const ids = new Set(), seasonsSeen = {};
C.DAYS.forEach((d, di) => {
  const id = d.id || `(day ${di})`;
  if (ids.has(id)) err(id, 'duplicate id'); ids.add(id);
  need(id, d, ['season', 'n', 'icon', 'title', 'stamp', 'intro', 'introId', 'vocab', 'tasks'], 'day');
  if (!C.SEASONS[d.season]) err(id, `unknown season ${d.season}`);
  seasonsSeen[d.season] = (seasonsSeen[d.season] || 0) + 1;
  need(id, d.stamp, ['e', 'name'], 'stamp');
  Object.entries(d.vocab || {}).forEach(([k, v]) => need(id, v, ['d', 'id', 'ex'], `vocab.${k}`));
  const types = (d.tasks || []).map((t) => t.type);
  if (new Set(types).size < 3) err(id, 'a day needs at least 3 different task types');
  for (let i = 3; i < types.length; i++) if (types[i] === types[i - 1] && types[i] === types[i - 2] && types[i] === types[i - 3]) err(id, 'more than 3 identical tasks in a row');
  (d.tasks || []).forEach((t, ti) => {
    const w = `tasks[${ti}] (${t.type})`;
    if (!C.TASK_INFO[t.type]) { err(id, `${w} unknown type`); return; }
    if (t.type === 'inspect') {
      need(id, t, ['time', 'rules', 'letters'], w);
      (t.rules || []).forEach((r) => { if (!C.FLAWS[r]) err(id, `${w} unknown rule ${r}`); });
      if ((t.letters || []).length < 4) err(id, `${w} needs at least 4 letters`);
      (t.rules || []).forEach((r) => { if (!t.letters.some((L) => C.flawCan(L, r))) err(id, `${w} rule ${r} cannot be applied to any letter`); });
      (t.letters || []).forEach((L, li) => {
        checkLetter(id, L, `${w}.letters[${li}]`);
        const iss = C.letterIssues(L);
        if (iss.length) err(id, `${w}.letters[${li}] (${L.from}) should be a correct letter but has: ${iss.join(', ')}`);
        if (!L.parts.some((p) => p.p === 'body')) warn(id, `${w}.letters[${li}] has no body`);
        (t.rules || []).forEach((r) => {
          if (!C.flawCan(L, r)) return;
          for (let k = 0; k < 4; k++) {
            const bad = C.applyFlaw(L, r), got = C.letterIssues(bad);
            if (got.length !== 1 || got[0] !== r) { err(id, `${w}.letters[${li}] flaw ${r} gives issues [${got.join(', ')}]`); break; }
          }
        });
      });
    } else if (t.type === 'anatomy') {
      need(id, t, ['intro', 'introId', 'letter'], w);
      checkLetter(id, t.letter, w + '.letter');
      const iss = C.letterIssues(t.letter); if (iss.length) err(id, `${w} letter has issues: ${iss.join(', ')}`);
      (t.qs || []).forEach((q, qi) => checkQ(id, q, `${w}.qs[${qi}]`));
    } else if (t.type === 'deliver') {
      need(id, t, ['to', 'clue', 'letter', 'qs'], w);
      if (!C.VILLAGERS[t.to]) err(id, `${w} unknown villager ${t.to}`);
      checkLetter(id, t.letter, w + '.letter', { smudge: true });
      const iss = C.letterIssues(t.letter); if (iss.length) err(id, `${w} letter has issues: ${iss.join(', ')}`);
      if ((t.qs || []).length < 2) err(id, `${w} needs at least 2 questions`);
      (t.qs || []).forEach((q, qi) => checkQ(id, q, `${w}.qs[${qi}]`));
    } else if (t.type === 'mend') {
      need(id, t, ['intro', 'introId', 'letter'], w);
      checkLetter(id, t.letter, w + '.letter', { mend: true });
      const fixes = (t.letter.parts || []).filter((p) => p.fix);
      if (fixes.length < 2) err(id, `${w} needs at least 2 fixes`);
      const fixed = JSON.parse(JSON.stringify(t.letter));
      fixed.parts.forEach((p, pi) => {
        const segs = (p.t.match(/\{[^}]+\}/g) || []);
        if (p.fix) {
          if (segs.length !== 1) err(id, `${w}.parts[${pi}] needs exactly one {wrong} segment`);
          need(id, p.fix, ['why', 'opts'], `${w}.parts[${pi}].fix`);
          const okO = (p.fix.opts || []).filter((o) => o.ok);
          if (okO.length !== 1) err(id, `${w}.parts[${pi}].fix needs exactly one ok option`);
          (p.fix.opts || []).forEach((o, oi) => need(id, o, ['t', 'why'], `${w}.parts[${pi}].fix.opts[${oi}]`));
          if (segs[0] && (p.fix.opts || []).some((o) => '{' + o.t + '}' === segs[0])) err(id, `${w}.parts[${pi}] an option repeats the wrong text`);
          if (okO[0]) p.t = p.t.replace(/\{[^}]+\}/, okO[0].t);
        } else if (segs.length) err(id, `${w}.parts[${pi}] has a {segment} but no fix`);
      });
      const iss = C.letterIssues(fixed); if (iss.length) err(id, `${w} letter after fixing still has: ${iss.join(', ')}`);
    } else if (t.type === 'voice') {
      need(id, t, ['from', 'msg', 'qs'], w);
      if (!C.VILLAGERS[t.from]) err(id, `${w} unknown villager ${t.from}`);
      if ((t.qs || []).length < 2) err(id, `${w} needs at least 2 questions`);
      (t.qs || []).forEach((q, qi) => checkQ(id, q, `${w}.qs[${qi}]`));
    } else if (t.type === 'write') {
      need(id, t, ['purpose', 'form', 'task', 'taskId', 'keywords', 'min', 'max', 'model'], w);
      [].concat(t.purpose).forEach((p) => { if (!C.PURPOSES[p]) err(id, `${w} unknown purpose ${p}`); });
      if (t.to && !C.VILLAGERS[t.to]) err(id, `${w} unknown villager ${t.to}`);
      if (!(t.min < t.max)) err(id, `${w} min must be < max`);
      if (!FORMS.includes(t.form)) err(id, `${w} bad form`);
      const r = C.checkReply(t.model, t);
      r.checks.filter((c) => !c.ok).forEach((c) => err(id, `${w} model fails check "${c.label}": ${c.tip}`));
      C.highlightReply(t.model, t);
    }
  });
});
const nums = C.DAYS.map((d) => d.n).sort((a, b) => a - b);
nums.forEach((n, i) => { if (n !== i + 1) err('days', `day numbers should run 1..${nums.length} (found ${n} at position ${i + 1})`); });
Object.keys(C.SEASONS).forEach((s) => { if (!seasonsSeen[s]) warn('seasons', `season ${s} has no days`); });
C.RUSH_CARDS.forEach(([t, k], i) => { if (!C.BINS[k]) err('rush', `card ${i} has unknown bin ${k}`); if (!t) err('rush', `card ${i} empty`); });
Object.keys(C.BINS).forEach((k) => { if (C.RUSH_CARDS.filter((c) => c[1] === k).length < 4) err('rush', `bin ${k} needs at least 4 cards`); });
const shopIds = new Set();
[...C.SHOP_STAMPS, ...C.DECOR].forEach((x) => { if (shopIds.has(x.id)) err('shop', 'duplicate id ' + x.id); shopIds.add(x.id); });

console.log(`\n${C.DAYS.length} days checked (${Object.entries(seasonsSeen).map(([k, v]) => k + ' ' + v).join(', ')}): ${errors} error(s), ${warns} warning(s).`);
process.exit(errors ? 1 : 0);
