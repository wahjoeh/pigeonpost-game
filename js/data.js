'use strict';
/* ============================================================
   DATA: villagers, seasons, letter parts & flaws, the reply
         checker, ranks, badges, shop, glossary, handbook
   ============================================================ */
const PASS = 60;

const SEASONS = {
  spring: { name: 'Spring', icon: '🌸', sub: 'Postcards & news letters', id: 'Kartu pos, perkenalan sahabat pena & surat berbagi kabar', color: '#f497b6' },
  summer: { name: 'Summer', icon: '☀️', sub: 'Invitations & thank-you emails', id: 'Undangan (menerima/menolak) & email ucapan terima kasih', color: '#f4b942' },
  autumn: { name: 'Autumn', icon: '🍂', sub: 'Apologies, news & congratulations', id: 'Permintaan maaf, kabar, ucapan selamat & simpati', color: '#e07a5f' },
  winter: { name: 'Winter', icon: '❄️', sub: 'Holiday cards & farewells', id: 'Kartu hari raya / liburan & surat perpisahan', color: '#7aa6d8' },
};
const SEASON_ORDER = ['spring', 'summer', 'autumn', 'winter'];

/* ---------- the villagers of Lumi Island (all fictional) ---------- */
const VILLAGERS = {
  bo: { e: '🐻', name: 'Bo', c: '#f6c89f', house: 'Honey Bun Bakery', icon: '🍞', job: 'Baker', g: 'm', pitch: 0.8,
    about: 'A cheerful bear who bakes bread, buns and cakes for the whole island. Generous and always covered in flour.', aboutId: 'Beruang ceria pemilik toko roti. Murah hati dan selalu belepotan tepung.' },
  kiki: { e: '🐰', name: 'Kiki', c: '#ffc8dd', house: 'Carrot Cottage', icon: '🥕', job: 'SMA student · OSIS secretary', g: 'f', pitch: 1.35,
    about: 'A chatty rabbit, secretary of the OSIS at SMA Lumi. Loves badminton, vlogging and organising events.', aboutId: 'Kelinci cerewet, sekretaris OSIS. Suka bulu tangkis, nge-vlog, dan mengurus acara.' },
  pip: { e: '🐧', name: 'Pip', c: '#bde0fe', house: 'Harbour Hut', icon: '⚓', job: "Fisherman's son · comic artist", g: 'm', pitch: 1.25,
    about: 'A shy penguin who lives by the pier. He draws comics of the fishing boats every evening.', aboutId: 'Penguin pemalu yang tinggal dekat dermaga. Setiap sore menggambar komik perahu nelayan.' },
  mimi: { e: '🐱', name: 'Mimi', c: '#e0c3fc', house: 'Melody House', icon: '🎻', job: 'Violinist · school orchestra', g: 'f', pitch: 1.2,
    about: 'An elegant cat who plays the violin in the school orchestra. A little dramatic, very kind.', aboutId: 'Kucing anggun pemain biola di orkestra sekolah. Agak dramatis, tapi baik hati.' },
  ollie: { e: '🦉', name: 'Grandpa Ollie', c: '#d4c1a6', house: "Owl's Nest", icon: '📚', job: 'Postmaster · retired English teacher', g: 'm', pitch: 0.75,
    about: 'The wise old Postmaster. He taught English for forty years and loves jasmine tea and crosswords.', aboutId: 'Kepala kantor pos yang bijak. Dulu guru bahasa Inggris 40 tahun; suka teh melati dan teka-teki silang.' },
  rara: { e: '🦊', name: 'Rara', c: '#ffb38a', house: 'Blossom Shop', icon: '🌻', job: 'Florist', g: 'f', pitch: 1.15,
    about: 'An energetic fox who runs the flower shop and delivers bouquets on her old scooter.', aboutId: 'Rubah enerjik pemilik toko bunga; mengantar buket dengan skuter tuanya.' },
  tomo: { e: '🐸', name: 'Tomo', c: '#b9e4a0', house: 'Lily Pad Lab', icon: '🔬', job: 'Science club captain · inventor', g: 'm', pitch: 1.1,
    about: 'A curious frog, captain of the science club. He builds gadgets and joins science olympiads.', aboutId: 'Katak serba ingin tahu, ketua klub sains. Suka membuat alat dan ikut olimpiade sains.' },
  lili: { e: '🐼', name: 'Nenek Lili', c: '#e5e5e5', house: 'Bamboo Warung', icon: '🍵', job: 'Warung owner', g: 'f', pitch: 0.9,
    about: "Everyone's grandma. She runs the bamboo warung and makes the best kue lapis on the island.", aboutId: 'Nenek semua orang. Pemilik warung bambu, kue lapisnya paling enak di pulau.' },
};
const COCO = { e: '🕊️', name: 'Coco', c: '#dfe9ff' };

const TASK_INFO = {
  inspect: { icon: '🔍', name: 'Inspection Desk', id: 'Periksa surat: kirim (SEND) atau kembalikan (RETURN) dengan alasan', skill: 'structure', hb: 'structure' },
  anatomy: { icon: '🧩', name: 'Letter Anatomy', id: 'Beri label bagian-bagian surat', skill: 'structure', hb: 'structure' },
  deliver: { icon: '🗺️', name: 'Read & Deliver', id: 'Baca surat, jawab soal, antar ke rumah yang benar', skill: 'reading', hb: 'function' },
  mend: { icon: '🩹', name: 'Mend the Letter', id: 'Temukan & perbaiki kesalahan surat', skill: 'language', hb: 'language' },
  voice: { icon: '📞', name: 'Voice Mail', id: 'Dengarkan pesan suara & pilih balasan', skill: 'listening', hb: 'expressions' },
  write: { icon: '✍️', name: 'Write Back', id: 'Tulis balasan suratmu sendiri', skill: 'writing', hb: 'tips' },
};
const SKILLS = {
  structure: { icon: '🧩', name: 'Text structure', id: 'Generic structure surat' },
  reading: { icon: '📖', name: 'Reading', id: 'Memahami isi surat' },
  listening: { icon: '🎧', name: 'Listening', id: 'Memahami pesan suara' },
  language: { icon: '🔤', name: 'Language & tone', id: 'Grammar, ungkapan & nada informal' },
  writing: { icon: '✍️', name: 'Writing', id: 'Menulis surat pribadi' },
};

/* ---------- parts of a personal letter ---------- */
const ORDER = ['address', 'date', 'greeting', 'opening', 'body', 'closing', 'close', 'sign', 'ps'];
const PARTS = {
  address: { icon: '🏠', name: "Writer's address", id: 'Alamat pengirim', d: "Alamat pengirim, ditulis di pojok kanan atas surat (letter). Sering dilewati di email dan surat untuk teman dekat." },
  date: { icon: '📅', name: 'Date', id: 'Tanggal', d: 'Tanggal (kadang dengan nama kota) di bagian atas. Wajib di surat (letter); di email tanggal otomatis muncul.' },
  greeting: { icon: '👋', name: 'Greeting', id: 'Salam pembuka (salutation)', d: 'Salam pembuka / salutation: "Dear Rina," "Hi Tom," — sapaan + nama penerima + koma.' },
  opening: { icon: '💬', name: 'Opening', id: 'Pembuka', d: 'Kalimat pembuka yang ramah: menanyakan kabar ("How are you?") atau menanggapi surat sebelumnya ("Thanks for your last letter").' },
  body: { icon: '📝', name: 'Body', id: 'Isi surat', d: 'Isi surat: tujuan utama — berbagi kabar, mengundang, berterima kasih, minta maaf, memberi selamat, dsb.' },
  closing: { icon: '🔚', name: 'Closing', id: 'Kalimat penutup', d: 'Kalimat penutup sebelum salam penutup: "Write back soon!", "Can\'t wait to see you!", "Take care of yourself."' },
  close: { icon: '💌', name: 'Complimentary close', id: 'Salam penutup', d: 'Salam penutup informal + koma: "Love," "Best wishes," "Cheers," "Take care," — BUKAN "Yours faithfully".' },
  sign: { icon: '✍️', name: 'Signature', id: 'Tanda tangan / nama', d: 'Nama pengirim (tanda tangan) di bawah salam penutup.' },
  ps: { icon: '📎', name: 'P.S.', id: 'Post scriptum (tambahan)', d: 'P.S. (postscript) = catatan tambahan yang ditulis SETELAH tanda tangan.' },
};

/* ---------- flaws for the inspection desk ---------- */
const FORMAL_GREET = /(sir|madam|to whom it may concern)/i;
const FORMAL_CLOSE = /(faithfully|sincerely|respectfully|yours truly)/i;
const FLAWS = {
  'no-date': { icon: '📅', name: 'No date', id: 'Tidak ada tanggal',
    why: 'Surat (letter) pribadi diberi tanggal di bagian atas supaya penerima tahu kapan surat ditulis.' },
  'no-greeting': { icon: '👋', name: 'No greeting', id: 'Tidak ada salam pembuka',
    why: 'Tidak ada greeting/salutation (mis. "Hi Raka," / "Dear Mum,"). Surat pribadi selalu dibuka dengan sapaan kepada penerima.' },
  'formal-greeting': { icon: '🎩', name: 'Formal greeting', id: 'Salam pembuka terlalu formal',
    why: '"Dear Sir/Madam" atau "To whom it may concern" dipakai untuk surat resmi kepada orang yang tidak dikenal. Untuk teman/keluarga pakai "Dear + nama" atau "Hi + nama".' },
  'formal-close': { icon: '🎩', name: 'Formal closing', id: 'Salam penutup terlalu formal',
    why: '"Yours faithfully / Yours sincerely / Respectfully" adalah penutup surat resmi. Untuk teman/keluarga pakai "Love," "Best wishes," "Cheers," atau "Take care,".' },
  'no-sign': { icon: '✍️', name: 'No signature', id: 'Tidak ada tanda tangan / nama',
    why: 'Tidak ada nama pengirim setelah salam penutup. Penerima jadi tidak tahu siapa yang menulis!' },
  'order': { icon: '🔀', name: 'Wrong order', id: 'Urutan bagian salah',
    why: 'Urutan bagian surat salah. Urutan yang benar: (alamat &) tanggal → greeting → opening → body → closing → complimentary close → signature → P.S.' },
};
const FORMAL_GREETS = ['Dear Sir or Madam,', 'Dear Sir/Madam,', 'To whom it may concern,'];
const FORMAL_CLOSES = ['Yours faithfully,', 'Yours sincerely,', 'Respectfully yours,'];

const cloneL = (L) => JSON.parse(JSON.stringify(L));
const partIdx = (L, p) => L.parts.findIndex((x) => x.p === p);
function letterIssues(L) {
  const ps = L.parts, has = (p) => ps.some((x) => x.p === p), get = (p) => (ps.find((x) => x.p === p) || {}).t || '';
  const out = [];
  if (L.form === 'letter' && !has('date')) out.push('no-date');
  if (!has('greeting')) out.push('no-greeting');
  else if (FORMAL_GREET.test(get('greeting'))) out.push('formal-greeting');
  if (!has('close')) out.push('no-close');
  else if (FORMAL_CLOSE.test(get('close'))) out.push('formal-close');
  if (!has('sign')) out.push('no-sign');
  let last = -1, bad = false;
  ps.forEach((x) => { const k = ORDER.indexOf(x.p); if (k < 0 || k < last) bad = true; last = Math.max(last, k); });
  if (bad) out.push('order');
  return out;
}
/* can this flaw be applied to this letter? */
function flawCan(L, f) {
  const has = (p) => partIdx(L, p) >= 0;
  if (f === 'no-date') return L.form === 'letter' && has('date');
  if (f === 'no-greeting' || f === 'formal-greeting') return has('greeting');
  if (f === 'formal-close') return has('close');
  if (f === 'no-sign') return has('sign');
  if (f === 'order') return has('greeting') && (has('ps') || has('body'));
  return false;
}
/* returns a damaged copy: ghost = {at, p} for a removed part, badAt = index of the wrong part */
function applyFlaw(L0, f) {
  const L = cloneL(L0);
  const rm = (p) => { const i = partIdx(L, p); L.parts.splice(i, 1); L.ghost = { at: i, p }; };
  if (f === 'no-date') rm('date');
  else if (f === 'no-greeting') rm('greeting');
  else if (f === 'no-sign') rm('sign');
  else if (f === 'formal-greeting') { const i = partIdx(L, 'greeting'); L.parts[i].t = pick(FORMAL_GREETS); L.badAt = i; }
  else if (f === 'formal-close') { const i = partIdx(L, 'close'); L.parts[i].t = pick(FORMAL_CLOSES); L.badAt = i; }
  else if (f === 'order') {
    if (partIdx(L, 'ps') >= 0) {
      const ps = L.parts.splice(partIdx(L, 'ps'), 1)[0];
      const at = partIdx(L, 'close'); L.parts.splice(at, 0, ps); L.badAt = at;
    } else {
      const g = L.parts.splice(partIdx(L, 'greeting'), 1)[0];
      const at = partIdx(L, 'body') + 1; L.parts.splice(at, 0, g); L.badAt = at;
    }
  }
  L.flaw = f;
  return L;
}

/* ---------- the reply checker (Write Back) ---------- */
const RX = {
  greeting: /^\s*(dear|hi|hello|hey|hiya|good (?:morning|afternoon|evening))\b[ \t]*([^,\n!.]{0,32})([,!])?/i,
  close: /^(lots of love|love always|love from|all my love|with love|love|best wishes|warm(?:est)? wishes|best regards|kind regards|regards|cheers|take care|big hugs|hugs(?: and kisses)?|xoxo|your (?:best |old |true |dear )?friend(?: forever)?|see you(?: soon| later)?|bye for now|talk soon|thanks again|many thanks|best|yours(?: faithfully| sincerely| truly)?|respectfully(?: yours)?|missing you|with (?:love and )?hugs)\b[^\n]{0,24}$/i,
  opening: /\b(how are you|how's (?:it going|life|everything|your)|how have you been|how was your|i hope (?:you|this|everything|all)|hope (?:you're|you are|you've|you have|all is|everything|this)|thanks? (?:you )?(?:so much |a lot |a million )?for (?:inviting|your|the)\b|it was (?:so )?(?:great|nice|lovely|good) to|long time no|what's up|greetings from|i've (?:just )?heard|i (?:just )?heard|kiki told me|guess what)/i,
  closing: /\b(write (?:back|soon|to me)|see you|can't wait|cannot wait|take care|keep in touch|talk (?:to you )?soon|let me know|hope to (?:hear|see)|reply soon|hear from you|miss you|stay (?:healthy|safe|well|strong)|get well soon|say hi to|give my love|hope you can (?:come|make it)|have (?:a great|a wonderful|fun|a nice))/i,
  formal: /\b(yours faithfully|yours sincerely|yours truly|dear sir|dear madam|sir or madam|sir\/madam|to whom it may concern|respectfully|i am writing to inform|please be informed|please be advised|hereby|kindly)\b/i,
  contraction: /\b(i'm|i've|i'll|i'd|it's|that's|can't|don't|won't|didn't|isn't|aren't|wasn't|weren't|couldn't|wouldn't|shouldn't|you're|you've|you'll|you'd|we're|we've|we'll|they're|let's|there's|here's|what's|who's|he's|she's|haven't|hasn't|doesn't|how's|it'll)\b/i,
};
const PURPOSES = {
  thank: { icon: '🙏', name: 'Thanking', id: 'berterima kasih', ex: 'Thank you so much for… / Thanks a lot for…', rx: /\b(thanks?\b|thank you|grateful|appreciate)/i },
  apology: { icon: '😔', name: 'Apologising', id: 'meminta maaf', ex: "I'm really sorry… / Please forgive me.", rx: /\b(sorry|apologi[sz]e|forgive me|my bad)\b/i },
  congrats: { icon: '🎉', name: 'Congratulating', id: 'memberi selamat', ex: 'Congratulations on… / Well done! / I\'m so proud of you.', rx: /\b(congratulations|congrats|well done|proud of you|great job|you did it|you deserve)/i },
  invite: { icon: '💌', name: 'Inviting', id: 'mengundang', ex: 'Would you like to come to…? / Do you want to join us?', rx: /\b(would you like to|do you want to|can you come|could you come|want to come|come (?:to|over|along|and)|join (?:us|me)|you're invited|you are invited|are you free|i'd love you to come|hope you can (?:come|make it))/i },
  accept: { icon: '👍', name: 'Accepting an invitation', id: 'menerima undangan', ex: "I'd love to come! / Count me in! / I'll be there.", rx: /\b(i'd love to|i would love to|count me in|i'll be there|i will be there|i can come|i'm coming|i'll come|of course i'll|wouldn't miss it)/i },
  decline: { icon: '🙅', name: 'Declining an invitation', id: 'menolak undangan', ex: "I'm afraid I can't come because…", rx: /\b(i'm afraid i can't|i can't come|i won't be able|i'm sorry i can't|unfortunately|can't make it)/i },
  sympathy: { icon: '💐', name: 'Showing sympathy', id: 'menunjukkan simpati', ex: "I'm so sorry to hear that… / Get well soon!", rx: /\b(sorry to hear|get well|feel better|hope you recover|thinking of you|speedy recovery|rest well|take it easy|stay strong)/i },
  greeting: { icon: '🎊', name: 'Holiday greetings', id: 'ucapan hari raya / liburan', ex: 'Happy New Year! / Eid Mubarak! / Wishing you…', rx: /\b(happy (?:new year|holidays?|lebaran|eid|birthday|christmas|chinese new year)|merry christmas|eid mubarak|selamat|season's greetings|wish(?:ing)? you)/i },
  farewell: { icon: '👋', name: 'Saying goodbye', id: 'berpamitan / perpisahan', ex: "I'll miss you! / Good luck in… / Keep in touch!", rx: /\b(miss you|good ?bye|good luck|keep in touch|farewell|safe trip|never forget|bon voyage)/i },
  news: { icon: '📰', name: 'Sharing news', id: 'berbagi kabar', ex: "Guess what? I've just… / Last weekend I…", rx: /\b(guess what|good news|big news|exciting news|i've just|i have just|i just|i've (?:been|got|started|joined|won|finished|moved|learnt|learned|made|had)|last (?:week|weekend|month|year|night|saturday|sunday)|yesterday)/i },
  intro: { icon: '🙋', name: 'Introducing yourself', id: 'memperkenalkan diri', ex: "My name is… I'm 16 and I live in…", rx: /\b(my name is|i'm \d+|i am \d+|\d+ years old|i live|i'm from|i come from|my hobb(?:y|ies)|i (?:really )?(?:like|love|enjoy))/i },
};
const purposeList = (task) => (Array.isArray(task.purpose) ? task.purpose : [task.purpose]);
const normQ = (t) => String(t).replace(/[’‘]/g, "'").replace(/\r/g, '');

/* split a typed reply into greeting / body / close / sign */
function splitReply(raw) {
  const t = normQ(raw).trim();
  const psM = t.match(/(^|\n)\s*P\.?\s?S\.?[:\s]/i);
  const main = (psM ? t.slice(0, psM.index) : t).trim();
  const lines = main.split('\n').map((s) => s.trim()).filter(Boolean);
  const r = { text: t, main, lines, ps: !!psM, greet: null, close: null, sign: null, body: main };
  const g = main.match(RX.greeting);
  if (g) r.greet = g;
  const isSign = (s) => s && s.length <= 40 && words(s).length <= 5 && /^[A-Z]/.test(s) && !/[.?:;]$/.test(s) && !RX.close.test(s);
  const n = lines.length;
  if (n >= 3 && isSign(lines[n - 1])) {
    const c = lines[n - 2];
    if (RX.close.test(c.replace(/[,!]\s*$/, '')) || (/,$/.test(c) && words(c).length <= 5)) {
      r.close = c; r.sign = lines[n - 1];
      r.body = lines.slice(0, n - 2).join('\n');
    }
  }
  if (!r.close) { // everything on one line?  "...See you! Love, Rina"
    const m = main.match(/(?:^|[.!?\n]\s*)((?:lots of love|love|best wishes|warm wishes|cheers|take care|hugs|xoxo|your friend|see you|yours(?: faithfully| sincerely| truly)?|best regards|regards)[^,\n]{0,12},)\s*([A-Z][\w'.-]*(?:\s+(?:&|and)?\s*[A-Z][\w'.-]*){0,3})\s*!?\s*$/i);
    if (m) { r.close = m[1]; r.sign = m[2]; r.body = main.slice(0, m.index + (m[0].length - m[0].trimStart().length)); }
  }
  return r;
}

function checkReply(raw, task) {
  const R = splitReply(raw), t = R.text, lower = t.toLowerCase();
  const checks = [];
  const add = (id, icon, label, ok, tip) => checks.push({ id, icon, label, ok: !!ok, tip });
  const names = task.name ? (Array.isArray(task.name) ? task.name : [task.name]) : null;
  // 1 greeting
  let gTip = 'Mulai dengan sapaan + nama + koma, mis. "Hi ' + (names ? names[0] : 'Rina') + ',"';
  let gOk = false;
  if (R.greet) {
    const who = (R.greet[2] || '').trim();
    if (FORMAL_GREET.test(R.greet[0])) gTip = '"Dear Sir/Madam" terlalu formal — sapa temanmu dengan namanya.';
    else if (!who) gTip = 'Sebutkan nama penerima setelah sapaan, mis. "Dear ' + (names ? names[0] : 'Rina') + ',".';
    else if (names && !names.some((n) => who.toLowerCase().includes(n.toLowerCase()))) gTip = 'Surat ini untuk ' + names[0] + ' — tulis namanya di salam pembuka.';
    else if (!R.greet[3]) gTip = 'Beri koma setelah salam pembuka: "Hi ' + who + ',"';
    else gOk = true;
  }
  add('greeting', '👋', 'Greeting with the name', gOk, gTip);
  // 2 opening
  add('opening', '💬', 'Friendly opening', RX.opening.test(R.body), 'Buka dengan ramah: "How are you?", "I hope you\'re well.", "Thanks for your letter!"');
  // 3 purpose
  const miss = purposeList(task).filter((p) => !PURPOSES[p].rx.test(t));
  add('purpose', '🎯', 'Purpose expression: ' + purposeList(task).map((p) => PURPOSES[p].name.toLowerCase()).join(' + '), !miss.length,
    'Gunakan ungkapan untuk ' + miss.map((p) => PURPOSES[p].id + ' (' + PURPOSES[p].ex + ')').join('; '));
  // 4 topic
  const kws = task.keywords || [];
  add('topic', '🗒️', 'About the topic', !kws.length || kws.some((k) => lower.includes(k.toLowerCase())), 'Sebutkan detail sesuai tugas, mis.: ' + kws.slice(0, 4).join(', '));
  // 5 closing line
  add('closing', '🔚', 'Closing line', RX.closing.test(R.body), 'Tambahkan kalimat penutup: "Write back soon!", "See you soon!", "Can\'t wait to…", "Take care!"');
  // 6 complimentary close + signature
  add('signoff', '💌', 'Sign-off + your name', R.close && R.sign && !RX.formal.test(R.close),
    R.close && RX.formal.test(R.close) ? '"' + R.close + '" adalah penutup surat resmi. Pakai "Love," "Best wishes," "Cheers,".' : 'Akhiri dengan salam penutup + koma di satu baris, lalu namamu di baris berikutnya: "Love,⏎Rina"');
  // 7 informal tone
  const fm = t.match(RX.formal);
  add('tone', '😊', 'Friendly, informal tone', !fm && RX.contraction.test(t),
    fm ? '"' + fm[0] + '" terlalu formal untuk surat pribadi.' : 'Pakai kontraksi agar terdengar akrab: I\'m, it\'s, can\'t, don\'t, I\'ll…');
  // 8 capitals & punctuation
  let mTip = '';
  if (/(^|[\s(])i([\s,.!?']|$)/.test(t)) mTip = 'Kata ganti "I" selalu huruf kapital (bukan "i").';
  else if (/^[a-z]/.test(t)) mTip = 'Awali suratmu dengan huruf kapital.';
  else if (/[.!?]\s+[a-z]/.test(R.body)) mTip = 'Setiap kalimat diawali huruf kapital (setelah . ! ?).';
  else if (!/[.!?]/.test(R.body)) mTip = 'Akhiri kalimat-kalimatmu dengan tanda baca (. ! ?).';
  add('mech', '🔤', 'Capital letters & punctuation', !mTip, mTip);
  // 9 length
  const n = words(t).length, min = task.min || 30, max = task.max || 150;
  add('length', '📏', `Length: ${min}–${max} words (${n})`, n >= min && n <= max, n < min ? `Terlalu pendek — tambah detail (minimal ${min} kata).` : `Terlalu panjang — ruangnya terbatas (maksimal ${max} kata).`);
  const passed = checks.filter((c) => c.ok).length;
  return { checks, passed, total: checks.length, R };
}

/* colour highlights of the parts found in a typed reply */
function highlightReply(raw, task) {
  const R = splitReply(raw), t = R.text;
  const ranges = [];
  const addRx = (rx, cls, from = 0, to = t.length) => {
    const g = new RegExp(rx.source, 'gi'); g.lastIndex = from; let m;
    while ((m = g.exec(t)) && m.index < to) { if (!m[0].length) { g.lastIndex++; continue; } ranges.push([m.index, m.index + m[0].length, cls]); }
  };
  if (R.greet) ranges.push([R.greet.index, R.greet.index + R.greet[0].length, 'hl-greet']);
  if (R.close) { const i = t.lastIndexOf(R.close); if (i >= 0) ranges.push([i, i + R.close.length, 'hl-close']); }
  if (R.sign) { const i = t.lastIndexOf(R.sign); if (i >= 0) ranges.push([i, i + R.sign.length, 'hl-sign']); }
  addRx(RX.formal, 'hl-formal');
  purposeList(task).forEach((p) => addRx(PURPOSES[p].rx, 'hl-purpose'));
  addRx(RX.opening, 'hl-open');
  addRx(RX.closing, 'hl-closing');
  addRx(RX.contraction, 'hl-contr');
  ranges.sort((a, b) => a[0] - b[0] || b[1] - a[1]);
  let out = '', pos = 0;
  ranges.forEach(([s, e, c]) => { if (s < pos) return; out += esc(t.slice(pos, s)) + `<mark class="${c}">${esc(t.slice(s, e))}</mark>`; pos = e; });
  out += esc(t.slice(pos));
  return out.replace(/\n/g, '<br>');
}
const HL_LEGEND = [['hl-greet', '👋 Greeting'], ['hl-open', '💬 Opening'], ['hl-purpose', '🎯 Purpose'], ['hl-closing', '🔚 Closing'], ['hl-close', '💌 Sign-off'], ['hl-sign', '✍️ Name'], ['hl-contr', '😊 Contraction'], ['hl-formal', '🎩 Too formal']];

/* default sentence starters for the writing pad */
const STARTERS = {
  greeting: ['Hi {name},', 'Dear {name},', 'Hello {name},'],
  opening: ['How are you?', "I hope you're well.", 'Thanks for your letter!', 'Guess what?'],
  purpose: {
    thank: ['Thank you so much for', 'Thanks a lot for', "It's perfect because"],
    apology: ["I'm really sorry, but", 'Please forgive me.', "I'll make it up to you by"],
    congrats: ['Congratulations on', "I'm so proud of you!", 'You totally deserve it!'],
    invite: ['Would you like to come to', "We're meeting at", 'Please bring'],
    accept: ["I'd love to come!", "I'll be there.", 'Do you need any help with'],
    decline: ["I'm afraid I can't come because", 'Maybe next time!'],
    sympathy: ["I'm so sorry to hear that", 'Get well soon!', "Don't worry about"],
    greeting: ['Happy New Year!', 'Eid Mubarak!', 'Wishing you and your family'],
    farewell: ["I'll really miss you.", 'Good luck in', 'Please keep in touch!'],
    news: ["Guess what? I've just", 'Last weekend I', "I'm so excited because"],
    intro: ['My name is', "I'm 16 and I live in", 'In my free time I love'],
  },
  closing: ['Write back soon!', 'See you soon!', "Can't wait to see you!", 'Take care!'],
  close: ['Love,', 'Best wishes,', 'Cheers,', 'Take care,', 'Lots of love,'],
};

const REACT = {
  love: ['Aww, this made my day! 💕', 'This is the sweetest letter ever!', 'I\'m keeping this one forever!'],
  happy: ['Thank you! That was nice to read.', 'Lovely letter — just a few little things to fix.', 'Yay, mail for me!'],
  confused: ['Hmm… I\'m a bit confused by this letter.', 'Wait — who is this from? What do you mean?', 'Oh… this sounds a bit strange.'],
};

/* ---------- XP ranks & badges ---------- */
const RANKS = [
  [0, 'Trainee Carrier', '🐣'], [150, 'Mail Runner', '👟'], [400, 'Postcard Pro', '📮'], [750, 'Letter Whisperer', '💌'],
  [1200, 'Stamp Master', '🏷️'], [1800, 'Island Postmaster', '🏤'], [2600, 'Legend of Lumi', '🌈'],
];
const BADGES = {
  first: { icon: '📬', name: 'First Delivery', d: 'Finish your first day on Lumi Island.' },
  spring: { icon: '🌸', name: 'Spring Carrier', d: 'Pass every Spring day.' },
  summer: { icon: '☀️', name: 'Summer Carrier', d: 'Pass every Summer day.' },
  autumn: { icon: '🍂', name: 'Autumn Carrier', d: 'Pass every Autumn day.' },
  winter: { icon: '❄️', name: 'Winter Carrier', d: 'Pass every Winter day.' },
  eagle: { icon: '🔍', name: 'Eagle Eye', d: 'Finish an inspection shift with no mistakes.' },
  doctor: { icon: '🩹', name: 'Letter Doctor', d: 'Mend a whole letter without a single wrong tap or fix.' },
  ears: { icon: '🎧', name: 'Good Listener', d: 'Answer every voice-mail question right without the transcript.' },
  writer: { icon: '✍️', name: 'Heartfelt Writer', d: 'Send a reply that passes every check.' },
  stars: { icon: '⭐', name: 'Star Carrier', d: 'Get 3 stars on 5 different days.' },
  rush: { icon: '⚡', name: 'Sorting Champ', d: 'Score 25 in Sorting Rush.' },
  words: { icon: '📚', name: 'Word Collector', d: 'Collect 25 words in your Word Bank.' },
  album: { icon: '🏷️', name: 'Philatelist', d: 'Collect 12 stamps for your album.' },
  cozy: { icon: '🏡', name: 'Cozy Home', d: 'Put 5 decorations in your post office.' },
  friend: { icon: '💞', name: 'Best Friends', d: 'Reach 5 hearts with a villager.' },
  navigator: { icon: '🗺️', name: 'Island Navigator', d: 'Deliver 6 smudged letters on the first try.' },
};

/* ---------- shop: stamps & decorations ---------- */
const SHOP_STAMPS = [
  { id: 'st-rafflesia', e: '🌺', name: 'Rafflesia', cost: 20 }, { id: 'st-komodo', e: '🦎', name: 'Komodo', cost: 25 },
  { id: 'st-batik', e: '🎨', name: 'Batik Pattern', cost: 25 }, { id: 'st-wayang', e: '🎭', name: 'Shadow Puppet', cost: 30 },
  { id: 'st-angklung', e: '🎋', name: 'Angklung', cost: 30 }, { id: 'st-durian', e: '🍈', name: 'Durian', cost: 35 },
  { id: 'st-volcano', e: '🌋', name: 'Volcano', cost: 35 }, { id: 'st-turtle', e: '🐢', name: 'Sea Turtle', cost: 40 },
  { id: 'st-orangutan', e: '🦧', name: 'Orangutan', cost: 45 }, { id: 'st-coffee', e: '☕', name: 'Kopi Tubruk', cost: 45 },
  { id: 'st-rocket', e: '🚀', name: 'Space Mail', cost: 60 }, { id: 'st-rainbow', e: '🌈', name: 'Rainbow (rare)', cost: 80 },
];
const DECOR = [
  { id: 'd-plant', e: '🪴', name: 'Potted plant', slot: 'floor1', cost: 30 }, { id: 'd-lamp', e: '🛋️', name: 'Cozy sofa', slot: 'floor2', cost: 70 },
  { id: 'd-clock', e: '🕰️', name: 'Old clock', slot: 'wall1', cost: 40 }, { id: 'd-frame', e: '🖼️', name: 'Island painting', slot: 'wall2', cost: 45 },
  { id: 'd-radio', e: '📻', name: 'Lo-fi radio', slot: 'desk', cost: 50 }, { id: 'd-books', e: '📚', name: 'Book stack', slot: 'shelf', cost: 35 },
  { id: 'd-cat', e: '🐈', name: 'Office cat', slot: 'rug', cost: 90 }, { id: 'd-lights', e: '🏮', name: 'Paper lantern', slot: 'ceiling', cost: 55 },
  { id: 'd-fish', e: '🐠', name: 'Fish tank', slot: 'corner', cost: 80 }, { id: 'd-cactus', e: '🌵', name: 'Window cactus', slot: 'window', cost: 25 },
];

/* ---------- Sorting Rush ---------- */
const BINS = {
  thank: { icon: '🙏', name: 'Thank-you', at: 0 }, invite: { icon: '💌', name: 'Invitation', at: 0 }, apology: { icon: '😔', name: 'Apology', at: 0 },
  congrats: { icon: '🎉', name: 'Congrats', at: 6 }, sympathy: { icon: '💐', name: 'Get well', at: 12 }, greeting: { icon: '🎊', name: 'Holiday', at: 18 },
  farewell: { icon: '👋', name: 'Farewell', at: 24 }, formal: { icon: '🎩', name: 'Formal → Return', at: 30 },
};
const RUSH_CARDS = [
  ['Thanks a million for the batik shirt, Grandma! It fits perfectly.', 'thank'], ['Thank you for helping me move my desk last Sunday!', 'thank'],
  ['I really appreciate the cookies you sent. They were gone in five minutes!', 'thank'], ['Thanks so much for lending me your bike for the trip.', 'thank'],
  ['You saved my day! Thank you for fixing my laptop.', 'thank'], ['Thanks for the birthday playlist — I listen to it every morning!', 'thank'],
  ['Would you like to come to my sweet seventeen party on Saturday?', 'invite'], ["We're having a barbecue at the beach. Do you want to join us?", 'invite'],
  ["Can you come to our band's first concert next Friday at 7?", 'invite'], ["You're invited to my sister's wedding! Please bring your family.", 'invite'],
  ['Are you free on Sunday? Come over and watch the match with us!', 'invite'], ['Join us for buka bersama at my house this Thursday!', 'invite'],
  ["I'm so sorry I forgot your birthday. Please forgive me!", 'apology'], ["Sorry I broke your umbrella. I'll buy you a new one tomorrow.", 'apology'],
  ["I'm really sorry I was rude yesterday. I was just tired.", 'apology'], ["Sorry I couldn't come to your recital. I'll be there next time!", 'apology'],
  ['I apologise for losing your charger. My bad!', 'apology'], ["I'm sorry I didn't reply sooner — my phone was broken.", 'apology'],
  ['Congratulations on passing your driving test!', 'congrats'], ["Well done on winning the debate! I'm so proud of you.", 'congrats'],
  ['Congrats on getting into the national team! You deserve it.', 'congrats'], ['Great job on your science project — first place!', 'congrats'],
  ["Congratulations on your new baby brother! He's so cute.", 'congrats'], ['You did it! Congratulations on your scholarship!', 'congrats'],
  ["I'm so sorry to hear you're in hospital. Get well soon!", 'sympathy'], ['Thinking of you. I hope your leg heals quickly.', 'sympathy'],
  ['Get well soon! Drink lots of water and rest well.', 'sympathy'], ["I was so sorry to hear about the flood. We're here for you.", 'sympathy'],
  ["Feel better soon! Class isn't the same without you.", 'sympathy'], ['Sending you a big hug. I hope you recover quickly.', 'sympathy'],
  ['Eid Mubarak! Mohon maaf lahir dan batin.', 'greeting'], ['Merry Christmas and a happy New Year to you and your family!', 'greeting'],
  ['Happy Chinese New Year! Wishing you lots of luck.', 'greeting'], ["Season's greetings from all of us at Honey Bun Bakery!", 'greeting'],
  ['Happy Lebaran! Save some ketupat for me!', 'greeting'], ['Wishing you a peaceful and happy holiday!', 'greeting'],
  ["I'll miss you so much! Good luck in Osaka.", 'farewell'], ['Have a safe trip, and keep in touch!', 'farewell'],
  ["Goodbye, Lumi Island! I'll never forget you all.", 'farewell'], ['Good luck at your new school. Please write to me!', 'farewell'],
  ["It's my last week here. I'll really miss our badminton games.", 'farewell'], ['Bon voyage! Send me photos from Australia.', 'farewell'],
  ['Dear Sir or Madam, I am writing to apply for the position of cashier.', 'formal'], ['To whom it may concern: please find attached my complaint.', 'formal'],
  ['Dear Sir, I wish to request a refund for the broken kettle. Yours faithfully.', 'formal'], ['Please be informed that the office will be closed on Monday.', 'formal'],
  ['Dear Madam, I hereby confirm my booking. Yours sincerely, B. Santoso.', 'formal'], ['Kindly send the invoice to our finance department.', 'formal'],
];

/* ---------- glossary ---------- */
const GLOSSARY = {
  'personal letter': { d: 'A friendly letter to someone you know, like a friend or relative.', id: 'surat pribadi', ex: 'I wrote a personal letter to my grandma.' },
  greeting: { d: 'The words at the start of a letter, e.g. "Dear Rina,".', id: 'salam pembuka', ex: 'Start with a greeting like "Hi Tom,".' },
  salutation: { d: 'Another word for the greeting of a letter.', id: 'salam pembuka', ex: '"Dear Mum," is a warm salutation.' },
  'complimentary close': { d: 'The polite word(s) before your name, e.g. "Love," or "Best wishes,".', id: 'salam penutup', ex: '"Cheers," is a friendly complimentary close.' },
  signature: { d: 'Your name written at the end of a letter.', id: 'tanda tangan / nama', ex: 'Don\'t forget your signature!' },
  postscript: { d: 'An extra note after the signature, starting with P.S.', id: 'catatan tambahan (P.S.)', ex: 'P.S. I miss your cooking!' },
  'pen pal': { d: 'A friend, often in another country, you write letters or emails to.', id: 'sahabat pena', ex: 'My pen pal lives in Australia.' },
  invitation: { d: 'A letter or message asking someone to come to an event.', id: 'undangan', ex: 'Thanks for the invitation to your party!' },
  rsvp: { d: 'A request to reply and say if you will come to an event.', id: 'mohon balasan (datang/tidak)', ex: 'Please RSVP by Friday.' },
  postcard: { d: 'A card with a picture on one side, sent without an envelope.', id: 'kartu pos', ex: 'She sent me a postcard from Bali.' },
  envelope: { d: 'The paper cover you put a letter in.', id: 'amplop', ex: 'Write the address on the envelope.' },
  recipient: { d: 'The person who receives a letter.', id: 'penerima', ex: 'Who is the recipient of this letter?' },
  contraction: { d: "A short form like I'm, don't or can't.", id: 'bentuk singkat (kontraksi)', ex: "\"I'm\" is a contraction of \"I am\"." },
  informal: { d: 'Relaxed and friendly, used with people you know well.', id: 'tidak resmi / santai', ex: 'Use informal language with friends.' },
  formal: { d: 'Serious and official, used with strangers or institutions.', id: 'resmi', ex: '"Yours faithfully" is formal.' },
};

/* ---------- handbook (Bahasa Indonesia) ---------- */
const EXAMPLE_LETTER = {
  form: 'letter',
  parts: [
    { p: 'address', t: 'Carrot Cottage\nLumi Island' },
    { p: 'date', t: '5 May 2026' },
    { p: 'greeting', t: 'Dear Dinda,' },
    { p: 'opening', t: "How are you? Thanks for your lovely postcard from Bali — it's on my wall now!" },
    { p: 'body', t: "I've got some exciting news. Last week I was chosen as the new OSIS secretary! I was so nervous during the speech, but my friends cheered for me the whole time." },
    { p: 'body', t: "Are you free during the school holidays? Would you like to come and stay with us? We can go snorkelling and eat Nenek Lili's kue lapis every day." },
    { p: 'closing', t: "Write back soon and tell me about your holiday!" },
    { p: 'close', t: 'Lots of love,' },
    { p: 'sign', t: 'Kiki' },
    { p: 'ps', t: "P.S. Don't forget my souvenir!" },
  ],
};
const HANDBOOK = [
  { id: 'function', icon: '💌', title: 'Apa itu personal letter?', html: `
    <p><b>Personal letter</b> (surat pribadi) adalah surat, email, kartu pos, atau kartu ucapan yang ditulis untuk orang yang kita kenal: teman, keluarga, guru, atau sahabat pena (<i>pen pal</i>).</p>
    <h4>Social function (tujuan komunikatif)</h4>
    <p>Menjalin dan menjaga hubungan baik dengan cara:</p>
    <ul><li>📰 <b>berbagi kabar</b> (sharing news) — <i>Guess what? I've just joined the badminton team!</i></li>
    <li>💌 <b>mengundang</b> (inviting) — <i>Would you like to come to my party?</i></li>
    <li>🙏 <b>berterima kasih</b> (thanking) — <i>Thank you so much for the present!</i></li>
    <li>😔 <b>meminta maaf</b> (apologising) — <i>I'm really sorry I missed your recital.</i></li>
    <li>🎉 <b>memberi selamat</b> (congratulating) — <i>Congratulations on winning the olympiad!</i></li>
    <li>💐 <b>menunjukkan simpati</b> (sympathy) — <i>I'm so sorry to hear you're ill. Get well soon!</i></li>
    <li>❓ <b>menanyakan kabar</b> (asking about) — <i>How was your trip?</i></li>
    <li>👋 <b>berpamitan</b> (farewell) dan 🎊 <b>ucapan hari raya</b> (holiday greetings).</li></ul>` },
  { id: 'structure', icon: '🧩', title: 'Generic structure', html: `
    <table class="hb-t"><tr><th>Bagian</th><th>Isi</th><th>Contoh</th></tr>
    <tr><td>🏠📅 (Alamat &) tanggal</td><td>Kanan atas. Tanggal wajib di surat (letter); di email muncul otomatis.</td><td><i>5 May 2026</i></td></tr>
    <tr><td>👋 Greeting / salutation</td><td>Sapaan + nama + koma</td><td><i>Dear Rina, · Hi Tom,</i></td></tr>
    <tr><td>💬 Opening</td><td>Menanyakan kabar / menanggapi surat sebelumnya</td><td><i>How are you? Thanks for your last letter!</i></td></tr>
    <tr><td>📝 Body</td><td>Tujuan utama: kabar, undangan, terima kasih, maaf…</td><td><i>Guess what? I've just…</i></td></tr>
    <tr><td>🔚 Closing</td><td>Kalimat penutup</td><td><i>Write back soon! Can't wait to see you.</i></td></tr>
    <tr><td>💌 Complimentary close</td><td>Salam penutup informal + koma</td><td><i>Love, · Best wishes, · Take care, · Cheers,</i></td></tr>
    <tr><td>✍️ Signature</td><td>Nama pengirim</td><td><i>Kiki</i></td></tr>
    <tr><td>📎 P.S.</td><td>Tambahan setelah tanda tangan (opsional)</td><td><i>P.S. I miss you!</i></td></tr></table>
    <h4>Contoh surat berlabel</h4>{{EXAMPLE}}` },
  { id: 'language', icon: '🔤', title: 'Language features', html: `
    <ul><li>😊 <b>Bahasa informal & akrab</b> — <i>Guess what? · Hey! · Awesome!</i></li>
    <li>✂️ <b>Kontraksi</b> — <i>I'm, it's, can't, don't, I'll, we're</i> (lebih akrab daripada <i>I am, do not</i>).</li>
    <li>👤 <b>Kata ganti orang</b> — <i>I, you, we, my, your</i>: penulis berbicara langsung kepada pembaca.</li>
    <li>⏳ <b>Campuran tenses</b>:
      <br>• Simple Present — kebiasaan/fakta: <i>I live near the pier.</i>
      <br>• Simple Past — kejadian lampau: <i>Yesterday we <b>climbed</b> Borobudur.</i>
      <br>• Present Perfect — kabar baru: <i>I<b>'ve just</b> opened a café!</i>
      <br>• Present Continuous / going to / will — rencana: <i>We're <b>going</b> snorkelling tomorrow. I'<b>ll</b> call you.</i></li>
    <li>❤️ <b>Ungkapan perasaan</b> — <i>I'm so happy/proud/sorry · I miss you · I can't wait!</i></li>
    <li>❗ <b>Tanda seru & pertanyaan</b> untuk nada hidup — <i>Guess what? · It was amazing!</i></li></ul>
    <h4>Grammar yang sering salah</h4>
    <ul><li>Subjek <b>I/you/we/they</b> + verb dasar: <i>I <b>go</b></i> (bukan <i>I goes</i>).</li>
    <li>Setelah <b>did/didn't, can, must, will</b> → verb dasar: <i>I didn't <b>see</b>, you must <b>drink</b></i>.</li>
    <li>Present perfect = have/has + V3: <i>I have <b>drawn</b></i> (bukan <i>have drew</i>).</li></ul>` },
  { id: 'expressions', icon: '💬', title: 'Ungkapan per tujuan', html: `
    <table class="hb-t"><tr><th>Tujuan</th><th>Ungkapan</th></tr>
    <tr><td>🙏 Thanking</td><td><i>Thank you so much for… · Thanks a lot/a million for… · I really appreciate…</i></td></tr>
    <tr><td>😔 Apologising</td><td><i>I'm really sorry (that/for)… · Please forgive me. · I'll make it up to you.</i></td></tr>
    <tr><td>🎉 Congratulating</td><td><i>Congratulations on… · Well done! · I'm so proud of you. · You deserve it!</i></td></tr>
    <tr><td>💌 Inviting</td><td><i>Would you like to come to…? · Do you want to join us? · Can you come…? · Let me know by…</i></td></tr>
    <tr><td>👍 Accepting</td><td><i>I'd love to come! · Count me in! · I'll be there.</i></td></tr>
    <tr><td>🙅 Declining</td><td><i>Thanks for inviting me, but I'm afraid I can't come because… · Maybe next time!</i></td></tr>
    <tr><td>💐 Sympathy</td><td><i>I'm so sorry to hear that… · Get well soon! · Thinking of you. · Stay strong.</i></td></tr>
    <tr><td>🎊 Holiday</td><td><i>Eid Mubarak! · Merry Christmas! · Happy New Year! · Wishing you and your family…</i></td></tr>
    <tr><td>👋 Farewell</td><td><i>I'll really miss you. · Good luck in… · Please keep in touch! · Have a safe trip!</i></td></tr>
    <tr><td>📰 News</td><td><i>Guess what? · I've got some exciting news! · Last weekend I…</i></td></tr></table>
    <p>💡 Saat <b>menolak undangan</b>, tetap ucapkan terima kasih dan beri alasan singkat. Saat <b>menulis kartu simpati</b>, beri semangat — jangan menakut-nakuti.</p>` },
  { id: 'forms', icon: '📨', title: 'Letter, email, postcard, card', html: `
    <ul><li>✉️ <b>Letter</b> — lengkap: (alamat), tanggal, greeting … signature. Dikirim dalam amplop.</li>
    <li>📧 <b>Email</b> — ada <i>To</i> dan <i>Subject</i> (judul singkat). Tanggal otomatis, jadi tidak perlu ditulis.</li>
    <li>🏞️ <b>Postcard</b> — ruang sempit! Pesan singkat di kiri, alamat penerima di kanan. Sering dibuka dengan <i>Greetings from…!</i></li>
    <li>🎴 <b>Card</b> (kartu ucapan) — ulang tahun, hari raya, selamat, simpati. Pendek dan hangat.</li>
    <li>🗒️ <b>Note</b> — pesan singkat, mis. ditempel di pintu atau dititipkan.</li></ul>` },
  { id: 'formal', icon: '🎩', title: 'Personal vs formal letter', html: `
    <table class="hb-t"><tr><th></th><th>Personal (pribadi)</th><th>Formal (resmi)</th></tr>
    <tr><td>Untuk</td><td>teman, keluarga, sahabat pena</td><td>perusahaan, sekolah, instansi, orang tak dikenal</td></tr>
    <tr><td>Greeting</td><td><i>Dear Rina, · Hi Tom, · Hey Pip,</i></td><td><i>Dear Sir/Madam, · To whom it may concern,</i></td></tr>
    <tr><td>Bahasa</td><td>santai, kontraksi, perasaan, tanda seru</td><td>baku, tanpa kontraksi: <i>I am writing to inform you…</i></td></tr>
    <tr><td>Complimentary close</td><td><i>Love, · Best wishes, · Cheers, · Take care,</i></td><td><i>Yours faithfully, · Yours sincerely,</i></td></tr></table>
    <p>⚠️ Di game ini, <b>Dear Sir/Madam</b> dan <b>Yours faithfully</b> di surat untuk teman adalah <b>kesalahan</b> — surat harus dikembalikan (RETURN)!</p>` },
  { id: 'tips', icon: '✅', title: 'Tips menulis (Write Back)', html: `
    <p>Pemeriksa otomatis di game mengecek 9 hal:</p>
    <ol><li>👋 <b>Greeting</b> dengan nama + koma: <i>Hi Mimi,</i></li>
    <li>💬 <b>Opening</b> ramah: <i>How are you? / I hope you're well.</i></li>
    <li>🎯 <b>Ungkapan tujuan</b> sesuai tugas (thank you for / I'm sorry / congratulations / would you like to come…)</li>
    <li>🗒️ <b>Topik</b>: sebut detail dari tugas.</li>
    <li>🔚 <b>Closing line</b>: <i>Write back soon! / Can't wait to see you!</i></li>
    <li>💌 <b>Sign-off</b>: salam penutup di satu baris, nama di baris berikutnya.</li>
    <li>😊 <b>Nada informal</b>: pakai kontraksi, hindari bahasa resmi.</li>
    <li>🔤 <b>Huruf kapital & tanda baca</b>: "I" kapital, awal kalimat kapital, akhiri dengan . ! ?</li>
    <li>📏 <b>Panjang</b> sesuai ruang (kartu pos lebih pendek!).</li></ol>
    <p>💡 Tekan <b>Enter</b> untuk pindah baris: greeting, isi, closing, salam penutup, dan nama masing-masing sebaiknya di baris sendiri.</p>` },
];
