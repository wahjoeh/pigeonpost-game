'use strict';
/* SUMMER — invitations (accepting / declining) & thank-you letters and emails */

DAYS.push({
  id: 'su1', season: 'summer', n: 4, icon: '🎂', title: "You're Invited!",
  stamp: { e: '🎂', name: 'Birthday Cake' },
  intro: "Summer is party season! Kiki is turning seventeen and the invitations are flying. Read them carefully — invitations always tell you WHAT, WHEN, WHERE and how to reply.",
  introId: 'Musim pesta! Kiki berulang tahun ke-17. Undangan selalu memuat APA, KAPAN, DI MANA, dan cara membalas (RSVP).',
  vocab: {
    'sweet seventeen': { d: 'A party for a 17th birthday.', id: 'pesta ulang tahun ke-17', ex: "I'm having a sweet seventeen party." },
    theme: { d: 'The main idea or colour of a party.', id: 'tema', ex: "Purple is the party theme." },
    invitation: { d: 'A message asking someone to come to an event.', id: 'undangan', ex: 'Thank you for the invitation!' },
    'wedding cake': { d: 'A big cake for a wedding party.', id: 'kue pengantin', ex: "I'm baking a wedding cake on Saturday." },
    decorations: { d: 'Things that make a place look nice for a party.', id: 'dekorasi / hiasan', ex: 'Can I help with the decorations?' },
  },
  tasks: [
    {
      type: 'deliver', to: 'tomo',
      clue: 'Kiki meminta penerima membawa speaker menyala buatannya sendiri untuk lomba sains (science fair) → Tomo si katak penemu di Lily Pad Lab.',
      letter: {
        form: 'card', from: 'Kiki', smudge: true,
        sumId: 'Kartu undangan pesta ulang tahun ke-17 Kiki: Sabtu 11 Juli, jam 4–8 sore di Carrot Cottage, tema ungu, balas sebelum Rabu.',
        parts: [
          { p: 'greeting', t: 'Hi %%,' },
          { p: 'opening', t: "Guess what? I'm turning 17 next week!" },
          { p: 'body', t: "I'm having a small [[sweet seventeen]] party at Carrot Cottage on Saturday, 11 July, from 4 to 8 p.m. There will be bakso, a karaoke corner and a huge carrot cake from Honey Bun Bakery." },
          { p: 'body', t: "Would you like to come? It would be amazing if you could bring the light-up speaker you built for the science fair — the karaoke corner needs it! Please wear something purple. It's the party [[theme]]!" },
          { p: 'closing', t: 'Can you let me know by Wednesday? Hope you can make it!' },
          { p: 'close', t: 'Love,' },
          { p: 'sign', t: 'Kiki' },
        ],
      },
      qs: [
        { q: 'What is the purpose of this card?', qId: 'Apa tujuan kartu ini?', opts: [
          { t: 'To invite a friend to a birthday party.', ok: true, why: '"Would you like to come?" — ungkapan mengundang.' },
          { t: 'To thank a friend for a birthday present.', why: 'Belum ada hadiah; pestanya baru minggu depan.' },
          { t: 'To apologise for missing a party.', why: 'Tidak ada permintaan maaf di kartu ini.' }] },
        { q: 'What should the guests wear?', qId: 'Tamu harus memakai apa?', opts: [
          { t: 'Something purple', ok: true, why: '"Please wear something purple. It\'s the party theme!"' },
          { t: 'A carrot costume', why: 'Wortel hanya ada di nama rumah dan kue Kiki.' },
          { t: 'Something white', why: 'Temanya ungu (purple).' }] },
        { q: 'What does "Can you let me know by Wednesday?" mean?', qId: 'Apa arti "Can you let me know by Wednesday?"', opts: [
          { t: 'Kiki wants a reply before Wednesday.', ok: true, why: 'Let me know by… = beri tahu aku paling lambat… (RSVP).' },
          { t: 'The party is on Wednesday.', why: 'Pestanya hari Sabtu; Rabu adalah batas waktu membalas.' },
          { t: 'Kiki will phone everyone on Wednesday.', why: 'Kiki meminta tamu yang memberi kabar, bukan menelepon.' }] },
      ],
    },
    {
      type: 'anatomy',
      intro: "Mimi has already replied to Kiki's invitation. Label the parts of her letter.",
      introId: 'Mimi sudah membalas undangan Kiki. Beri label bagian-bagian suratnya.',
      letter: {
        form: 'letter', from: 'Mimi',
        sumId: 'Mimi menerima undangan Kiki, akan memainkan lagu dengan biola, dan menawarkan bantuan dekorasi.',
        parts: [
          { p: 'date', t: '6 July 2026' },
          { p: 'greeting', t: 'Dear Kiki,' },
          { p: 'opening', t: 'Thank you so much for the [[invitation]] to your sweet seventeen party!' },
          { p: 'body', t: "Of course I'll come! I'd love to play 'Happy Birthday' on my violin. I've been practising a special version just for you." },
          { p: 'body', t: "I've already found a purple dress, so I'm ready for the theme. Do you need any help with the [[decorations]]?" },
          { p: 'closing', t: "Can't wait to celebrate with you!" },
          { p: 'close', t: 'Hugs,' },
          { p: 'sign', t: 'Mimi' },
          { p: 'ps', t: "P.S. Don't tell anyone about my special song. It's a surprise!" },
        ],
      },
      qs: [{
        q: 'Which expression shows that Mimi ACCEPTS the invitation?', qId: 'Ungkapan mana yang menunjukkan Mimi MENERIMA undangan?',
        opts: [
          { t: "Of course I'll come!", ok: true, why: 'Ungkapan menerima undangan: Of course I\'ll come / I\'d love to / Count me in.' },
          { t: 'Do you need any help with the decorations?', why: 'Ini menawarkan bantuan, bukan menerima undangan.' },
          { t: "Don't tell anyone about my special song.", why: 'Ini permintaan menjaga rahasia (P.S.).' }],
      }],
    },
    {
      type: 'voice', from: 'bo',
      msg: "Hi there, it's Bo from the bakery. Kiki invited me to her party on Saturday, but I have a huge wedding cake order that day, so I can't go. Could you help me choose a nice reply? I don't want her to feel sad. Oh, and please tell her the carrot cake is my gift!",
      qs: [
        { q: "Why can't Bo go to the party?", qId: 'Mengapa Bo tidak bisa datang?', opts: [
          { t: 'He has to make a big wedding cake.', ok: true, why: '"I have a huge wedding cake order that day."' },
          { t: "He's ill.", why: 'Bo tidak menyebut sakit.' },
          { t: "He doesn't like parties.", why: 'Bo justru tidak ingin Kiki sedih — ia ingin datang tapi sibuk.' }] },
        { q: 'Which reply should Bo send?', qId: 'Balasan mana yang sebaiknya Bo kirim?', skill: 'language', notes: true, opts: [
          { t: "Hi Kiki,\nThanks so much for inviting me! I'm afraid I can't come because I'm making a wedding cake that day. The carrot cake is my gift to you. Happy birthday and have a great party!\nCheers,\nBo", ok: true, why: 'Menolak dengan sopan: terima kasih + alasan + ucapan selamat.' },
          { t: "Kiki,\nNo. I'm busy on Saturday.\nBo", why: 'Terlalu singkat dan kurang sopan: tanpa terima kasih, tanpa ucapan selamat. Menolak undangan harus tetap ramah.' },
          { t: "Hi Kiki,\nThanks for inviting me! I'd love to come. See you on Saturday!\nCheers,\nBo", why: 'Ini menerima undangan, padahal Bo tidak bisa datang.' }] },
      ],
    },
    {
      type: 'write', purpose: 'accept', form: 'card', to: 'kiki', name: 'Kiki',
      task: "You got Kiki's invitation too! Write a reply to ACCEPT it: thank her, say you will come, mention a detail (the theme, the date or the food) and offer to help.",
      taskId: 'Kamu juga diundang Kiki! Tulis balasan untuk MENERIMA undangan: berterima kasih, bilang kamu akan datang, sebut satu detail (tema, tanggal, makanan), dan tawarkan bantuan.',
      keywords: ['party', 'birthday', 'saturday', 'seventeen', '17', 'cake', 'purple', 'karaoke', 'bakso'],
      min: 30, max: 110,
      model: "Hi Kiki,\nThanks a lot for inviting me to your sweet seventeen party! Of course I'll be there on Saturday. I've got a purple shirt, so I'm ready for the theme. Do you need any help with the karaoke corner?\nCan't wait to see you!\nLove,\nAyu",
    },
  ],
});

DAYS.push({
  id: 'su2', season: 'summer', n: 5, icon: '💐', title: 'Thank You, Grandma',
  stamp: { e: '💐', name: 'Thank-You Bouquet' },
  intro: "After the party, the thank-you letters start arriving. A good thank-you letter says WHAT you're thankful for and WHY it matters to you. Tomo needs help first — his email sounds like a bank letter!",
  introId: 'Surat terima kasih yang baik menyebut APA yang disyukuri dan MENGAPA itu berarti. Email Tomo terdengar seperti surat bank!',
  vocab: {
    microscope: { d: 'A tool that makes very small things look bigger.', id: 'mikroskop', ex: 'I looked at pond water under my microscope.' },
    bouquet: { d: 'A bunch of flowers arranged nicely.', id: 'buket bunga', ex: 'She made a bouquet in one hour.' },
    retirement: { d: 'The time when someone stops working because of age.', id: 'masa pensiun', ex: "It was my mum's retirement party." },
    'last-minute': { d: 'Done just before it is too late.', id: 'mendadak / di saat terakhir', ex: 'It was a last-minute order.' },
    soaked: { d: 'Very wet.', id: 'basah kuyup', ex: 'You arrived soaked from the rain.' },
  },
  tasks: [
    {
      type: 'mend',
      intro: "Tomo's thank-you email to his grandma sounds like an official letter. Find 4 problems and fix them.",
      introId: 'Email terima kasih Tomo untuk neneknya terdengar seperti surat resmi. Temukan dan perbaiki 4 kesalahan.',
      letter: {
        form: 'email', from: 'Tomo', head: { from: 'tomo@lumi.post', to: 'oma.frog@kotamail.id', subject: 'Thank you for the microscope!' },
        sumId: 'Tomo berterima kasih kepada neneknya atas hadiah mikroskop dan bercerita tentang percobaannya.',
        parts: [
          { p: 'greeting', t: '{To whom it may concern,}', fix: { why: '"To whom it may concern" dipakai untuk surat resmi kepada pihak yang tidak dikenal — bukan untuk nenek sendiri.', opts: [
            { t: 'Dear Grandma,', ok: true, why: 'Sapaan hangat untuk keluarga.' },
            { t: 'Dear Madam,', why: 'Masih formal; nenek dipanggil dengan sapaan keluarga.' },
            { t: 'Hey you,', why: 'Terlalu kasar dan tidak menyebut siapa — tidak sopan untuk nenek.' }] } },
          { p: 'opening', t: 'How are you? I hope your knee is feeling better.' },
          { p: 'body', t: 'Thank you so much for the [[microscope]] you sent for my birthday! Yesterday I {look} at a drop of pond water and saw tiny creatures swimming around. It was amazing!', fix: { why: '"Yesterday" menunjukkan masa lampau → Simple Past.', opts: [
            { t: 'looked', ok: true, why: 'Yesterday I looked — Simple Past, sama seperti "saw".' },
            { t: 'looking', why: '"I looking" tidak lengkap dan bukan bentuk lampau.' },
            { t: 'will look', why: 'Will untuk masa depan, padahal "yesterday".' }] } },
          { p: 'body', t: '{I would like to express my sincere gratitude for your generosity.}', fix: { why: 'Kalimat ini terlalu formal dan kaku untuk nenek.', opts: [
            { t: "You're the best grandma in the world!", ok: true, why: 'Ungkapan terima kasih yang hangat, akrab, dan pakai kontraksi.' },
            { t: 'Your generosity is hereby acknowledged.', why: 'Lebih formal lagi (hereby acknowledged) — seperti surat kantor.' },
            { t: 'Please send more presents next year.', why: 'Tidak sopan meminta hadiah lagi.' }] } },
          { p: 'closing', t: "I'll show you my pond-water photos when you visit in August." },
          { p: 'close', t: '{Yours sincerely,}', fix: { why: '"Yours sincerely" adalah penutup surat resmi.', opts: [
            { t: 'Lots of love,', ok: true, why: 'Penutup hangat untuk keluarga.' },
            { t: 'Regards,', why: 'Terlalu dingin/formal untuk nenek.' },
            { t: 'Yours faithfully,', why: 'Penutup surat resmi kepada orang yang tidak dikenal.' }] } },
          { p: 'sign', t: 'Tomo' },
        ],
      },
    },
    {
      type: 'deliver', to: 'rara',
      clue: 'Penerima membuat buket bunga mendadak dan mengantarnya dengan skuter di tengah hujan → Rara si rubah, pemilik Blossom Shop.',
      letter: {
        form: 'letter', from: 'Nadia', smudge: true,
        sumId: 'Nadia berterima kasih karena si penerima membuat buket mendadak untuk pesta pensiun ibunya dan mengantarnya dengan skuter saat hujan.',
        parts: [
          { p: 'date', t: '20 July 2026' },
          { p: 'greeting', t: 'Dear %%,' },
          { p: 'opening', t: 'I hope you and your old scooter are both well!' },
          { p: 'body', t: "I'm writing to say thank you for last Friday. I forgot to order flowers for my mum's [[retirement]] party, and you made a beautiful [[bouquet]] in just one hour. You even rode your scooter through the storm to bring it, and you arrived [[soaked]]!" },
          { p: 'body', t: "Mum cried when she saw the orchids. She says it was the best present she got. Thank you for saving my [[last-minute]] mistake!" },
          { p: 'closing', t: "I'll come to your shop on Sunday with some of Mum's famous sambal for you." },
          { p: 'close', t: 'Warm wishes,' },
          { p: 'sign', t: 'Nadia' },
        ],
      },
      qs: [
        { q: 'Why is Nadia thanking the receiver?', qId: 'Mengapa Nadia berterima kasih?', opts: [
          { t: 'She made and delivered a bouquet for Nadia\'s mum.', ok: true, why: '"you made a beautiful bouquet in just one hour… rode your scooter… to bring it".' },
          { t: 'She gave Nadia a birthday present.', why: 'Acaranya pesta pensiun ibunya, bukan ulang tahun Nadia.' },
          { t: 'She taught Nadia how to make sambal.', why: 'Sambal itu justru akan diberikan Nadia sebagai tanda terima kasih.' }] },
        { q: 'In "You even rode your scooter through the storm", "rode" is the past form of…', qId: '"rode" adalah bentuk lampau (V2) dari…', skill: 'language', opts: [
          { t: 'ride', ok: true, why: 'ride – rode – ridden (irregular verb).' },
          { t: 'road', why: '"road" adalah kata benda (jalan), bukan kata kerja.' },
          { t: 'rid', why: '"rid" berarti menyingkirkan; bentuk lampaunya tetap rid.' }] },
        { q: 'What will Nadia do on Sunday?', qId: 'Apa yang akan Nadia lakukan hari Minggu?', opts: [
          { t: "Bring Mum's sambal to the shop.", ok: true, why: '"I\'ll come to your shop on Sunday with some of Mum\'s famous sambal."' },
          { t: 'Order more orchids.', why: 'Tidak disebut ada pesanan baru.' },
          { t: 'Have a retirement party.', why: 'Pestanya sudah terjadi Jumat lalu.' }] },
      ],
    },
    {
      type: 'inspect', time: 110,
      rules: ['no-date', 'no-greeting', 'formal-greeting', 'formal-close', 'no-sign'],
      letters: [
        { form: 'card', from: 'Kiki', parts: [
          { p: 'greeting', t: 'Dear Bo,' }, { p: 'opening', t: 'Thank you for the amazing carrot cake!' },
          { p: 'body', t: 'Everyone at my party asked for a second slice. You made my birthday extra sweet.' },
          { p: 'close', t: 'Love,' }, { p: 'sign', t: 'Kiki' }] },
        { form: 'letter', from: 'Rizky', parts: [
          { p: 'date', t: '21 July 2026' }, { p: 'greeting', t: 'Dear Uncle Joko,' }, { p: 'opening', t: 'How are you?' },
          { p: 'body', t: "Thanks a lot for the football boots! I wore them in our match on Saturday and scored two goals." },
          { p: 'closing', t: 'Come and watch our next game!' }, { p: 'close', t: 'Best wishes,' }, { p: 'sign', t: 'Rizky' }] },
        { form: 'email', from: 'Mimi', head: { from: 'mimi@lumi.post', to: 'tomo@lumi.post', subject: 'You saved my concert!' }, parts: [
          { p: 'greeting', t: 'Hi Tomo,' }, { p: 'opening', t: 'Thanks so much for fixing my violin stand!' },
          { p: 'body', t: "I don't know what I'd do without you. The concert went perfectly!" },
          { p: 'closing', t: 'See you at orchestra practice!' }, { p: 'close', t: 'Cheers,' }, { p: 'sign', t: 'Mimi' }] },
        { form: 'letter', from: 'Pip', parts: [
          { p: 'date', t: '22 July 2026' }, { p: 'greeting', t: 'Dear Nenek Lili,' }, { p: 'opening', t: 'I hope your cat is feeling better.' },
          { p: 'body', t: 'Thank you for the hot soup when my dad was sick. He says it was better than medicine!' },
          { p: 'close', t: 'Thank you again,' }, { p: 'sign', t: 'Pip' }, { p: 'ps', t: 'P.S. I drew a picture of your warung for you.' }] },
        { form: 'note', from: 'Ollie', parts: [
          { p: 'greeting', t: 'Dear Rara,' },
          { p: 'body', t: "The jasmine you planted outside the post office smells wonderful. Thank you — it's my favourite flower!" },
          { p: 'close', t: 'Warm wishes,' }, { p: 'sign', t: 'Grandpa Ollie' }] },
      ],
    },
    {
      type: 'write', purpose: 'thank', form: 'email', name: ['Grandma', 'Granny', 'Nenek', 'Oma', 'Grandmother'], toName: 'your grandma',
      task: 'Your grandma sent you a birthday present. Write a thank-you email: say WHAT the present is, WHY you like it and HOW you will use it.',
      taskId: 'Nenekmu mengirim hadiah ulang tahun. Tulis email terima kasih: sebutkan APA hadiahnya, MENGAPA kamu suka, dan BAGAIMANA kamu akan memakainya.',
      keywords: ['present', 'gift', 'birthday'],
      min: 35, max: 130,
      model: "Dear Grandma,\nHow are you? I hope you're enjoying the rainy season in Bandung.\nThank you so much for the batik shirt you sent me for my birthday! The colours are beautiful and it fits perfectly. I'm going to wear it to my cousin's wedding next week.\nI miss you! Can't wait to visit you in the holidays.\nLots of love,\nRizky",
    },
  ],
});

DAYS.push({
  id: 'su3', season: 'summer', n: 6, icon: '🏖️', title: 'Beach Party Season',
  stamp: { e: '🏖️', name: 'Beach Day' },
  intro: "It's the hottest week of summer and the whole island is planning beach parties. You'll learn to say NO politely — and then write an invitation of your own!",
  introId: 'Minggu terpanas musim panas. Kamu belajar menolak undangan dengan sopan, lalu menulis undangan sendiri!',
  vocab: {
    'clean-up': { d: 'An event where people pick up rubbish together.', id: 'kerja bakti bersih-bersih', ex: 'Join our beach clean-up on Sunday!' },
    reusable: { d: 'Can be used again and again.', id: 'dapat dipakai ulang', ex: 'Bring a reusable bottle.' },
    'drop by': { d: 'To visit someone for a short time.', id: 'mampir', ex: 'Drop by my shop when you are free.' },
    bouquets: { d: 'Bunches of flowers.', id: 'buket-buket bunga', ex: 'I had forty bouquets to deliver.' },
    'save the day': { d: 'To solve a problem at the last moment.', id: 'menyelamatkan keadaan', ex: 'You saved my day!' },
  },
  tasks: [
    {
      type: 'voice', from: 'mimi',
      msg: "Hi, it's Mimi! This Sunday morning at seven, the Lumi Youth Club is doing a beach clean-up at Seashell Beach. After that, we're having a picnic with nasi uduk and fresh coconuts. Do you want to join us? Please bring a hat and a reusable bottle. Let me know by Friday! Bye!",
      qs: [
        { q: 'When does the clean-up start?', qId: 'Kapan kerja bakti dimulai?', opts: [
          { t: 'At 7 a.m. on Sunday', ok: true, why: '"This Sunday morning at seven."' },
          { t: 'At 7 p.m. on Friday', why: 'Friday adalah batas waktu membalas.' },
          { t: 'At 11 a.m. on Saturday', why: 'Acaranya Minggu pagi.' }] },
        { q: 'What should you bring?', qId: 'Apa yang harus kamu bawa?', opts: [
          { t: 'A hat and a reusable bottle', ok: true, why: '"Please bring a hat and a reusable bottle."' },
          { t: 'Nasi uduk and coconuts', why: 'Itu disediakan untuk piknik.' },
          { t: 'Rubbish bags and gloves', why: 'Mimi tidak menyebut kantong sampah atau sarung tangan.' }] },
        { q: "You can't go because it's your cousin's wedding. Which reply is best?", qId: 'Kamu tidak bisa datang karena pernikahan sepupumu. Balasan mana yang terbaik?', skill: 'language', notes: true, opts: [
          { t: "Hi Mimi,\nThanks for the invite! I'm afraid I can't come on Sunday because it's my cousin's wedding. I hope the clean-up goes well. Save me a coconut!\nTake care,\n{me}", ok: true, why: 'Berterima kasih + menolak dengan sopan + alasan + harapan baik.' },
          { t: "Hi Mimi,\nThanks for the invite! I'm afraid I can't come. Sorry!\nTake care,\n{me}", part: true, why: 'Sopan, tapi tanpa alasan. Saat menolak undangan, sebutkan alasan singkat.' },
          { t: "Hi Mimi,\nCount me in! I'll bring a hat and a bottle. See you at seven!\nTake care,\n{me}", why: 'Ini menerima undangan, padahal kamu tidak bisa datang.' }] },
      ],
    },
    {
      type: 'inspect', time: 140, rush: true, title: 'Party season rush',
      rules: ['no-date', 'no-greeting', 'formal-greeting', 'formal-close', 'no-sign', 'order'],
      letters: [
        { form: 'card', from: 'Bo', parts: [
          { p: 'greeting', t: 'Dear friends,' }, { p: 'opening', t: 'Summer is here!' },
          { p: 'body', t: "Would you like to come to Honey Bun Bakery's open house on Saturday? There will be free ice-cream buns for everyone." },
          { p: 'close', t: 'Cheers,' }, { p: 'sign', t: 'Bo' }] },
        { form: 'letter', from: 'Fajar', parts: [
          { p: 'date', t: '1 August 2026' }, { p: 'greeting', t: 'Hi Dodi,' }, { p: 'opening', t: 'How was your holiday in Lombok?' },
          { p: 'body', t: "We're having a barbecue at Seashell Beach next Saturday. Do you want to come? Bring your guitar!" },
          { p: 'closing', t: 'Let me know soon.' }, { p: 'close', t: 'See you,' }, { p: 'sign', t: 'Fajar' }, { p: 'ps', t: 'P.S. My mum is making sate!' }] },
        { form: 'email', from: 'Kiki', head: { from: 'kiki@lumi.post', to: 'osis@smalumi.sch.id', subject: 'Thank you, team!' }, parts: [
          { p: 'greeting', t: 'Hi everyone,' }, { p: 'opening', t: "I'm still smiling about Saturday!" },
          { p: 'body', t: 'Thank you so much for the surprise video at my party. I watched it ten times!' },
          { p: 'close', t: 'Love,' }, { p: 'sign', t: 'Kiki' }] },
        { form: 'note', from: 'Rara', parts: [
          { p: 'greeting', t: 'Hey Tomo,' }, { p: 'body', t: "I'm afraid I can't come to the lab party tonight. I have forty bouquets to finish!" },
          { p: 'closing', t: 'Have fun!' }, { p: 'close', t: 'Cheers,' }, { p: 'sign', t: 'Rara' }] },
        { form: 'letter', from: 'Laras', parts: [
          { p: 'date', t: '3 August 2026' }, { p: 'greeting', t: 'Dear Grandpa Ollie,' }, { p: 'opening', t: 'Thank you for your kind reply!' },
          { p: 'body', t: "My class wants to visit Lumi Island next month. Could you show us the old post office? We'd love to hear its story." },
          { p: 'closing', t: 'I hope to see you soon.' }, { p: 'close', t: 'Best wishes,' }, { p: 'sign', t: 'Laras' }] },
        { form: 'postcard', from: 'Dinda', addr: ['Kiki', 'Carrot Cottage', 'Lumi Island'], parts: [
          { p: 'date', t: 'Lombok, 2 August' }, { p: 'greeting', t: 'Hi Kiki,' }, { p: 'opening', t: 'Thanks for the party photos!' },
          { p: 'body', t: "Sorry I missed it — I'm still on holiday. Let's have our own little party when I'm back!" },
          { p: 'close', t: 'Love,' }, { p: 'sign', t: 'Dinda' }, { p: 'ps', t: 'P.S. I have your present!' }] },
        { form: 'card', from: 'Pip', parts: [
          { p: 'greeting', t: 'Dear Mimi,' }, { p: 'opening', t: 'Thank you for inviting me to the clean-up!' },
          { p: 'body', t: "I'd love to come. I'll bring my dad's big net for the plastic in the water." },
          { p: 'closing', t: 'See you on Sunday!' }, { p: 'close', t: 'Your friend,' }, { p: 'sign', t: 'Pip' }] },
      ],
    },
    {
      type: 'anatomy',
      intro: 'Rara sent Pip a thank-you email after he fixed her scooter. Label the parts.',
      introId: 'Rara mengirim email terima kasih kepada Pip yang memperbaiki skuternya. Beri label bagiannya.',
      letter: {
        form: 'email', from: 'Rara', head: { from: 'rara@blossomshop.id', to: 'pip@lumi.post', subject: 'Thank you, scooter hero!' },
        sumId: 'Rara berterima kasih kepada Pip yang memperbaiki skuternya sehingga 40 buket pernikahan bisa diantar; ia memberi bunga gratis.',
        parts: [
          { p: 'greeting', t: 'Hey Pip,' },
          { p: 'opening', t: "Hope you're not too tired after yesterday!" },
          { p: 'body', t: "Thanks a million for fixing my scooter. I was really worried because I had forty [[bouquets]] to deliver for the wedding at the town hall. You [[saved my day|save the day]] — and my business!" },
          { p: 'body', t: "As a small thank-you, I'd like to give you free flowers for your mum's birthday next week. Just choose any bouquet you like." },
          { p: 'closing', t: "Let me know when you're free to [[drop by]]." },
          { p: 'close', t: 'Cheers,' },
          { p: 'sign', t: 'Rara' },
          { p: 'ps', t: 'P.S. Your drawing of my shop is on the wall now!' },
        ],
      },
      qs: [{
        q: 'Why was Rara "really worried"?', qId: 'Mengapa Rara sangat khawatir?',
        opts: [
          { t: 'She had forty wedding bouquets to deliver and her scooter was broken.', ok: true, why: 'Skuternya rusak padahal ada 40 buket pernikahan yang harus diantar.' },
          { t: "She forgot Pip's mum's birthday.", why: 'Ulang tahun ibu Pip baru minggu depan.' },
          { t: 'Pip was too tired to help.', why: '"Hope you\'re not too tired" hanya basa-basi pembuka.' }],
      }],
    },
    {
      type: 'write', purpose: 'invite', form: 'email', to: 'pip', name: 'Pip',
      task: 'Invite Pip to a beach clean-up and BBQ on Saturday. Say WHEN and WHERE, what you will do, what to bring, and ask him to reply.',
      taskId: 'Undang Pip ke kerja bakti pantai dan BBQ hari Sabtu. Sebutkan KAPAN, DI MANA, kegiatannya, apa yang dibawa, dan minta ia membalas.',
      keywords: ['beach', 'clean', 'bbq', 'barbecue', 'saturday', 'bring', 'picnic'],
      min: 35, max: 130,
      model: "Hi Pip,\nHow's it going? I hope you're not too busy with your comics!\nWould you like to join our beach clean-up on Saturday? We're meeting at Seashell Beach at 7 a.m., and after that we're having a BBQ with grilled fish and corn. Please bring a hat and some gloves.\nLet me know by Thursday. Hope you can come!\nCheers,\nFajar",
    },
  ],
});
