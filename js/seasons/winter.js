'use strict';
/* WINTER — holiday cards & greetings, farewell letters, the last post of the year */

DAYS.push({
  id: 'wi1', season: 'winter', n: 10, icon: '🌙', title: 'Holiday Cards',
  stamp: { e: '🌙', name: 'Crescent Moon' },
  intro: "Snow on Lumi Island — that hasn't happened in ten years! It's holiday-card season: Lebaran, Christmas, Chinese New Year and New Year cards all at once. The desk is going to be busy!",
  introId: 'Musim kartu ucapan hari raya: Lebaran, Natal, Imlek, dan Tahun Baru sekaligus. Meja pemeriksaan akan sibuk!',
  vocab: {
    ketupat: { d: 'Rice cooked in a woven palm-leaf case, eaten at Lebaran.', id: 'ketupat', ex: 'Please save me some ketupat!' },
    'mohon maaf lahir dan batin': { d: 'An Indonesian Lebaran greeting asking forgiveness for all mistakes.', id: 'mohon maaf lahir dan batin', ex: 'Eid Mubarak! Mohon maaf lahir dan batin.' },
    leave: { d: 'Time when you are allowed to be away from work.', id: 'cuti', ex: "I'll come home when I get my leave." },
    'prayer mat': { d: 'A small carpet used for praying.', id: 'sajadah', ex: "I'm sending you a new prayer mat." },
    "season's greetings": { d: 'A general holiday greeting for people of all celebrations.', id: 'salam hari raya (umum)', ex: "Season's greetings from all of us!" },
  },
  tasks: [
    {
      type: 'inspect', time: 140, rush: true, title: 'Holiday card rush',
      rules: ['no-date', 'no-greeting', 'formal-greeting', 'formal-close', 'no-sign', 'order'],
      letters: [
        { form: 'card', from: 'Nenek Lili', parts: [
          { p: 'greeting', t: 'Dear neighbours,' }, { p: 'opening', t: 'Eid Mubarak!' },
          { p: 'body', t: 'Mohon maaf lahir dan batin. Please come to Bamboo Warung on the second day of Lebaran for free ketupat and opor ayam.' },
          { p: 'close', t: 'Warm wishes,' }, { p: 'sign', t: 'Nenek Lili' }] },
        { form: 'card', from: 'Mimi', parts: [
          { p: 'greeting', t: 'Dear Pak Daniel,' }, { p: 'opening', t: 'Merry Christmas!' },
          { p: 'body', t: 'Thank you for teaching me so patiently this year. I hope you have a peaceful holiday with your family.' },
          { p: 'close', t: 'Best wishes,' }, { p: 'sign', t: 'Mimi' }] },
        { form: 'letter', from: 'Sari', parts: [
          { p: 'date', t: '20 December 2026' }, { p: 'greeting', t: 'Dear Kakek and Nenek,' }, { p: 'opening', t: "How are you? I hope it isn't too rainy in Garut." },
          { p: 'body', t: "School has finished, and we're coming home for the holidays next Friday. I can't wait to eat your dodol!" },
          { p: 'close', t: 'Love,' }, { p: 'sign', t: 'Sari' }, { p: 'ps', t: "P.S. I've grown five centimetres!" }] },
        { form: 'postcard', from: 'Tomo', addr: ['Nami', 'Asrama Putri Blok C', 'Yogyakarta'], parts: [
          { p: 'date', t: 'Lumi Island, 22 December' }, { p: 'greeting', t: 'Hi Kak Nami,' }, { p: 'opening', t: 'Happy holidays from Lumi Island!' },
          { p: 'body', t: "It's snowing on the island for the first time in ten years. I'm building a snow-frog!" },
          { p: 'close', t: 'Cheers,' }, { p: 'sign', t: 'Tomo' }] },
        { form: 'email', from: 'Kiki', head: { from: 'kiki@lumi.post', to: 'dinda@kotamail.id', subject: 'Happy New Year!' }, parts: [
          { p: 'greeting', t: 'Hey Dinda,' }, { p: 'opening', t: 'Happy New Year!' },
          { p: 'body', t: "Let's make a list of New Year's resolutions together. Mine is to win the badminton cup!" },
          { p: 'closing', t: 'Write back soon!' }, { p: 'close', t: 'Love,' }, { p: 'sign', t: 'Kiki' }] },
        { form: 'card', from: 'Bo', parts: [
          { p: 'greeting', t: 'Dear Pak Liem,' }, { p: 'opening', t: 'Happy Chinese New Year!' },
          { p: 'body', t: 'Thank you for always buying my bread. I wish you a year full of luck and good health.' },
          { p: 'close', t: 'Warm wishes,' }, { p: 'sign', t: 'Bo' }] },
        { form: 'letter', from: 'Pip', parts: [
          { p: 'date', t: '23 December 2026' }, { p: 'greeting', t: 'Dear Ella,' }, { p: 'opening', t: 'Merry Christmas!' },
          { p: 'body', t: "Thank you for the koala keyring. I've hung it on my sketchbook. Here's a little comic about our island in winter." },
          { p: 'closing', t: 'Have a great summer holiday!' }, { p: 'close', t: 'Your pen pal,' }, { p: 'sign', t: 'Pip' }] },
      ],
    },
    {
      type: 'anatomy',
      intro: "Nenek Lili's grandson Arif can't come home for Lebaran this year. Label the parts of his card.",
      introId: 'Cucu Nenek Lili, Arif, tidak bisa mudik Lebaran tahun ini. Beri label bagian-bagian kartunya.',
      letter: {
        form: 'card', from: 'Arif',
        sumId: 'Kartu Lebaran dari Arif, perawat di Jakarta yang tidak bisa mudik; ia mengirim sajadah dan nastar dan berjanji pulang saat cuti.',
        parts: [
          { p: 'greeting', t: 'Dear Nenek,' },
          { p: 'opening', t: 'Eid Mubarak! Selamat Hari Raya Idul Fitri, [[mohon maaf lahir dan batin]].' },
          { p: 'body', t: "I'm so sad I can't come home for Lebaran this year. I'm a nurse, and the hospital needs me during the holiday, but I'll video-call you after Eid prayers. Please save me some [[ketupat]] and your famous opor ayam!" },
          { p: 'body', t: "I'm sending you a new [[prayer mat]] and a box of nastar. Don't eat them all at once!" },
          { p: 'closing', t: "I'll come home as soon as I get my [[leave]]. I miss you so much." },
          { p: 'close', t: 'Love always,' },
          { p: 'sign', t: 'Arif' },
          { p: 'ps', t: 'P.S. Say hi to Bo and tell him his honey buns are still the best.' },
        ],
      },
      qs: [{
        q: 'Which feeling does Arif express in the body of the card?', qId: 'Perasaan apa yang diungkapkan Arif?',
        opts: [
          { t: 'He is sad because he cannot come home.', ok: true, why: '"I\'m so sad I can\'t come home for Lebaran this year."' },
          { t: 'He is angry with the hospital.', why: 'Ia sedih, tetapi tidak marah pada rumah sakit.' },
          { t: 'He is bored in Jakarta.', why: 'Tidak ada ungkapan bosan.' }],
      }],
    },
    {
      type: 'voice', from: 'bo',
      msg: "Hi, it's Bo! The bakery is so busy with holiday orders — I've made eight hundred nastar this week! I want to send holiday cards to all my customers, but I'm not sure what to write. Remember, my customers celebrate different holidays: Lebaran, Christmas, Chinese New Year and New Year. Can you choose the best card for me?",
      qs: [
        { q: 'Why is Bo so busy?', qId: 'Mengapa Bo sangat sibuk?', opts: [
          { t: "He's baking lots of holiday orders.", ok: true, why: '"The bakery is so busy with holiday orders."' },
          { t: "He's moving to a new bakery.", why: 'Tidak disebut.' },
          { t: "He's writing letters for the post office.", why: 'Ia hanya ingin mengirim kartu untuk pelanggan.' }] },
        { q: 'How many nastar has Bo made this week?', qId: 'Berapa nastar yang dibuat Bo minggu ini?', opts: [
          { t: '800', ok: true, why: '"I\'ve made eight hundred nastar this week!"' },
          { t: '80', why: 'Dengarkan lagi: eight HUNDRED.' },
          { t: '8,000', why: 'Dengarkan lagi: eight hundred, bukan eight thousand.' }] },
        { q: "Bo's customers celebrate different holidays. Which card is best?", qId: 'Pelanggan Bo merayakan hari raya yang berbeda-beda. Kartu mana yang terbaik?', skill: 'language', notes: true, opts: [
          { t: 'Dear friends,\nWishing you a happy holiday season and a wonderful New Year! Thank you for buying bread at Honey Bun Bakery this year.\nWarm wishes,\nBo', ok: true, why: 'Ucapan umum (happy holiday season) cocok untuk semua pelanggan, hangat dan berterima kasih.' },
          { t: 'Dear friends,\nMerry Christmas to you all!\nWarm wishes,\nBo', why: 'Tidak semua pelanggan merayakan Natal. Untuk banyak orang dengan perayaan berbeda, pakai ucapan umum: Happy holidays / Season\'s greetings.' },
          { t: 'Dear Valued Customers,\nPlease be informed that the bakery wishes you a happy holiday.\nYours faithfully,\nHoney Bun Bakery Management', why: 'Terlalu formal dan kaku (please be informed, Yours faithfully) — Bo ingin kartu yang akrab.' }] },
      ],
    },
    {
      type: 'write', purpose: 'greeting', form: 'card', toName: 'a friend or teacher',
      task: 'Write a holiday card to a friend or a teacher. Greet them for a holiday (Lebaran, Christmas, Chinese New Year, New Year…), share a wish, and say something about your holiday plans.',
      taskId: 'Tulis kartu ucapan hari raya untuk teman atau guru: ucapkan selamat hari raya, sampaikan harapan, dan ceritakan rencana liburanmu.',
      keywords: ['holiday', 'lebaran', 'eid', 'christmas', 'new year', 'family', 'wish', 'celebrate', 'mudik'],
      min: 25, max: 100,
      model: "Dear Bu Ratna,\nHappy New Year! I hope you and your family have a wonderful holiday.\nThank you for being such a patient teacher this year. My family and I are going to my grandma's village to celebrate. I'll bring you some kue bawang when I come back!\nSee you in January!\nBest wishes,\nIntan",
    },
  ],
});

DAYS.push({
  id: 'wi2', season: 'winter', n: 11, icon: '✈️', title: 'Moving Away',
  stamp: { e: '✈️', name: 'Paper Plane' },
  intro: "Sad news travels fast on a small island: Mimi's family is moving to Japan. Farewell letters say THANK YOU for the memories, wish GOOD LUCK, and promise to KEEP IN TOUCH.",
  introId: 'Keluarga Mimi pindah ke Jepang. Surat perpisahan berisi terima kasih atas kenangan, ucapan semoga sukses, dan janji tetap berkabar.',
  vocab: {
    'keep in touch': { d: 'To continue writing or talking to someone.', id: 'tetap berkabar', ex: "Let's keep in touch!" },
    'cherry blossom': { d: 'The pink flowers of a cherry tree, famous in Japan.', id: 'bunga sakura', ex: 'Visit me in the cherry blossom season.' },
    'memory book': { d: 'A book where friends write messages and memories.', id: 'buku kenangan', ex: 'Everyone wrote in her memory book.' },
    'farewell party': { d: 'A party for someone who is leaving.', id: 'pesta perpisahan', ex: "We're throwing her a farewell party." },
    'video-call': { d: 'To talk to someone on a screen with video.', id: 'panggilan video', ex: "Let's video-call every Sunday." },
  },
  tasks: [
    {
      type: 'deliver', to: 'kiki',
      clue: 'Penerima adalah sahabat Mimi selama sepuluh tahun yang suka bulu tangkis dan sibuk di OSIS → Kiki si kelinci di Carrot Cottage.',
      letter: {
        form: 'letter', from: 'Mimi', smudge: true,
        sumId: 'Mimi memberi tahu sahabatnya bahwa keluarganya pindah ke Osaka, berterima kasih atas persahabatan 10 tahun, dan mengajak video-call setiap Minggu.',
        parts: [
          { p: 'date', t: '10 December 2026' },
          { p: 'greeting', t: 'Dear %%,' },
          { p: 'opening', t: "I've got something hard to tell you, so I'm writing it down." },
          { p: 'body', t: "My mum got a new job in Osaka, Japan, so we're moving there at the end of this month. I'm excited about learning Japanese, but I'm so sad to leave Lumi Island — and you." },
          { p: 'body', t: "Thank you for being my best friend for ten years. I'll never forget our badminton matches, our late-night chats about OSIS events, and the way you cheered in the front row at my last recital." },
          { p: 'closing', t: "Please don't forget me! Let's [[video-call]] every Sunday, and maybe you can visit me in the [[cherry blossom]] season." },
          { p: 'close', t: 'Your best friend forever,' },
          { p: 'sign', t: 'Mimi' },
          { p: 'ps', t: "P.S. I'm leaving you my old violin case. Use it for your badminton rackets!" },
        ],
      },
      qs: [
        { q: 'Why is Mimi moving?', qId: 'Mengapa Mimi pindah?', opts: [
          { t: 'Her mum got a new job in Osaka.', ok: true, why: '"My mum got a new job in Osaka, Japan."' },
          { t: 'She won a music scholarship in Japan.', why: 'Tidak ada beasiswa yang disebut.' },
          { t: 'Her family wants to open a shop.', why: 'Tidak disebut.' }] },
        { q: 'How does Mimi feel about moving?', qId: 'Bagaimana perasaan Mimi tentang pindah?', opts: [
          { t: 'Excited and sad at the same time', ok: true, why: '"I\'m excited about learning Japanese, but I\'m so sad to leave…" — perasaan campur aduk.' },
          { t: 'Only excited', why: 'Ia juga sedih meninggalkan pulau dan sahabatnya.' },
          { t: 'Angry with her mum', why: 'Tidak ada ungkapan marah.' }] },
        { q: 'What does Mimi suggest at the end?', qId: 'Apa usul Mimi di akhir surat?', opts: [
          { t: 'Video-calling every Sunday', ok: true, why: '"Let\'s video-call every Sunday."' },
          { t: 'Writing letters every day', why: 'Tidak disebut.' },
          { t: 'Moving to Osaka together', why: 'Ia hanya mengajak berkunjung saat musim sakura.' }] },
      ],
    },
    {
      type: 'mend',
      intro: 'Pip wrote a farewell letter to Mimi. It has 3 problems. Find and fix them before he sends it.',
      introId: 'Pip menulis surat perpisahan untuk Mimi. Ada 3 kesalahan. Perbaiki sebelum dikirim.',
      letter: {
        form: 'letter', from: 'Pip',
        sumId: 'Pip akan merindukan musik biola Mimi, menggambar Mimi bermain biola di dermaga, dan meminta Mimi menulis surat dari Jepang.',
        parts: [
          { p: 'date', t: '15 December 2026' },
          { p: 'greeting', t: 'Dear Mimi,' },
          { p: 'opening', t: "Kiki told me the news. I can't believe you're leaving!" },
          { p: 'body', t: "I'll miss your violin music in the evenings. Every night last summer, when I {walk} home from the pier, I stopped to listen outside Melody House.", fix: { why: 'Ceritanya tentang masa lalu (last summer, stopped) → Simple Past.', opts: [
            { t: 'walked', ok: true, why: 'Simple Past, sejalan dengan "stopped".' },
            { t: 'walks', why: 'Subjek I tidak memakai -s, dan ini masa lalu.' },
            { t: 'will walk', why: 'Will untuk masa depan, padahal ini kenangan.' }] } },
          { p: 'body', t: "I {have drew} a picture of you playing the violin on the pier. It's in the envelope.", fix: { why: 'Present perfect = have + V3 (past participle).', opts: [
            { t: 'have drawn', ok: true, why: 'draw – drew – drawn → I have drawn.' },
            { t: 'have draw', why: 'Setelah have pakai V3: drawn.' },
            { t: 'has drawn', why: 'Subjek I memakai have, bukan has.' }] } },
          { p: 'closing', t: '{I look forward to receiving your prompt reply.}', fix: { why: 'Kalimat ini sangat formal, seperti surat bisnis.', opts: [
            { t: 'Please write to me from Japan!', ok: true, why: 'Penutup akrab yang mengajak tetap berkabar.' },
            { t: 'Please reply within 14 days.', why: 'Kaku dan seperti tenggat resmi.' },
            { t: "Don't write back.", why: 'Bertentangan dengan tujuan surat perpisahan (tetap berkabar).' }] } },
          { p: 'close', t: 'Take care,' },
          { p: 'sign', t: 'Pip' },
        ],
      },
    },
    {
      type: 'voice', from: 'kiki',
      msg: "Hi, it's Kiki. Shh, this is a secret! We're throwing a surprise farewell party for Mimi on Friday at six, at Honey Bun Bakery. Everyone is writing a message in a big memory book. Could you write something nice too? And please, please don't tell Mimi!",
      qs: [
        { q: 'Where is the party?', qId: 'Di mana pestanya?', opts: [
          { t: 'At Honey Bun Bakery', ok: true, why: '"…on Friday at six, at Honey Bun Bakery."' },
          { t: 'At Melody House', why: 'Itu rumah Mimi — pestanya rahasia!' },
          { t: 'At the pier', why: 'Tidak disebut.' }] },
        { q: 'Which message is best for Mimi\'s memory book?', qId: 'Pesan mana yang terbaik untuk buku kenangan Mimi?', skill: 'language', notes: true, opts: [
          { t: "Dear Mimi,\nI'll really miss your beautiful music. Good luck in Osaka and keep in touch!\nLove,\n{me}", ok: true, why: 'Ungkapan perpisahan lengkap: rindu + semoga sukses + tetap berkabar.' },
          { t: 'Dear Mimi,\nWelcome to Lumi Island! I hope you like your new home.\nLove,\n{me}', why: 'Ini ucapan selamat datang — kebalikan dari perpisahan.' },
          { t: 'Dear Ms. Mimi,\nWe regret to inform you that you will be missed.\nYours sincerely,\n{me}', why: 'Terlalu formal (We regret to inform you, Yours sincerely).' }] },
      ],
    },
    {
      type: 'write', purpose: 'farewell', form: 'letter', to: 'mimi', name: 'Mimi',
      task: "Write a farewell letter to Mimi before she moves to Osaka. Say what you'll miss, thank her for something, wish her luck, and ask her to keep in touch.",
      taskId: 'Tulis surat perpisahan untuk Mimi: apa yang akan kamu rindukan, ucapkan terima kasih, doakan sukses, dan minta tetap berkabar.',
      keywords: ['osaka', 'japan', 'move', 'moving', 'leave', 'leaving', 'violin', 'new school'],
      min: 35, max: 130,
      model: "Dear Mimi,\nKiki told me the news. I can't believe you're moving to Osaka!\nI'll really miss your violin music in the evenings. Thank you for always being so kind to me when I was new on the island. Good luck at your new school, and don't forget to practise your Japanese!\nPlease keep in touch and send me photos of the cherry blossoms.\nTake care,\nYoga",
    },
  ],
});

DAYS.push({
  id: 'wi3', season: 'winter', n: 12, icon: '🎆', title: 'The Last Post of the Year',
  stamp: { e: '🎆', name: 'Fireworks' },
  intro: "It's the last day of the year — the biggest mail rush of all! Show Grandpa Ollie everything you've learnt. After this shift, you'll be a real Lumi Island mail carrier.",
  introId: 'Hari terakhir tahun ini — antrean surat terbesar! Tunjukkan semua yang sudah kamu pelajari.',
  vocab: {
    'vegetable garden': { d: 'A garden where you grow vegetables.', id: 'kebun sayur', ex: "I've started a vegetable garden." },
    keyring: { d: 'A small ring for keeping keys together.', id: 'gantungan kunci', ex: 'Thanks for the koala keyring!' },
    seagull: { d: 'A white and grey bird that lives near the sea.', id: 'burung camar', ex: 'The dog chased the seagulls.' },
    resolution: { d: 'A promise to yourself to do something, often at New Year.', id: 'resolusi', ex: 'My New Year resolution is to read more.' },
    'fully recovered': { d: 'Completely healthy again.', id: 'sudah sembuh total', ex: "I'm fully recovered now." },
  },
  tasks: [
    {
      type: 'inspect', time: 150, rush: true, title: 'Year-end mega rush',
      rules: ['no-date', 'no-greeting', 'formal-greeting', 'formal-close', 'no-sign', 'order'],
      letters: [
        { form: 'note', from: 'Grandpa Ollie', parts: [
          { p: 'greeting', t: 'Dear Coco,' }, { p: 'body', t: 'Thank you for flying thousands of letters this year. Here are some extra seeds for you!' },
          { p: 'close', t: 'Your friend,' }, { p: 'sign', t: 'Grandpa Ollie' }] },
        { form: 'card', from: 'Kiki', parts: [
          { p: 'greeting', t: 'Dear Mimi,' }, { p: 'opening', t: 'Happy New Year from Lumi Island!' },
          { p: 'body', t: 'We all miss you. I put your photo in the OSIS calendar for January.' },
          { p: 'close', t: 'Love,' }, { p: 'sign', t: 'Kiki' }] },
        { form: 'letter', from: 'Mimi', parts: [
          { p: 'date', t: 'Osaka, 30 December 2026' }, { p: 'greeting', t: 'Dear Kiki,' }, { p: 'opening', t: 'How are you?' },
          { p: 'body', t: "Osaka is cold but beautiful. I've joined a youth orchestra and made two new friends. But nobody makes es teler like Nenek Lili!" },
          { p: 'closing', t: "Let's video-call on New Year's Day." }, { p: 'close', t: 'Hugs,' }, { p: 'sign', t: 'Mimi' }, { p: 'ps', t: "P.S. I'm sending you some Japanese snacks." }] },
        { form: 'postcard', from: 'Laras', addr: ['Grandpa Ollie', "Owl's Nest", 'Lumi Island'], parts: [
          { p: 'date', t: 'Yogyakarta, 28 December' }, { p: 'greeting', t: 'Dear Grandpa Ollie,' }, { p: 'opening', t: 'Happy New Year!' },
          { p: 'body', t: 'Thank you for showing our class the old post office. Everyone loved your story about the pigeon mail.' },
          { p: 'close', t: 'Best wishes,' }, { p: 'sign', t: 'Laras' }] },
        { form: 'email', from: 'Tomo', head: { from: 'tomo@lumi.post', to: 'hendra.guru@smalumi.sch.id', subject: 'Thank you for this year' }, parts: [
          { p: 'greeting', t: 'Dear Pak Hendra,' }, { p: 'opening', t: 'I hope you had a good holiday.' },
          { p: 'body', t: "Thank you for believing in me before the olympiad. I've decided to study engineering at university!" },
          { p: 'close', t: 'Best wishes,' }, { p: 'sign', t: 'Tomo' }] },
        { form: 'card', from: 'Bo', parts: [
          { p: 'greeting', t: 'Dear Lumi friends,' }, { p: 'opening', t: 'Thank you for a delicious year!' },
          { p: 'body', t: "There will be free honey buns for everyone on New Year's morning." },
          { p: 'close', t: 'Cheers,' }, { p: 'sign', t: 'Bo' }] },
        { form: 'letter', from: 'Rara', parts: [
          { p: 'date', t: '29 December 2026' }, { p: 'greeting', t: 'Dear Grandma,' }, { p: 'opening', t: 'Thanks for your lovely letter!' },
          { p: 'body', t: "I'm fully recovered now, so I'm coming to Malang on the second of January. Please cook rawon!" },
          { p: 'closing', t: 'See you very soon.' }, { p: 'close', t: 'Lots of love,' }, { p: 'sign', t: 'Rara' }] },
        { form: 'note', from: 'Nenek Lili', parts: [
          { p: 'greeting', t: 'Dear OSIS team,' }, { p: 'opening', t: 'My warung is open again!' },
          { p: 'body', t: 'Thank you for cleaning, painting and buying me a new rice cooker. Free kue lapis for you all, every Friday!' },
          { p: 'close', t: 'With love,' }, { p: 'sign', t: 'Nenek Lili' }] },
      ],
    },
    {
      type: 'anatomy',
      intro: "A long letter from Ella in Perth, with her full address! Label every part — even the address.",
      introId: 'Surat panjang dari Ella lengkap dengan alamatnya. Beri label setiap bagian, termasuk alamat.',
      letter: {
        form: 'letter', from: 'Ella',
        sumId: 'Surat Natal dan Tahun Baru dari Ella di Perth: makan siang Natal di pantai, berterima kasih atas komik dari Pip, dan belajar bahasa Indonesia.',
        parts: [
          { p: 'address', t: '12 Banksia Street\nPerth, Australia' },
          { p: 'date', t: '20 December 2026' },
          { p: 'greeting', t: 'Dear Pip,' },
          { p: 'opening', t: 'Merry Christmas and Happy New Year from sunny Perth!' },
          { p: 'body', t: "It's 38 degrees here, so we're having our Christmas lunch at the beach again. Dad is cooking prawns on the barbecue, and Biscuit is chasing the [[seagulls|seagull]]." },
          { p: 'body', t: 'Thank you for the comic you drew about our pen pal friendship. My whole class loved it! This year I learnt so many Indonesian words from you. Terima kasih!' },
          { p: 'closing', t: 'I hope next year brings you lots of new adventures. Write soon!' },
          { p: 'close', t: 'Love,' },
          { p: 'sign', t: 'Ella' },
          { p: 'ps', t: 'P.S. Biscuit chewed the corner of this letter. Sorry!' },
        ],
      },
      qs: [{
        q: 'Why is Ella having Christmas lunch at the beach?', qId: 'Mengapa Ella makan siang Natal di pantai?',
        opts: [
          { t: "Because it's summer and very hot in Australia in December.", ok: true, why: '"It\'s 38 degrees here" — Desember adalah musim panas di Australia.' },
          { t: 'Because her house is being repaired.', why: 'Tidak disebut.' },
          { t: 'Because Biscuit wants to chase seagulls.', why: 'Itu hanya kejadian lucu, bukan alasannya.' }],
      }],
    },
    {
      type: 'deliver', to: 'rara',
      clue: 'Penerima pernah mengirim kartu pos tentang hadiah bunga matahari dan baru sembuh dari demam berdarah — keduanya tentang Rara si rubah di Blossom Shop.',
      letter: {
        form: 'letter', from: 'Grandma', smudge: true,
        sumId: 'Surat akhir tahun dari nenek di Malang: senang cucunya sudah sembuh, masih memajang kartu pos bunga matahari, dan memulai kebun sayur.',
        parts: [
          { p: 'date', t: '27 December 2026' },
          { p: 'greeting', t: 'Dear %%,' },
          { p: 'opening', t: "How are you, my little flower? I hope you've [[fully recovered]] from your dengue fever." },
          { p: 'body', t: "What a year it's been! Your postcard about the sunflower prize is still on my fridge. I've shown it to all my neighbours at least ten times." },
          { p: 'body', t: "My news: I've started a small [[vegetable garden]] behind the house, and yesterday I picked my first chillies! Your grandpa says they're too spicy, but he eats them anyway." },
          { p: 'closing', t: "Come and visit us in Malang during the school holidays. I'll cook your favourite rawon." },
          { p: 'close', t: 'Lots of love,' },
          { p: 'sign', t: 'Grandma' },
        ],
      },
      qs: [
        { q: 'Who wrote this letter?', qId: 'Siapa penulis surat ini?', opts: [
          { t: "The receiver's grandmother", ok: true, why: 'Ditandatangani "Grandma" dan menyebut "your grandpa".' },
          { t: "The receiver's teacher", why: 'Tanda tangannya Grandma.' },
          { t: 'A customer at the flower shop', why: 'Ia keluarga — memanggil "my little flower".' }] },
        { q: "What is the WRITER's own news?", qId: 'Apa kabar si PENULIS sendiri?', opts: [
          { t: 'She has started a vegetable garden.', ok: true, why: '"My news: I\'ve started a small vegetable garden."' },
          { t: 'She has won a sunflower prize.', why: 'Itu kabar si penerima (cucunya), bukan penulis.' },
          { t: 'She has recovered from dengue fever.', why: 'Yang sakit adalah si penerima.' }] },
        { q: '"What a year it\'s been!" expresses…', qId: '"What a year it\'s been!" mengungkapkan…', skill: 'language', opts: [
          { t: 'a strong feeling about a busy, eventful year', ok: true, why: 'Kalimat seru (exclamation) "What a…!" mengungkapkan perasaan kuat.' },
          { t: 'a question about the date', why: 'Tanda seru (!), bukan tanda tanya — ini ungkapan perasaan.' },
          { t: 'anger about a bad year', why: 'Isi suratnya gembira, bukan marah.' }] },
      ],
    },
    {
      type: 'write', purpose: ['thank', 'greeting'], form: 'letter', name: 'Ella', toName: 'your pen pal Ella',
      task: 'Write a year-end letter to your pen pal Ella: thank her for her Christmas letter, share TWO pieces of news from your year, and wish her a happy New Year.',
      taskId: 'Tulis surat akhir tahun untuk Ella: berterima kasih atas suratnya, bagikan DUA kabar dari tahunmu, dan ucapkan selamat Tahun Baru.',
      keywords: ['year', 'news', 'school', 'holiday', 'new year', 'joined', 'won', 'learnt', 'learned'],
      min: 40, max: 150,
      model: "Dear Ella,\nThanks so much for your Christmas letter! I laughed when I read about Biscuit and the seagulls.\nI've had a busy year. I joined the school badminton team and we won the district cup in October! I also started learning to cook, and now I can make nasi goreng for my whole family.\nHappy New Year! I hope next year brings you lots of sunshine and good news.\nWrite back soon!\nLove,\nPutri",
    },
  ],
});
