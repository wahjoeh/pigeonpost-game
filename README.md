# Pigeon Post · Personal Letters (SMA English Edition)

Game *cozy* (bergaya Stardew Valley / Animal Crossing) yang dipadukan dengan meja pemeriksaan ala **Papers, Please**
untuk materi **Personal Letter** (surat pribadi, email, kartu pos, kartu ucapan) Bahasa Inggris SMA:
**social function, generic structure, dan language features**. Siswa menjadi pengantar surat baru di
**Pulau Lumi**: memeriksa surat di loket, memberi label bagian surat, mengantar surat yang namanya luntur
dengan berjalan di peta desa, memperbaiki surat yang salah, mendengarkan pesan suara, dan **menulis balasan sendiri**
yang diperiksa otomatis.

HTML, CSS, dan JavaScript murni. Tidak perlu build atau library. Semua gambar dibuat dengan CSS/canvas/emoji,
semua suara dan musik lo-fi dibuat secara prosedural (WebAudio).

## Menjalankan

Klik dua kali **`Mainkan.bat`**. Server menyala dan browser terbuka di **http://localhost:8810**.

Atau lewat terminal, dari folder ini:

```powershell
python -m http.server 8810 --bind 127.0.0.1
```

Untuk deploy, unggah seluruh folder ke Vercel / Netlify / GitHub Pages.

## Alur permainan

Di **desa** (peta kotak-kotak yang bisa dijelajahi dengan klik/ketuk atau tombol panah/WASD) siswa mengunjungi
🏤 **Kantor Pos** untuk memulai hari kerja, atau mengetuk pintu penduduk untuk melihat profil & tingkat
persahabatan (❤️). Setiap **hari** (level) berisi 4 tugas dengan mekanik yang berbeda-beda:

| Mekanik | Materi | Skill | Di dalam game |
|---|---|---|---|
| 🔍 **Inspection Desk** | Generic structure, personal vs formal | Text structure | Surat meluncur ke meja. Periksa dengan *rulebook*, lalu cap ✅ **SEND** atau ↩️ **RETURN** + alasannya: tanpa tanggal, tanpa greeting, greeting formal (*Dear Sir/Madam*), penutup formal (*Yours faithfully*), tanpa tanda tangan, urutan salah. Kesalahan dibuat acak setiap main, ada timer shift, combo, dan penghitung kesalahan (*citation*). |
| 🧩 **Letter Anatomy** | Generic structure | Text structure, Reading | Seret label (Date, Greeting, Opening, Body, Closing, Complimentary close, Signature, P.S., Address) ke bagian surat — atau ketuk label lalu ketuk bagiannya. Ditutup satu soal pemahaman/ciri kebahasaan. |
| 🗺️ **Read & Deliver** | Social function, isi surat | Reading | Nama penerima luntur kena hujan. Baca surat, jawab soal (tujuan, detail, perasaan, inferensi, tenses), lalu **jalan di peta** ke rumah penduduk yang benar berdasarkan petunjuk di surat. |
| 🩹 **Mend the Letter** | Language features & grammar | Language & tone | Temukan baris yang salah (sapaan/penutup formal, nada kaku tanpa kontraksi, penutup tidak sesuai tujuan, *I goes*, *didn't saw*, *have drew*…) lalu pilih tambalan yang benar. |
| 📞 **Voice Mail** | Ungkapan per tujuan | Listening, Language | Dengarkan pesan suara penduduk (TTS), jawab soal, lalu pilih balasan tertulis yang tepat (menerima/menolak undangan, menerima maaf, kartu simpati…). Transkrip tersedia (poin listening berkurang). |
| ✍️ **Write Back** | Menulis surat pribadi | Writing | Siswa **mengetik** surat/email/kartu pos/kartu sendiri. Pemeriksa otomatis mengecek 9 hal dengan sorotan warna: greeting + nama, opening, **ungkapan tujuan** (*thank you for / I'm sorry / congratulations / would you like to come / I'd love to / get well soon / happy holidays / I'll miss you…*), topik, closing line, salam penutup + nama, nada informal (kontraksi, tanpa bahasa formal), huruf kapital & tanda baca, dan panjang (kartu pos lebih sempit!). Penerima bereaksi sesuai hasilnya. |

Di akhir hari ada **Shift Report**: bintang, nilai per skill, koin, perangko hadiah, dan daftar kesalahan
beserta penjelasan dalam Bahasa Indonesia.

## Musim & hari

| Musim | Tema | Hari |
|---|---|---|
| 🌸 Spring | Kartu pos, sahabat pena & berbagi kabar | 1 First Delivery (kartu pos dari Bali) · 2 A Pen Pal from Abroad (email dari Australia) · 3 Blossom Festival Rush (kartu pos super sempit) |
| ☀️ Summer | Undangan & ucapan terima kasih | 4 You're Invited! (sweet seventeen) · 5 Thank You, Grandma · 6 Beach Party Season (menolak undangan & menulis undangan) |
| 🍂 Autumn | Maaf, kabar, ucapan selamat, simpati | 7 Sorry I Missed It (resital biola) · 8 Champion of the Lab (olimpiade sains) · 9 Get Well Soon (demam berdarah & banjir) |
| ❄️ Winter | Kartu hari raya & perpisahan | 10 Holiday Cards (Lebaran, Natal, Imlek, Tahun Baru) · 11 Moving Away (sahabat pindah ke Jepang) · 12 The Last Post of the Year |

Hari berikutnya terbuka setelah lulus (≥ 60%) hari sebelumnya. Guru bisa mencentang
**Teacher mode: unlock all days** di desa.

> Semua penduduk, tokoh, toko, sekolah, dan tempat di Pulau Lumi **fiktif**, dibuat untuk latihan.

## Fitur lain

Profil pengantar surat (nama + 8 karakter) · peta desa dengan 8 rumah penduduk, perubahan musim (kelopak sakura,
daun gugur, salju) dan burung merpati Coco · **koin** untuk membeli **perangko** (album 24 perangko) dan
**dekorasi** kantor pos · ❤️ persahabatan dengan penduduk · **Relaxed mode** (tanpa timer) di Settings ·
kata bergaris yang bisa diketuk (definisi + arti Indonesia + contoh + audio) dan **Word Bank** ·
**Carrier's Handbook** berbahasa Indonesia (social function, generic structure + contoh surat berlabel,
language features & grammar, ungkapan per tujuan, bentuk letter/email/postcard/card, personal vs formal,
tips menulis) · terjemahan Indonesia (tombol **ID**) · arcade **Sorting Rush** (surat di ban berjalan dipilah
menurut tujuannya: thank-you, invitation, apology, congrats, get well, holiday, farewell, dan surat formal
yang harus dikembalikan) · 7 peringkat · 16 lencana · musik lo-fi & efek suara prosedural · progres tersimpan
di `localStorage`.

## Menambah hari

Salin satu objek `DAYS.push({...})` di `js/seasons/*.js`, ubah isinya, lalu jalankan validator
(skema lengkap ada di bagian atas file validator):

```powershell
node tools/check-seasons.js
```

Validator memastikan semua surat di Inspection Desk benar, setiap kesalahan acak menghasilkan tepat satu masalah,
kunci jawaban ada, model surat di Write Back lolos semua cek, dan setiap kata bergaris punya definisi.
Setelah mengubah file JS/CSS, naikkan angka `?v=` di `index.html`.
