'use strict';
/* AUTUMN — apologies, sharing news, congratulations & sympathy */

DAYS.push({
  id: 'au1', season: 'autumn', n: 7, icon: '🎻', title: 'Sorry I Missed It',
  stamp: { e: '🎻', name: 'Violin' },
  intro: "The leaves are turning orange, and today's mail bag is full of apologies. A good apology says SORRY, explains WHAT happened, and offers to MAKE IT UP. Let's see who is saying sorry to whom!",
  introId: 'Permintaan maaf yang baik: bilang MAAF, jelaskan APA yang terjadi, dan tawarkan untuk MENEBUSNYA.',
  vocab: {
    recital: { d: 'A concert where one musician or a small group performs.', id: 'resital / pertunjukan musik', ex: 'I missed your violin recital.' },
    'make it up to': { d: 'To do something nice because you did something wrong.', id: 'menebus kesalahan', ex: 'Can I make it up to you?' },
    'standing ovation': { d: 'When the audience stands up and claps for a long time.', id: 'tepuk tangan meriah sambil berdiri', ex: 'Everyone gave her a standing ovation.' },
    clumsy: { d: 'Often dropping or breaking things by accident.', id: 'ceroboh', ex: "I'm so clumsy!" },
    replant: { d: 'To plant something again in a new place.', id: 'menanam kembali', ex: "I'll replant your orchid." },
  },
  tasks: [
    {
      type: 'deliver', to: 'mimi',
      clue: 'Penerima baru saja tampil di "recital" dengan solo setelah berlatih keras → Mimi si kucing, pemain biola di Melody House.',
      letter: {
        form: 'letter', from: 'Kiki', smudge: true,
        sumId: 'Kiki minta maaf karena tidak datang ke resital: adiknya demam dan ia harus menjaga neneknya. Ia menawarkan mentraktir es teler hari Sabtu.',
        parts: [
          { p: 'date', t: '3 October 2026' },
          { p: 'greeting', t: 'Dear %%,' },
          { p: 'opening', t: "I'm so sorry I missed your [[recital]] last night. I feel terrible." },
          { p: 'body', t: 'I really wanted to come and hear your solo, but my little brother had a high fever and Mum had to take him to the clinic. I had to stay home and look after our grandma. I know how hard you practised for it.' },
          { p: 'body', t: "Kak Bima told me everyone gave you a [[standing ovation]]. Can I [[make it up to]] you? I'd like to treat you to es teler at Bamboo Warung this Saturday, and you can tell me everything!" },
          { p: 'closing', t: "Please forgive me. I promise I'll be in the front row next time." },
          { p: 'close', t: 'Love,' },
          { p: 'sign', t: 'Kiki' },
        ],
      },
      qs: [
        { q: 'What is the main purpose of the letter?', qId: 'Apa tujuan utama surat ini?', opts: [
          { t: 'To apologise for missing the recital.', ok: true, why: '"I\'m so sorry I missed your recital" + "Please forgive me."' },
          { t: 'To congratulate a friend on a new violin.', why: 'Tidak ada biola baru; Kiki memang menyebut standing ovation, tapi tujuan utamanya minta maaf.' },
          { t: 'To invite a friend to a recital.', why: 'Resitalnya sudah lewat (last night).' }] },
        { q: "Why couldn't Kiki go?", qId: 'Mengapa Kiki tidak bisa datang?', opts: [
          { t: 'She had to look after her grandma while Mum took her brother to the clinic.', ok: true, why: 'Adiknya demam, ibunya ke klinik, Kiki menjaga nenek.' },
          { t: 'She had a high fever.', why: 'Yang demam adalah adiknya (my little brother).' },
          { t: 'She forgot about it.', why: 'Kiki sebenarnya ingin datang ("I really wanted to come").' }] },
        { q: 'How does Kiki want to "make it up" to her friend?', qId: 'Bagaimana Kiki ingin menebus kesalahannya?', opts: [
          { t: 'By treating her to es teler on Saturday.', ok: true, why: '"I\'d like to treat you to es teler at Bamboo Warung this Saturday."' },
          { t: 'By playing the violin for her.', why: 'Kiki tidak bermain biola.' },
          { t: 'By sitting in the front row this Saturday.', why: 'Front row adalah janji untuk resital berikutnya, bukan Sabtu ini.' }] },
      ],
    },
    {
      type: 'mend',
      intro: "Tomo broke one of Rara's flower pots and wrote her a note. It has 3 problems — find and fix them!",
      introId: 'Tomo memecahkan pot bunga Rara dan menulis catatan. Ada 3 kesalahan — temukan dan perbaiki!',
      letter: {
        form: 'note', from: 'Tomo',
        sumId: 'Tomo minta maaf karena menabrak pot bunga Rara dengan sepeda, sudah membeli pot baru, dan akan menanam ulang anggreknya.',
        parts: [
          { p: 'greeting', t: 'Hi Rara,' },
          { p: 'opening', t: '{I am writing to formally inform you that} I broke one of your flower pots this morning.', fix: { why: 'Ungkapan ini sangat formal (seperti surat kantor) dan tidak meminta maaf.', opts: [
            { t: "I'm really sorry, but", ok: true, why: 'Langsung meminta maaf dengan nada akrab.' },
            { t: 'Please be advised that', why: 'Bahasa formal bisnis/kantor.' },
            { t: 'Guess what?', why: '"Guess what?" untuk kabar seru/menyenangkan — tidak cocok untuk mengaku salah.' }] } },
          { p: 'body', t: 'I was riding my bike too fast and I {didn\'t saw} the blue pot by the door.', fix: { why: 'Setelah did/didn\'t, verb kembali ke bentuk dasar (V1).', opts: [
            { t: "didn't see", ok: true, why: 'didn\'t + V1: didn\'t see.' },
            { t: "didn't seen", why: '"seen" adalah V3; setelah didn\'t pakai V1.' },
            { t: 'not saw', why: 'Kalimat negatif Simple Past perlu did: didn\'t see.' }] } },
          { p: 'body', t: "I've already bought a new pot from the market, and I'll [[replant]] your orchid this afternoon." },
          { p: 'closing', t: '{Have a wonderful birthday party!}', fix: { why: 'Kalimat penutup harus sesuai tujuan surat. Ini surat minta maaf, bukan ucapan ulang tahun.', opts: [
            { t: "Again, I'm so sorry. It won't happen again!", ok: true, why: 'Mengulang permintaan maaf + janji — penutup yang pas.' },
            { t: 'Thank you for the lovely flowers!', why: 'Tidak sesuai: Tomo tidak menerima bunga.' },
            { t: 'Congratulations on your new shop!', why: 'Tidak sesuai tujuan surat.' }] } },
          { p: 'close', t: 'Your [[clumsy]] neighbour,' },
          { p: 'sign', t: 'Tomo' },
        ],
      },
    },
    {
      type: 'voice', from: 'ollie',
      msg: "Hello, it's Grandpa Ollie. I'm afraid I owe you an apology. Yesterday I gave you the wrong address for the parcel to Melody House. I wrote number seven instead of number two. I'm terribly sorry — it was my mistake, not yours! Please come and have tea at my place this afternoon. My treat.",
      qs: [
        { q: 'Why is Grandpa Ollie apologising?', qId: 'Mengapa Grandpa Ollie meminta maaf?', opts: [
          { t: 'He wrote the wrong house number.', ok: true, why: '"I wrote number seven instead of number two."' },
          { t: 'He forgot your birthday.', why: 'Tidak ada ulang tahun yang disebut.' },
          { t: 'He lost the parcel.', why: 'Paketnya tidak hilang; alamatnya yang salah.' }] },
        { q: 'What does he invite you to do?', qId: 'Ia mengundangmu untuk apa?', opts: [
          { t: 'Have tea at his place this afternoon.', ok: true, why: '"Please come and have tea at my place this afternoon."' },
          { t: 'Deliver the parcel again tomorrow.', why: 'Tidak disebut.' },
          { t: 'Go to Melody House together.', why: 'Melody House hanya alamat paketnya.' }] },
        { q: 'Which reply accepts his apology kindly?', qId: 'Balasan mana yang menerima permintaan maafnya dengan ramah?', skill: 'language', notes: true, opts: [
          { t: "Dear Grandpa Ollie,\nDon't worry about it — everyone makes mistakes! The parcel arrived safely in the end. I'd love to come for tea this afternoon.\nSee you later,\n{me}", ok: true, why: 'Menerima maaf dengan ramah (Don\'t worry about it) dan menerima undangan.' },
          { t: 'Grandpa Ollie,\nYou should be more careful. I walked all over the island because of you.\n{me}', why: 'Tidak ramah, tanpa salam penutup — tidak menerima permintaan maaf.' },
          { t: 'Dear Sir,\nYour apology is accepted. I shall attend the tea at 4 p.m.\nYours faithfully,\n{me}', why: 'Terlalu formal untuk kakek yang akrab.' }] },
      ],
    },
    {
      type: 'write', purpose: 'apology', form: 'note', name: 'Rina', toName: 'your friend Rina',
      task: "You borrowed your friend Rina's novel and spilled coffee on it. Write her a note: say sorry, explain what happened and offer to make it up to her.",
      taskId: 'Kamu meminjam novel Rina dan menumpahkan kopi di atasnya. Tulis catatan: minta maaf, jelaskan kejadiannya, dan tawarkan cara menebusnya.',
      keywords: ['book', 'novel', 'coffee', 'spill', 'spilled', 'spilt', 'copy'],
      min: 30, max: 120,
      model: "Hi Rina,\nI hope you're having a good week. I'm really sorry, but I spilled coffee on the novel you lent me. I was reading it at breakfast and my cat jumped on the table! I'll buy you a new copy this weekend.\nPlease forgive me. Talk soon!\nLove,\nDewi",
    },
  ],
});

DAYS.push({
  id: 'au2', season: 'autumn', n: 8, icon: '🏆', title: 'Champion of the Lab',
  stamp: { e: '🏆', name: 'Gold Medal' },
  intro: "Big news on Lumi Island: Tomo has won gold at the National Science Olympiad! Congratulations cards are pouring in. Congratulate with energy: Congratulations on…! Well done! You deserve it!",
  introId: 'Tomo memenangkan emas di Olimpiade Sains Nasional! Ucapkan selamat dengan semangat: Congratulations on…! Well done!',
  vocab: {
    congratulations: { d: 'Words you say when someone has done something great.', id: 'selamat (atas keberhasilan)', ex: 'Congratulations on your gold medal!' },
    'pay off': { d: 'To bring good results after hard work.', id: 'membuahkan hasil', ex: 'All your hard work paid off.' },
    invention: { d: 'Something new that someone has made or designed.', id: 'penemuan / ciptaan', ex: 'His water-filter invention won.' },
    'sold out': { d: 'When all of something has been sold.', id: 'habis terjual', ex: 'We sold out by noon.' },
    recipe: { d: 'Instructions for cooking something.', id: 'resep', ex: 'Can you share your secret recipe?' },
  },
  tasks: [
    {
      type: 'anatomy',
      intro: "Tomo's sister and mum sent him a congratulations card. Label every part.",
      introId: 'Kakak dan ibu Tomo mengirim kartu ucapan selamat. Beri label setiap bagiannya.',
      letter: {
        form: 'card', from: 'Kak Nami and Mum',
        sumId: 'Kartu ucapan selamat untuk Tomo yang memenangkan medali emas olimpiade sains berkat penemuan penyaring air.',
        parts: [
          { p: 'greeting', t: 'Dear Tomo,' },
          { p: 'opening', t: 'We just heard the amazing news!' },
          { p: 'body', t: '[[Congratulations]] on winning the gold medal at the National Science Olympiad! All those late nights in your lab really [[paid off|pay off]]. The whole island is talking about your water-filter [[invention]].' },
          { p: 'body', t: "We're so proud of you. Mum is already cooking your favourite rendang to celebrate." },
          { p: 'closing', t: 'Enjoy your big moment — you deserve it!' },
          { p: 'close', t: 'With love and hugs,' },
          { p: 'sign', t: 'Kak Nami and Mum' },
          { p: 'ps', t: 'P.S. Can you invent a robot that washes the dishes next?' },
        ],
      },
      qs: [{
        q: '"All those late nights in your lab really paid off." What does it mean?', qId: 'Apa maksud kalimat tersebut?',
        opts: [
          { t: "Tomo's hard work brought a great result.", ok: true, why: 'pay off = kerja keras membuahkan hasil.' },
          { t: 'Tomo paid for the lab himself.', why: '"paid off" di sini bukan tentang uang.' },
          { t: 'Tomo worked too late and got sick.', why: 'Tidak ada yang menyebut sakit.' }],
      }],
    },
    {
      type: 'inspect', time: 110,
      rules: ['no-date', 'no-greeting', 'formal-greeting', 'formal-close', 'no-sign', 'order'],
      letters: [
        { form: 'card', from: 'Kiki', parts: [
          { p: 'greeting', t: 'Hi Tomo,' }, { p: 'opening', t: 'You did it!' },
          { p: 'body', t: 'Congratulations on your gold medal! The OSIS is planning a little party for you on Monday.' },
          { p: 'close', t: 'Cheers,' }, { p: 'sign', t: 'Kiki' }] },
        { form: 'letter', from: 'Pak Hendra', parts: [
          { p: 'date', t: '17 October 2026' }, { p: 'greeting', t: 'Dear Tomo,' }, { p: 'opening', t: "I've just read the news in the paper!" },
          { p: 'body', t: "Well done! I still remember the little frog who asked a hundred questions in my science class. I'm so proud of you." },
          { p: 'close', t: 'Best wishes,' }, { p: 'sign', t: 'Pak Hendra' }, { p: 'ps', t: 'P.S. Come and talk to my class one day!' }] },
        { form: 'note', from: 'Mimi', parts: [
          { p: 'greeting', t: 'Dear Kiki,' }, { p: 'body', t: "Thanks for the es teler yesterday. Of course I forgive you! You're my best friend." },
          { p: 'close', t: 'Hugs,' }, { p: 'sign', t: 'Mimi' }] },
        { form: 'email', from: 'Ella', head: { from: 'ella.w@kooka-mail.au', to: 'pip@lumi.post', subject: 'Big news!' }, parts: [
          { p: 'greeting', t: 'Hi Pip,' }, { p: 'opening', t: 'Guess what?' },
          { p: 'body', t: "I've just joined the school surf team! Our first competition is next month. I'm nervous but excited." },
          { p: 'closing', t: "Tell me about your comic. I can't wait to read it!" }, { p: 'close', t: 'Cheers,' }, { p: 'sign', t: 'Ella' }] },
        { form: 'letter', from: 'Bo', parts: [
          { p: 'date', t: '18 October 2026' }, { p: 'greeting', t: 'Dear Danu,' }, { p: 'opening', t: 'What wonderful news about your café!' },
          { p: 'body', t: "Congratulations! I'm sending you my honey bun recipe with this letter. Don't tell anyone the secret ingredient!" },
          { p: 'closing', t: "I'll visit you in Bandung soon." }, { p: 'close', t: 'Your old friend,' }, { p: 'sign', t: 'Bo' }] },
      ],
    },
    {
      type: 'deliver', to: 'bo',
      clue: 'Penerima punya toko roti ("life at the bakery") dan dulu membuat honey buns bersama Danu → Bo si beruang di Honey Bun Bakery.',
      letter: {
        form: 'letter', from: 'Danu', smudge: true,
        sumId: 'Danu, teman lama, berbagi kabar membuka kafe di Bandung dan meminta resep honey buns.',
        parts: [
          { p: 'date', t: '14 October 2026' },
          { p: 'greeting', t: 'Dear %%,' },
          { p: 'opening', t: "Long time no see! How's life at the bakery?" },
          { p: 'body', t: "I've got some big news: I've finally opened my own little café in Bandung! It's called Kopi Kabut, and it's right next to a campus, so it's always full of students. Last Saturday we [[sold out]] of everything by noon!" },
          { p: 'body', t: 'There\'s just one problem. My customers keep asking for soft, sweet buns like the honey buns you used to bake when we worked together in Jakarta. Could you share your secret [[recipe]] with me? I promise I\'ll name them after you!' },
          { p: 'closing', t: 'Write back soon, and come and visit when you can.' },
          { p: 'close', t: 'Your old friend,' },
          { p: 'sign', t: 'Danu' },
        ],
      },
      qs: [
        { q: "What is Danu's big news?", qId: 'Apa kabar besar Danu?', opts: [
          { t: 'He has opened a café in Bandung.', ok: true, why: '"I\'ve finally opened my own little café in Bandung!"' },
          { t: 'He has moved to Lumi Island.', why: 'Kafenya di Bandung.' },
          { t: 'He has won a baking competition.', why: 'Tidak ada lomba yang disebut.' }] },
        { q: '"I\'ve finally opened my own café." Why does Danu use the present perfect here?', qId: 'Mengapa Danu memakai present perfect?', skill: 'language', opts: [
          { t: 'The news is recent and still important now.', ok: true, why: 'Present perfect (have + V3) dipakai untuk kabar baru yang masih terasa dampaknya sekarang.' },
          { t: 'It happened a very long time ago.', why: 'Kejadian lama yang sudah selesai biasanya memakai Simple Past.' },
          { t: 'It will happen in the future.', why: 'Kafenya sudah buka, bukan rencana.' }] },
        { q: 'What does Danu ask for?', qId: 'Apa yang Danu minta?', opts: [
          { t: 'A recipe for honey buns', ok: true, why: '"Could you share your secret recipe with me?"' },
          { t: 'A job at the bakery', why: 'Danu sudah punya kafe sendiri.' },
          { t: 'Money for his café', why: 'Tidak ada permintaan uang.' }] },
      ],
    },
    {
      type: 'write', purpose: 'congrats', form: 'card', to: 'tomo', name: 'Tomo',
      task: 'Write a congratulations card to Tomo for winning gold at the National Science Olympiad. Say how you feel and suggest a way to celebrate.',
      taskId: 'Tulis kartu ucapan selamat untuk Tomo yang meraih emas di Olimpiade Sains Nasional. Ungkapkan perasaanmu dan ajak merayakan.',
      keywords: ['olympiad', 'medal', 'gold', 'science', 'win', 'won', 'invention', 'competition'],
      min: 30, max: 110,
      model: "Dear Tomo,\nI've just heard the amazing news! Congratulations on winning the gold medal at the National Science Olympiad! You worked so hard in your lab and you totally deserve it.\nLet's celebrate with es campur this weekend. Can't wait to hear all about it!\nBest wishes,\nAnisa",
    },
  ],
});

DAYS.push({
  id: 'au3', season: 'autumn', n: 9, icon: '🌻', title: 'Get Well Soon',
  stamp: { e: '🌻', name: 'Sunflower' },
  intro: "Autumn rains have brought some bad news: Rara is ill and the old warung was flooded. Today's letters need a gentle heart. Sympathy letters show you care, give hope and offer help.",
  introId: 'Rara sakit dan warung terkena banjir. Surat simpati menunjukkan kepedulian, memberi semangat, dan menawarkan bantuan.',
  vocab: {
    'dengue fever': { d: 'An illness from mosquito bites that causes a high fever.', id: 'demam berdarah', ex: 'She is in hospital with dengue fever.' },
    flood: { d: 'When a lot of water covers land or buildings.', id: 'banjir', ex: 'The flood ruined the tables.' },
    fluids: { d: 'Drinks and other liquids.', id: 'cairan (minum)', ex: 'Drink lots of fluids.' },
    'stay strong': { d: 'Be brave during a difficult time.', id: 'tetap tegar', ex: "Stay strong. We're here for you." },
    recover: { d: 'To become healthy again.', id: 'sembuh / pulih', ex: 'I hope you recover quickly.' },
  },
  tasks: [
    {
      type: 'voice', from: 'kiki',
      msg: "Hi, it's Kiki. I've got some bad news. Rara is at Lumi Clinic with dengue fever. She'll be there for about five days. The doctor says she needs lots of rest and fluids. The OSIS is making a get-well card for her. Can you pick it up from my house tomorrow at four and take it to the clinic? Thanks!",
      qs: [
        { q: "What's wrong with Rara?", qId: 'Rara sakit apa?', opts: [
          { t: 'She has dengue fever.', ok: true, why: '"Rara is at Lumi Clinic with dengue fever."' },
          { t: 'She broke her leg.', why: 'Tidak disebut.' },
          { t: 'She has a cold.', why: 'Kiki menyebut dengue fever (demam berdarah).' }] },
        { q: 'What does Kiki ask you to do?', qId: 'Apa yang Kiki minta?', opts: [
          { t: "Pick up a card from Kiki's house tomorrow at four and take it to the clinic.", ok: true, why: '"Can you pick it up from my house tomorrow at four and take it to the clinic?"' },
          { t: 'Visit Rara today at four.', why: 'Waktunya besok jam empat, dan tugasnya mengambil kartu dulu.' },
          { t: 'Buy flowers for Rara.', why: 'Kiki tidak meminta bunga.' }] },
        { q: 'Which message is right for the get-well card?', qId: 'Pesan mana yang tepat untuk kartu "cepat sembuh"?', skill: 'language', notes: true, opts: [
          { t: "Dear Rara,\nWe're so sorry to hear you're ill. Get well soon! Drink lots of water and rest well. The island isn't the same without your flowers.\nHugs,\nKiki & friends", ok: true, why: 'Simpati + doa cepat sembuh + semangat. Hangat dan sesuai.' },
          { t: 'Dear Rara,\nCongratulations on your stay at the clinic! Have fun!\nHugs,\nKiki & friends', why: 'Congratulations dan Have fun tidak cocok untuk orang sakit.' },
          { t: 'Dear Rara,\nDengue is very dangerous. My cousin was in hospital for a month!\nHugs,\nKiki & friends', why: 'Tidak menghibur — kartu simpati harus memberi semangat, bukan menakuti.' }] },
      ],
    },
    {
      type: 'deliver', to: 'lili',
      clue: 'Penerima punya warung yang terkena banjir, terkenal dengan kue lapis, dan punya rice cooker besar → Nenek Lili di Bamboo Warung.',
      letter: {
        form: 'letter', from: 'Bayu', smudge: true,
        sumId: 'Bayu dan tim OSIS bersimpati atas banjir yang merusak warung, akan membantu bersih-bersih Sabtu pagi dan mengumpulkan uang untuk rice cooker baru.',
        parts: [
          { p: 'date', t: '28 October 2026' },
          { p: 'greeting', t: 'Dear %%,' },
          { p: 'opening', t: 'I was so sorry to hear about the [[flood]] last night.' },
          { p: 'body', t: 'My dad told me the water came into your warung and ruined the tables and your big rice cooker. I know how much that warung means to you. It\'s where we all eat your kue lapis after school!' },
          { p: 'body', t: "Some of us from the OSIS are coming on Saturday morning to help you clean up. We're also collecting money for a new rice cooker. Please don't carry anything heavy by yourself!" },
          { p: 'closing', t: "[[Stay strong]]. We're all here for you." },
          { p: 'close', t: 'With love,' },
          { p: 'sign', t: 'Bayu and the OSIS team' },
        ],
      },
      qs: [
        { q: 'What is the social function of this letter?', qId: 'Apa fungsi sosial surat ini?', opts: [
          { t: 'To show sympathy and offer help after a flood.', ok: true, why: 'Ungkapan simpati (I was so sorry to hear…) + tawaran bantuan.' },
          { t: 'To complain about the food at the warung.', why: 'Justru Bayu memuji kue lapisnya.' },
          { t: 'To invite the receiver to an OSIS party.', why: 'OSIS datang untuk membantu bersih-bersih, bukan pesta.' }] },
        { q: 'What will the OSIS team do on Saturday?', qId: 'Apa yang akan dilakukan tim OSIS hari Sabtu?', opts: [
          { t: 'Help clean up the warung.', ok: true, why: '"…coming on Saturday morning to help you clean up."' },
          { t: 'Buy a new rice cooker at the market.', why: 'Mereka masih mengumpulkan uang untuk itu.' },
          { t: 'Carry heavy tables home.', why: 'Bayu justru meminta penerima tidak mengangkat barang berat.' }] },
        { q: '"Please don\'t carry anything heavy by yourself!" shows that Bayu is…', qId: 'Kalimat itu menunjukkan Bayu…', opts: [
          { t: 'caring', ok: true, why: 'Ia khawatir dan peduli pada penerima.' },
          { t: 'angry', why: 'Tidak ada nada marah.' },
          { t: 'bored', why: 'Tidak ada tanda bosan.' }] },
      ],
    },
    {
      type: 'mend',
      intro: "Pip wants to send Rara a get-well email, but it has 4 problems. Help him!",
      introId: 'Pip ingin mengirim email cepat sembuh untuk Rara, tapi ada 4 kesalahan. Bantu dia!',
      letter: {
        form: 'email', from: 'Pip', head: { from: 'pip@lumi.post', to: 'rara@blossomshop.id', subject: 'Get well soon!' },
        sumId: 'Pip bersimpati pada Rara yang sakit, memberi tahu bahwa toko bunganya dijaga teman-teman.',
        parts: [
          { p: 'greeting', t: 'Hi Rara,' },
          { p: 'opening', t: "Kiki told me you're in the clinic. {Congratulations!}", fix: { why: '"Congratulations" dipakai untuk kabar baik. Untuk kabar sakit, pakai ungkapan simpati.', opts: [
            { t: "I'm so sorry to hear that.", ok: true, why: 'Ungkapan simpati: I\'m so sorry to hear that.' },
            { t: 'Well done!', why: 'Well done = pujian atas keberhasilan, tidak cocok.' },
            { t: 'What a pity for me!', why: 'Fokus pada diri sendiri, bukan pada teman yang sakit.' }] } },
          { p: 'body', t: "Don't worry about the flower shop. Bo and I {waters} your plants every morning, and Tomo is helping with the deliveries.", fix: { why: 'Subjek jamak (Bo and I) → verb Simple Present tanpa -s.', opts: [
            { t: 'water', ok: true, why: 'Bo and I water… (subjek jamak).' },
            { t: 'watering', why: 'Perlu are: Bo and I are watering. Tanpa are, kalimatnya salah.' },
            { t: 'is watering', why: 'Subjek jamak memakai are, bukan is.' }] } },
          { p: 'body', t: 'Kiki says you {must to} drink lots of [[fluids]] and rest.', fix: { why: 'Setelah modal "must" langsung verb dasar, tanpa "to".', opts: [
            { t: 'need to', ok: true, why: '"need to drink" benar. (Bisa juga: must drink.)' },
            { t: 'needs to', why: 'Subjek "you" memakai need, bukan needs.' },
            { t: 'must drinking', why: 'Setelah must pakai verb dasar: must drink.' }] } },
          { p: 'closing', t: 'We all miss your smile at the market. Get well soon!' },
          { p: 'close', t: '{Yours truly,}', fix: { why: '"Yours truly" adalah penutup formal.', opts: [
            { t: 'Hugs,', ok: true, why: 'Penutup hangat untuk teman yang sakit.' },
            { t: 'Yours faithfully,', why: 'Penutup surat resmi.' },
            { t: 'Happy holidays,', why: 'Tidak sesuai tujuan surat simpati.' }] } },
          { p: 'sign', t: 'Pip' },
        ],
      },
    },
    {
      type: 'write', purpose: 'sympathy', form: 'card', to: 'rara', name: 'Rara',
      task: 'Write a get-well card to Rara. Show that you are sorry she is ill, give her some advice or hope, and tell her something nice (e.g. who is looking after her shop).',
      taskId: 'Tulis kartu "cepat sembuh" untuk Rara: tunjukkan simpati, beri saran atau semangat, dan sampaikan kabar yang menyenangkan.',
      keywords: ['dengue', 'fever', 'clinic', 'hospital', 'rest', 'flower', 'shop', 'sick', 'ill', 'water'],
      min: 30, max: 110,
      model: "Hi Rara,\nI've just heard you're in the clinic. I'm so sorry to hear that you have dengue fever! Please rest well and drink lots of water. Don't worry about the shop — Pip and Bo are taking care of your flowers.\nGet well soon! We all miss you.\nHugs,\nMaya",
    },
  ],
});
