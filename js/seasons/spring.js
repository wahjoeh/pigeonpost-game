'use strict';
/* SPRING — postcards, pen-pal emails & news letters. Schema: see tools/check-seasons.js */

DAYS.push({
  id: 'sp1', season: 'spring', n: 1, icon: '📬', title: 'First Delivery',
  stamp: { e: '🌸', name: 'Cherry Blossom' },
  intro: "Welcome to Lumi Island, {name}! I'm Grandpa Ollie, the Postmaster. Today you'll learn what a personal letter looks like, check a few postcards at the desk, and deliver a letter with a smudged name. Coco the pigeon will help you!",
  introId: 'Selamat datang di Pulau Lumi! Hari ini kamu belajar bagian-bagian surat pribadi, memeriksa kartu pos, dan mengantar surat yang namanya luntur.',
  vocab: {
    view: { d: 'What you can see from a place.', id: 'pemandangan', ex: 'The view from the hill is amazing.' },
    snorkelling: { d: 'Swimming with a mask and a tube to look at fish.', id: 'snorkeling', ex: "We're going snorkelling tomorrow!" },
    souvenir: { d: 'A small thing you buy to remember a place.', id: 'oleh-oleh / suvenir', ex: 'I bought you a souvenir from Bali.' },
    pier: { d: 'A long platform built out over the sea.', id: 'dermaga', ex: 'Pip draws boats on the pier.' },
    'sign up': { d: 'To join a class or activity.', id: 'mendaftar', ex: "I've signed up for a painting class." },
    comic: { d: 'A story told in pictures.', id: 'komik', ex: 'Pip is drawing a new comic.' },
  },
  tasks: [
    {
      type: 'anatomy',
      intro: 'A postcard from Bali has just arrived for Kiki. Before you deliver it, label every part.',
      introId: 'Kartu pos dari Bali untuk Kiki. Beri label setiap bagiannya sebelum diantar.',
      letter: {
        form: 'postcard', from: 'Dinda', addr: ['Kiki', 'Carrot Cottage', 'Lumi Island'],
        sumId: 'Kartu pos dari Dinda yang sedang berlibur di Bali untuk Kiki: berbagi kabar liburan.',
        parts: [
          { p: 'date', t: 'Bali, 3 April' },
          { p: 'greeting', t: 'Hi Kiki,' },
          { p: 'opening', t: 'How are you? Greetings from sunny Bali!' },
          { p: 'body', t: "We arrived on Monday and the [[view]] from our hotel is amazing. Yesterday we watched a Kecak dance at sunset and I took a hundred photos. Tomorrow we're going [[snorkelling]] in Amed!" },
          { p: 'closing', t: 'Wish you were here! See you next week.' },
          { p: 'close', t: 'Love,' },
          { p: 'sign', t: 'Dinda' },
          { p: 'ps', t: 'P.S. I bought you a cute [[souvenir]]. Guess what it is!' },
        ],
      },
      qs: [{
        q: 'What is the main purpose of this postcard?', qId: 'Apa tujuan utama kartu pos ini?',
        opts: [
          { t: 'To share holiday news with a friend.', ok: true, why: 'Dinda bercerita tentang liburannya (hotel, tari Kecak, snorkeling) — berbagi kabar.' },
          { t: 'To invite Kiki to Bali.', why: '"Wish you were here" hanya ungkapan rindu, bukan undangan.' },
          { t: 'To say sorry for not writing.', why: 'Tidak ada permintaan maaf di kartu pos ini.' },
        ],
      }],
    },
    {
      type: 'inspect', time: 100,
      rules: ['no-greeting', 'formal-close', 'no-sign'],
      letters: [
        { form: 'postcard', from: 'Bo', addr: ['Ibu Sari Wijaya', 'Jl. Kenari 8', 'Bogor'], parts: [
          { p: 'date', t: 'Lumi Island, 4 April' }, { p: 'greeting', t: 'Dear Mum,' }, { p: 'opening', t: "Hope you're well!" },
          { p: 'body', t: 'The island is beautiful and the new oven at the bakery works perfectly. I baked two hundred buns today!' },
          { p: 'close', t: 'Love,' }, { p: 'sign', t: 'Bo' }] },
        { form: 'note', from: 'Tomo', parts: [
          { p: 'greeting', t: 'Hi Raka,' }, { p: 'opening', t: "How's it going?" },
          { p: 'body', t: 'I finally fixed the robot for our science project. Come to the lab after school and watch it walk!' },
          { p: 'close', t: 'Cheers,' }, { p: 'sign', t: 'Tomo' }] },
        { form: 'card', from: 'Kiki', parts: [
          { p: 'greeting', t: 'Dear Aunt Rina,' }, { p: 'opening', t: 'Thank you for the lovely birthday card!' },
          { p: 'body', t: 'I put it on my desk next to my badminton trophy. Mum says hi too.' },
          { p: 'closing', t: 'See you in the holidays!' }, { p: 'close', t: 'Lots of love,' }, { p: 'sign', t: 'Kiki' }] },
        { form: 'letter', from: 'Rara', parts: [
          { p: 'date', t: '5 April 2026' }, { p: 'greeting', t: 'Dear Nenek Lili,' }, { p: 'opening', t: 'How are you?' },
          { p: 'body', t: "The jasmine plants for your warung have arrived. I'll bring them over on Saturday morning." },
          { p: 'closing', t: 'See you soon!' }, { p: 'close', t: 'Best wishes,' }, { p: 'sign', t: 'Rara' }] },
        { form: 'email', from: 'Mimi', head: { from: 'mimi@lumi.post', to: 'pip@lumi.post', subject: 'Concert tickets' }, parts: [
          { p: 'greeting', t: 'Hey Pip,' }, { p: 'opening', t: "Hope you're not too busy!" },
          { p: 'body', t: "I've got two free tickets for the orchestra concert on Friday. Do you want to come with your dad?" },
          { p: 'close', t: 'Take care,' }, { p: 'sign', t: 'Mimi' }, { p: 'ps', t: 'P.S. Bring your sketchbook!' }] },
      ],
    },
    {
      type: 'deliver', to: 'pip',
      clue: 'Penerima menggambar perahu nelayan di dermaga (pier) setiap sore dan membuat komik → Pip si penguin di Harbour Hut, dekat dermaga.',
      letter: {
        form: 'letter', from: 'Aunt Sari', smudge: true,
        sumId: 'Surat dari Tante Sari: berterima kasih atas gambar mercusuar, berbagi kabar ikut kelas melukis, dan memberi tahu akan berkunjung bulan depan.',
        parts: [
          { p: 'date', t: '2 April 2026' },
          { p: 'greeting', t: 'Dear %%,' },
          { p: 'opening', t: "Thank you for your lovely letter and the drawing of the lighthouse. I've put it on my fridge!" },
          { p: 'body', t: "Your dad told me you sit on the [[pier]] every evening and draw the fishing boats. I'm so proud of you. Guess what? I've just [[signed up|sign up]] for a painting class here in Surabaya, so now we're both artists!" },
          { p: 'body', t: "Next month I'm visiting Lumi Island for Grandma's birthday. Could you show me your new [[comic]] then?" },
          { p: 'closing', t: 'Write back soon and tell me all about it.' },
          { p: 'close', t: 'Lots of love,' },
          { p: 'sign', t: 'Aunt Sari' },
        ],
      },
      qs: [
        { q: 'Why does Aunt Sari say "Thank you" at the beginning?', qId: 'Mengapa Tante Sari berterima kasih di awal surat?', opts: [
          { t: 'She received a letter and a drawing of a lighthouse.', ok: true, why: '"Thank you for your lovely letter and the drawing of the lighthouse."' },
          { t: 'She received a birthday present.', why: 'Tidak ada hadiah. Ulang tahun yang disebut adalah ulang tahun Nenek bulan depan.' },
          { t: 'The receiver visited her in Surabaya.', why: 'Tidak ada kunjungan ke Surabaya; justru Tante Sari yang akan berkunjung.' }] },
        { q: "What is Aunt Sari's own news?", qId: 'Apa kabar terbaru Tante Sari sendiri?', opts: [
          { t: 'She has joined a painting class.', ok: true, why: '"I\'ve just signed up for a painting class" — present perfect untuk kabar baru.' },
          { t: 'She has moved to Lumi Island.', why: 'Ia hanya akan berkunjung (visiting) bulan depan, bukan pindah.' },
          { t: 'She has bought a fishing boat.', why: 'Perahu nelayan hanya disebut sebagai objek gambar si penerima.' }] },
        { q: 'How does Aunt Sari feel about the receiver?', qId: 'Bagaimana perasaan Tante Sari terhadap si penerima?', opts: [
          { t: 'Proud', ok: true, why: '"I\'m so proud of you." — ungkapan perasaan khas surat pribadi.' },
          { t: 'Worried', why: 'Tidak ada tanda khawatir di surat.' },
          { t: 'Disappointed', why: 'Nada suratnya hangat dan bangga, bukan kecewa.' }] },
      ],
    },
    {
      type: 'write', purpose: 'news', form: 'postcard', toName: 'your best friend back home',
      task: 'Write a short postcard to your best friend back home. Tell them about your new job as a mail carrier on Lumi Island.',
      taskId: 'Tulis kartu pos singkat untuk sahabatmu di kampung halaman. Ceritakan pekerjaan barumu sebagai pengantar surat di Pulau Lumi.',
      keywords: ['island', 'mail', 'letter', 'post', 'job', 'pigeon', 'carrier', 'village', 'deliver'],
      min: 25, max: 80,
      model: "Hi Nadia,\nHow are you? Guess what? I've just started my new job as a mail carrier on Lumi Island! I deliver letters with a pigeon called Coco, and the villagers are so friendly.\nWrite back soon!\nLove,\nRaka",
    },
  ],
});

DAYS.push({
  id: 'sp2', season: 'spring', n: 2, icon: '🦘', title: 'A Pen Pal from Abroad',
  stamp: { e: '🦘', name: 'Kangaroo Post' },
  intro: "Pip has a new pen pal in Australia! He's very shy, so he needs your help to understand her email and fix his reply. Check your voice mail first — I think he called.",
  introId: 'Pip punya sahabat pena baru di Australia. Bantu ia memahami email dan memperbaiki balasannya.',
  vocab: {
    'pen pal': { d: 'A friend you write letters or emails to, often in another country.', id: 'sahabat pena', ex: 'My pen pal lives in Perth.' },
    surfing: { d: 'Riding on waves with a board.', id: 'berselancar', ex: 'Ella loves surfing.' },
    attach: { d: 'To add a file or photo to an email.', id: 'melampirkan', ex: "I've attached a photo of my dog." },
    fisherman: { d: 'A person who catches fish as a job.', id: 'nelayan', ex: 'My dad is a fisherman.' },
    coast: { d: 'The land next to the sea.', id: 'pesisir / pantai', ex: 'Perth is on the west coast.' },
  },
  tasks: [
    {
      type: 'voice', from: 'pip',
      msg: "Hi, it's Pip! Um... I got an email from my new pen pal, Ella. She lives in Perth, Australia. I wrote a reply, but I'm not sure it's right. Can you come to Harbour Hut after lunch and check it? I'll make you some hot chocolate. Thanks a lot! Bye!",
      qs: [
        { q: 'What does Pip want you to do?', qId: 'Apa yang Pip minta kamu lakukan?', opts: [
          { t: 'Check the reply he wrote to his pen pal.', ok: true, why: '"I wrote a reply, but I\'m not sure it\'s right. Can you… check it?"' },
          { t: 'Write an email to Ella for him.', why: 'Pip sudah menulis sendiri; ia hanya minta dicek.' },
          { t: 'Send a parcel to Australia.', why: 'Tidak ada paket yang disebut.' }] },
        { q: 'When should you visit Pip?', qId: 'Kapan kamu harus datang ke rumah Pip?', opts: [
          { t: 'After lunch', ok: true, why: '"Can you come to Harbour Hut after lunch?"' },
          { t: 'This evening', why: 'Pip menyebut after lunch (setelah makan siang).' },
          { t: 'Tomorrow morning', why: 'Pip menyebut after lunch hari ini.' }] },
        { q: 'Which note is the best reply to Pip?', qId: 'Catatan mana balasan terbaik untuk Pip?', skill: 'language', notes: true, opts: [
          { t: "Hi Pip,\nNo problem! I'll come over after lunch to check your email. Can't wait for that hot chocolate!\nSee you,\n{me}", ok: true, why: 'Ramah, informal, menjawab permintaan dengan waktu yang benar.' },
          { t: 'Dear Sir,\nI hereby confirm that I shall examine your document this afternoon.\nYours faithfully,\n{me}', why: 'Terlalu formal untuk teman (Dear Sir, hereby, Yours faithfully).' },
          { t: "Hi Pip,\nSure! I'll come tomorrow morning to check it. Save me some hot chocolate!\nSee you,\n{me}", why: 'Waktunya salah — Pip minta datang setelah makan siang, bukan besok pagi.' }] },
      ],
    },
    {
      type: 'anatomy',
      intro: "This is Ella's first email to Pip. Label its parts. (Emails don't need a date — it appears automatically!)",
      introId: 'Email pertama Ella untuk Pip. Beri label bagiannya. Email tidak perlu tanggal — tanggal muncul otomatis.',
      letter: {
        form: 'email', from: 'Ella', head: { from: 'ella.w@kooka-mail.au', to: 'pip@lumi.post', subject: 'Hello from Perth!' },
        sumId: 'Email perkenalan dari Ella (16 tahun, Perth, Australia) untuk sahabat pena barunya, Pip.',
        parts: [
          { p: 'greeting', t: 'Hi Pip,' },
          { p: 'opening', t: "My name is Ella and I'm your new [[pen pal]]! I got your name from the Pen Friends Club at school." },
          { p: 'body', t: "I'm 16 and I live in Perth, on the west [[coast]] of Australia. I love [[surfing]], baking banana bread and drawing cartoons. My teacher says you like drawing too. Is that true?" },
          { p: 'body', t: "What's life like on Lumi Island? Do you go to school by boat? I'd love to learn some Indonesian words, too!" },
          { p: 'closing', t: 'Hope to hear from you soon.' },
          { p: 'close', t: 'Cheers,' },
          { p: 'sign', t: 'Ella' },
          { p: 'ps', t: "P.S. I've [[attached|attach]] a photo of my dog, Biscuit. He says hi!" },
        ],
      },
      qs: [{
        q: 'Which sentence from the email uses a contraction to sound friendly?', qId: 'Kalimat mana yang memakai kontraksi agar terdengar akrab?',
        opts: [
          { t: "I'd love to learn some Indonesian words, too!", ok: true, why: '"I\'d" = I would. Kontraksi membuat surat terdengar santai.' },
          { t: 'I got your name from the Pen Friends Club at school.', why: 'Tidak ada kontraksi di kalimat ini.' },
          { t: 'Do you go to school by boat?', why: 'Ini pertanyaan, tetapi tidak memakai kontraksi.' }],
      }],
    },
    {
      type: 'mend',
      intro: "Here's Pip's draft reply to Ella. It has 3 problems. Tap the lines that are wrong, then choose the fix.",
      introId: 'Ini draf balasan Pip. Ada 3 kesalahan. Ketuk baris yang salah lalu pilih perbaikannya.',
      letter: {
        form: 'email', from: 'Pip', head: { from: 'pip@lumi.post', to: 'ella.w@kooka-mail.au', subject: 'Re: Hello from Perth!' },
        sumId: 'Balasan Pip untuk Ella: memperkenalkan diri, ayahnya nelayan, punya kucing, dan mengajarkan kata bahasa Indonesia.',
        parts: [
          { p: 'greeting', t: '{Dear Sir or Madam,}', fix: { why: '"Dear Sir or Madam" dipakai untuk surat resmi kepada orang yang tidak dikenal. Pip tahu nama Ella dan ia teman.', opts: [
            { t: 'Hi Ella,', ok: true, why: 'Sapaan akrab + nama + koma.' },
            { t: 'Dear Ms. Ella Watson,', why: 'Masih terlalu formal (gelar + nama lengkap).' },
            { t: 'Hi Ella', why: 'Hampir benar, tapi salutation diikuti koma: "Hi Ella,".' }] } },
          { p: 'opening', t: 'Thanks for your email! I was so happy to read it.' },
          { p: 'body', t: "I'm 15 and I live in a little hut next to the pier. My dad is a [[fisherman]], so I {goes} fishing with him every Sunday.", fix: { why: 'Subjek "I" + Simple Present memakai verb dasar, tanpa -es.', opts: [
            { t: 'go', ok: true, why: 'I go fishing every Sunday — kebiasaan, Simple Present.' },
            { t: 'going', why: '"I going" tidak lengkap — perlu am: I am going. Untuk kebiasaan pakai: I go.' },
            { t: 'gone', why: '"gone" adalah V3, perlu have: I have gone.' }] } },
          { p: 'body', t: "Yes, I love drawing! I {do not have} a dog, but I have a cat called Sardine. And no, we don't go to school by boat. We walk!", fix: { why: 'Grammar-nya benar, tapi terlalu kaku untuk surat pribadi. Kontraksi membuat nada lebih akrab.', opts: [
            { t: "don't have", ok: true, why: 'Kontraksi (don\'t) membuat surat terdengar santai dan akrab.' },
            { t: "doesn't have", why: 'Salah grammar: subjek I memakai do/don\'t, bukan does.' },
            { t: 'not have', why: 'Salah grammar: perlu kata bantu do — I don\'t have.' }] } },
          { p: 'body', t: "Here are some Indonesian words for you: 'halo' means hello and 'terima kasih' means thank you." },
          { p: 'closing', t: 'Write back soon!' },
          { p: 'close', t: '{Yours faithfully,}', fix: { why: '"Yours faithfully" adalah penutup surat resmi (biasanya setelah Dear Sir/Madam).', opts: [
            { t: 'Cheers,', ok: true, why: 'Penutup santai yang sama dengan yang dipakai Ella.' },
            { t: 'Yours sincerely,', why: 'Masih penutup formal.' },
            { t: 'Respectfully yours,', why: 'Sangat formal — untuk pejabat atau instansi.' }] } },
          { p: 'sign', t: 'Pip' },
        ],
      },
    },
    {
      type: 'write', purpose: 'intro', form: 'email', name: 'Josh', toName: 'Josh (Ella\'s friend in Perth)',
      task: "Ella's best friend Josh wants a pen pal too! Write a short email to Josh: greet him, introduce yourself (name, age, where you live, hobbies) and ask him a question.",
      taskId: 'Josh, sahabat Ella, juga ingin punya sahabat pena. Tulis email singkat: sapa, perkenalkan dirimu (nama, umur, tempat tinggal, hobi), dan ajukan satu pertanyaan.',
      keywords: ['name', 'live', 'school', 'hobby', 'like', 'love', 'years old', 'indonesia', 'island'],
      min: 35, max: 130,
      model: "Hi Josh,\nHow are you? Ella told me you're looking for a pen pal, so here I am! My name is Sinta and I'm 16. I live on Lumi Island in Indonesia, and I work part-time as a mail carrier. I love badminton and reading comics.\nWhat do you like doing at the weekend? Write back soon!\nBest wishes,\nSinta",
    },
  ],
});

DAYS.push({
  id: 'sp3', season: 'spring', n: 3, icon: '🎏', title: 'Blossom Festival Rush',
  stamp: { e: '🎏', name: 'Festival Kite' },
  intro: "The Blossom Festival is this weekend and everyone is sending postcards! It's rush hour at the desk — check fast but carefully. Then a smudged postcard needs a home.",
  introId: 'Festival Bunga akhir pekan ini; semua orang mengirim kartu pos. Periksa dengan cepat tapi teliti!',
  vocab: {
    'jasmine tea': { d: 'Tea with the smell of jasmine flowers.', id: 'teh melati', ex: 'Grandpa Ollie drinks jasmine tea every morning.' },
    'tour guide': { d: 'A person who shows visitors around a place.', id: 'pemandu wisata', ex: 'I was the tour guide for our visitors.' },
    breathtaking: { d: 'Extremely beautiful or amazing.', id: 'sangat menakjubkan', ex: 'The sunrise was breathtaking.' },
    kite: { d: 'A toy that flies in the wind on a long string.', id: 'layang-layang', ex: 'We flew kites on the beach.' },
    'flower show': { d: 'A competition where people show their best flowers.', id: 'pameran / lomba bunga', ex: 'Her sunflowers won at the flower show.' },
  },
  tasks: [
    {
      type: 'inspect', time: 140, rush: true, title: 'Festival rush',
      rules: ['no-date', 'no-greeting', 'formal-greeting', 'formal-close', 'no-sign', 'order'],
      letters: [
        { form: 'postcard', from: 'Sekar', addr: ['Kakek Harjo', 'Jl. Melati 3', 'Solo'], parts: [
          { p: 'date', t: 'Lumi Island, 18 April' }, { p: 'greeting', t: 'Hi Grandpa,' }, { p: 'opening', t: 'Greetings from the Blossom Festival!' },
          { p: 'body', t: 'There are paper kites everywhere and the cherry trees are pink. I ate three klepon in five minutes!' },
          { p: 'close', t: 'Love,' }, { p: 'sign', t: 'Sekar' }] },
        { form: 'letter', from: 'Anisa', parts: [
          { p: 'date', t: '17 April 2026' }, { p: 'greeting', t: 'Dear Mum and Dad,' }, { p: 'opening', t: 'How are you both?' },
          { p: 'body', t: "The festival starts tomorrow and Kiki asked me to help at the OSIS food stall. We're selling es cendol and fried bananas." },
          { p: 'closing', t: "I'll send you photos!" }, { p: 'close', t: 'Lots of love,' }, { p: 'sign', t: 'Anisa' }, { p: 'ps', t: 'P.S. Please feed my fish!' }] },
        { form: 'card', from: 'Kiki', parts: [
          { p: 'greeting', t: 'Dear Mimi,' }, { p: 'opening', t: 'Good luck tomorrow!' },
          { p: 'body', t: "I know you'll play beautifully at the festival concert. I'll be in the front row with a big sign." },
          { p: 'close', t: 'Hugs,' }, { p: 'sign', t: 'Kiki' }] },
        { form: 'note', from: 'Pip', parts: [
          { p: 'greeting', t: 'Hi Bo,' },
          { p: 'body', t: "Can you save me six honey buns for the festival picnic? I'll pick them up at nine." },
          { p: 'closing', t: 'Thanks a lot!' }, { p: 'close', t: 'Cheers,' }, { p: 'sign', t: 'Pip' }] },
        { form: 'letter', from: 'Dimas', parts: [
          { p: 'date', t: '16 April 2026' }, { p: 'greeting', t: 'Dear Laras,' }, { p: 'opening', t: 'Thanks for your last letter!' },
          { p: 'body', t: 'The Blossom Festival is this weekend. Would you like to come? You can stay at my house and we can fly kites on the beach.' },
          { p: 'closing', t: 'Let me know soon!' }, { p: 'close', t: 'Best wishes,' }, { p: 'sign', t: 'Dimas' }, { p: 'ps', t: 'P.S. Bring your camera!' }] },
        { form: 'email', from: 'Tomo', head: { from: 'tomo@lumi.post', to: 'kak.nami@kotamail.id', subject: 'Festival photos' }, parts: [
          { p: 'greeting', t: 'Hi Kak Nami,' }, { p: 'opening', t: "How's university?" },
          { p: 'body', t: "I've sent you the photos from the lantern parade. My lantern was shaped like a frog, of course!" },
          { p: 'close', t: 'Take care,' }, { p: 'sign', t: 'Tomo' }] },
        { form: 'postcard', from: 'Pip', addr: ['Ella Watson', '12 Banksia Street', 'Perth, Australia'], parts: [
          { p: 'date', t: 'Lumi Island, 19 April' }, { p: 'greeting', t: 'Dear Ella,' }, { p: 'opening', t: 'Greetings from Lumi Island!' },
          { p: 'body', t: 'Today is the Blossom Festival. Everybody is wearing flower crowns, even the fishermen!' },
          { p: 'closing', t: 'Write back soon!' }, { p: 'close', t: 'Cheers,' }, { p: 'sign', t: 'Pip' }] },
      ],
    },
    {
      type: 'deliver', to: 'ollie',
      clue: 'Penerima suka teh melati dan teka-teki silang, dulu mengajar bahasa Inggris, dan bekerja di kantor pos ("everyone at the post office"). Batik berbentuk burung hantu "made me think of you" → Grandpa Ollie si burung hantu.',
      letter: {
        form: 'postcard', from: 'Laras', smudge: true, addr: ['%%', "Owl's Nest", 'Lumi Island'],
        sumId: 'Kartu pos dari Laras (mantan murid) yang sedang study tour di Yogyakarta: bercerita tentang Borobudur dan batik, serta berterima kasih atas pelajaran bahasa Inggris.',
        parts: [
          { p: 'date', t: 'Yogyakarta, 18 April' },
          { p: 'greeting', t: 'Dear %%,' },
          { p: 'opening', t: "Greetings from Yogyakarta! I hope you're still enjoying your [[jasmine tea]] and crossword puzzles every morning." },
          { p: 'body', t: "I'm here on a school trip with my class. Yesterday we climbed Borobudur at sunrise — it was [[breathtaking]]! Today we tried making batik, and mine looked like a squashed owl. It made me think of you!" },
          { p: 'body', t: "I still remember your English lessons. Thanks to you, I'm the class [[tour guide]] for our foreign visitors!" },
          { p: 'closing', t: 'Say hi to everyone at the post office.' },
          { p: 'close', t: 'Best wishes,' },
          { p: 'sign', t: 'Laras' },
        ],
      },
      qs: [
        { q: 'Where is Laras, and why?', qId: 'Di mana Laras, dan mengapa?', opts: [
          { t: 'In Yogyakarta, on a school trip.', ok: true, why: '"I\'m here on a school trip with my class."' },
          { t: 'In Yogyakarta, on holiday with her family.', why: 'Ia pergi bersama kelasnya (school trip), bukan keluarga.' },
          { t: 'On Lumi Island, at the Blossom Festival.', why: 'Kartu pos dikirim dari Yogyakarta.' }] },
        { q: 'What happened yesterday?', qId: 'Apa yang terjadi kemarin?', opts: [
          { t: 'She climbed Borobudur at sunrise.', ok: true, why: '"Yesterday we climbed Borobudur at sunrise" — Simple Past.' },
          { t: 'She made batik.', why: 'Membuat batik terjadi hari ini (today), bukan kemarin.' },
          { t: 'She guided some foreign visitors.', why: 'Itu peran Laras secara umum, bukan kejadian kemarin.' }] },
        { q: 'Why does Laras thank the receiver?', qId: 'Mengapa Laras berterima kasih?', opts: [
          { t: 'His English lessons helped her become the class tour guide.', ok: true, why: '"Thanks to you, I\'m the class tour guide."' },
          { t: 'He sent her a batik shirt.', why: 'Tidak ada kiriman baju batik.' },
          { t: 'He taught her how to make batik.', why: 'Ia belajar membatik di Yogyakarta, bukan dari si penerima.' }] },
      ],
    },
    {
      type: 'voice', from: 'rara',
      msg: "Hey, it's Rara from Blossom Shop! Big news — my sunflowers won first prize at the Blossom Festival flower show! I'm so happy I could dance! I've written a postcard to my grandma in Malang, but I wrote three versions. Can you help me pick the right one? Thanks a million!",
      qs: [
        { q: "What is Rara's news?", qId: 'Apa kabar gembira Rara?', opts: [
          { t: 'Her sunflowers won first prize.', ok: true, why: '"My sunflowers won first prize at the Blossom Festival flower show!"' },
          { t: 'She opened a new shop in Malang.', why: 'Malang adalah tempat tinggal neneknya.' },
          { t: 'Her grandma is coming to the festival.', why: 'Rara hanya ingin mengirim kartu pos ke neneknya.' }] },
        { q: 'Which postcard should Rara send to her grandma?', qId: 'Kartu pos mana yang tepat untuk nenek Rara?', skill: 'language', notes: true, opts: [
          { t: 'Dear Grandma,\nGuess what? My sunflowers won first prize at the Blossom Festival! I wish you could see them.\nLots of love,\nRara', ok: true, why: 'Informasi tepat, nada hangat, struktur lengkap.' },
          { t: 'To whom it may concern,\nI wish to inform you that my sunflowers have been awarded first prize.\nYours faithfully,\nRara', why: 'Terlalu formal untuk nenek sendiri.' },
          { t: 'Dear Grandma,\nGuess what? My roses won second prize at the Blossom Festival! I wish you could see them.\nLots of love,\nRara', why: 'Informasinya salah — yang menang bunga matahari (sunflowers), juara pertama.' }] },
      ],
    },
    {
      type: 'write', purpose: 'news', form: 'postcard', toName: 'your family',
      task: "Tiny space! Write a festival postcard to your family: greet them, say where you are and one fun thing you did. Max 45 words — postcards are small!",
      taskId: 'Ruang sempit! Tulis kartu pos dari festival untuk keluargamu: sapa, sebut di mana kamu, dan satu hal seru yang kamu lakukan. Maksimal 45 kata.',
      keywords: ['festival', 'blossom', 'flower', 'kite', 'lantern', 'music', 'parade', 'food'],
      min: 20, max: 45,
      model: "Hi Mum,\nGreetings from the Blossom Festival! The flowers are beautiful and I've just eaten three klepon. I'm having so much fun!\nSee you soon!\nLove,\nDimas",
    },
  ],
});
