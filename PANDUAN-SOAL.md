# Panduan menambah soal baru

Dipakai oleh pembaruan soal mingguan. Setiap minggu dicari soal latihan baru di internet
(Matematika dan Bahasa Inggris SD, kelas 3–6) untuk kategori yang sudah ada di aplikasi,
lalu ditulis ulang dengan kata-kata sendiri dan ditambahkan ke bank soal.

## Aturan penting

1. **Hanya tambah di akhir.** Kode simpan progres memakai urutan array `Q`. Jangan pernah
   menghapus, mengubah urutan, atau mengganti `id` soal lama. Begitu juga urutan `TOPICS` dan `TRK`.
2. **Tulis ulang, jangan salin.** Ambil ide, jenis soal dan tingkat kesulitannya, tapi ganti
   angka, nama dan kalimatnya.
3. **Cek kunci jawaban sendiri.** Banyak kunci jawaban di internet salah. Hitung ulang setiap soal.
4. **Hanya kategori yang sudah ada.** Matematika: kunci `TOPICS` di `matematika/index.html`.
   Bahasa Inggris: kunci `TOPICS` di `inggris/index.html`. Jangan tambah kategori baru.
5. **Tidak ada data pribadi** (nama anak, email) di repo yang publik ini.
6. Jangan pakai soal yang sama dengan yang sudah ada (cari dulu dengan grep).

## Format

- Id baru: `x` + 3 angka, lanjut dari nomor `x` terakhir di file itu (Matematika dan Inggris
  punya penomoran sendiri).
- Taruh soal baru di blok `Q.push(...)` baru, tepat di atas blok terakhir yang bertanda
  "Pembaruan soal dari internet", di bawah komentar `// ---- Pembaruan <tanggal> ----`.
- Sumber baru: tambahkan ke `Object.assign(SOURCES,{...})` dengan nama dan URL halaman.
- `o[0]` selalu jawaban benar (diacak saat tampil). Empat pilihan, semuanya berbeda.
- **Matematika:** `st` = langkah pembahasan pendek, bahasa anak, satu hitungan per langkah
  (gambar dibuat otomatis dari teks langkah). `tr:"osn"`/`"iob"` untuk soal khusus
  jalur lomba (jangan `"omnas"`, lihat di bawah), `lv:2` (kelas 5) atau `lv:3` (kelas 6). Soal materi kelas 4 semester 2 ke atas
  juga didaftarkan di `UNIT_OF` (baris "pembaruan" di bawah `UNIT_OF`), lihat daftar `UNITS`.
  Soal jalur IOB Matematika wajib punya `ib` (tahap): 1 Rising Star (teka-teki ringan bergambar),
  2 Preliminary, 3 Challenge (paling sulit). Anak naik tahap setelah 2 latihan IOB berturut-turut
  bernilai 70 ke atas. Soal isian singkat dari sumber diubah menjadi pilihan ganda.
- **Bahasa Inggris jalur IOB:** gaya soal resmi Grade 4 = kolokasi (take a nap), idiom, phrasal verb,
  preposisi, question tag, past tense, tanda baca, teks pendek (menu, pesan, laporan), inferensi,
  ungkapan sopan sesuai situasi, pasangan kata. Pakai `tr:"iob"`.
- **Bahasa Inggris:** `e` = penjelasan dalam bahasa Indonesia, kalimat pendek. Wajib isi
  `d` (1 Dasar kelas 3, 2 Menengah kelas 4–5, 3 Mahir kelas 5–6). Soal sinonim/antonim
  OMNAS pakai `t:"syn",tr:"omnas",lv:2`.

- **Matematika tidak memakai OMNAS** (keputusan orang tua, 28 Des 2026: anak tidak ikut OMNAS Matematika).
  Jangan menambah soal `tr:"omnas"` di Matematika; pakai umum (tanpa `tr`), `"osn"`, atau `"iob"`. Jalurnya
  disembunyikan dengan `off:1` di `TRACKS`; soal dan kunci lamanya jangan dihapus karena dipakai riwayat dan kode simpan.
- **Panjang latihan Matematika:** 10 soal; Bos paling banyak 20 soal, 50 menit (`size` dan `bossSize` di `TRACKS`).
  Jangan dipanjangkan; anak tidak suka latihan yang terlalu banyak soalnya.
- **Jalur OMNAS Bahasa Inggris (Final Provinsi OMNAS-16, Level 2):** hanya memakai soal yang masuk kisi-kisi resmi.
  Daftar materi dan jatah soalnya ada di `KISI`, dan `kisiOf(q)` menentukan materi tiap soal (di
  `inggris/index.html`). Soal baru `tr:"omnas"` sebaiknya diberi `kk`: Inggris `time`, `gram`, `place`, `syn`, `dlg`,
  `text`, `tense`, `proc`. Teks bacaan baru
  untuk OMNAS didaftarkan di `pas` dalam `kisiOf` (`text` atau `proc`). Gaya soal Inggris Level 2: modal
  (can't have, should have), relative pronoun, sinonim/antonim kata sulit, artikel dan preposisi, dialog.
- **Susunan latihan OMNAS Inggris Level 2** meniru naskah Provinsi OMNAS-15 (`buildPaper`): 25 pilihan ganda
  menurut `SLOTS`, lalu 5 teks isian yang jawabannya diketik. Selalu setingkat lomba, tidak ada naik/turun tingkat.
  Soal pilihan ganda baru wajib `d:3` dan `sl`: `desc` tebak dari deskripsi, `syn` sinonim/antonim, `func` fungsi kata,
  `rel` relative pronoun, `adv` inversi/subjunctive/phrasal verb, `mod` modal, `art` artikel/preposisi/kata sambung,
  `tp` waktu/tempat, `tense`, `dlg` dialog.
- **Teks isian baru:** `ES("es14",1,"Judul",`teks dengan (1) ___`,[["jawaban","alternatif|alternatif","penjelasan"],…])`.
  Angka kedua = jenis teks: 1 pronoun, 2 bentuk kata, 3 modal, 4 artikel/preposisi/kata sambung, 5 tense. Teks sekitar
  6–8 isian. Tulis **semua** jawaban lain yang juga benar, dan buat kalimatnya jelas supaya jawabannya tidak meragukan.
- **Naskah asli** (`pp1`–`pp25`, `pe1-1`–`pe5-5`) isinya ada di `inggris/paket.js` dan terbuka otomatis.
  Jangan menyalinnya ke tempat lain, dan jangan mengubah urutan atau `id`-nya.

## Materi "Belajar bareng Pipo"

Kalau nilai latihan di bawah 80, anak ditawari belajar materi yang masih lemah (`belajar.js`). Penjelasan dan
soal tesnya ada di `matematika/materi.js` dan `inggris/materi.js`. Beri setiap soal baru `mt:"<kunci materi>"`
(misalnya `mt:"fpb"` atau `mt:"modal"`), supaya anak diajari materi yang tepat. Tanpa `mt`, soal masuk ke materi
utama topiknya. Setiap materi punya 3 cara menjelaskan yang benar-benar berbeda dengan contoh sehari-hari, dan
soal tesnya harus bisa dijawab dari penjelasan itu. Naikkan `materi.js?v=N` atau `belajar.js?v=N` kalau berubah.

## Latihan bertahap kalau nilai sangat rendah

Kalau nilai latihan di bawah 50, latihan berikutnya di pulau itu disusun oleh `bertahap.js`: sebagian besar materi
yang sudah dikuasai ditambah paling banyak 2 materi yang belum. Materi baru ditambahkan setelah materi yang dilatih
benar 70% ke atas (atau benar semua di latihan terakhir). Angka batasnya ada di baris pertama fungsi (`RENDAH`, `PAHAM`, dan seterusnya). Naikkan
`bertahap.js?v=N` kalau berubah. Urutan `TOPICS` Bahasa Inggris dipakai kode simpan, jadi hanya tambah di akhir.

## Cek sebelum merge

Buka kedua halaman di Chromium (Playwright): tidak ada error, `Q.length` bertambah,
tidak ada id ganda, setiap soal baru punya `TOPICS[q.t]` dan `SOURCES[q.s]`.

## Catatan sumber yang sudah dipakai

Tambahkan baris di bawah setiap kali pembaruan, supaya minggu depan tahu mana yang baru.

| Tanggal | Mapel | Sumber | Soal ditambah |
|---|---|---|---|
| 2026-12-21 | Matematika | blog.itera.ac.id contoh-soal-osn-matematika-sd-2026; tirto.id latihan-soal-osn-k-sd-2026 | x001–x014 |
| 2026-12-21 | Inggris | idntimes soal-olimpiade-bahasa-inggris-sd (Jun 2025); haibunda 50 soal bahasa inggris kelas 4 (Sep 2026) | x001–x014 |
| 2026-12-21 | Inggris IOB | Contoh soal IOB Rising Star English Grade 4 (Sep 2026), dari orang tua | x015–x042 |
| 2026-12-21 | Matematika IOB | Contoh soal IOB Rising Star (Sep 2026), Preliminary 1, Challenge (Agu 2026) Kelas 4, dari orang tua | x015–x046 |

## Pembaruan mingguan selain soal (wajib setiap Sabtu)

Anak harus melihat sesuatu yang baru setiap minggu. Selain soal, setiap pembaruan menambah:

1. **Taman Pipo** (`taman.js`): satu bagian baru di **akhir** `AREAS`, berisi 4–5 langkah
   (biaya ★1–★3, total sekitar ★10, karena anak dapat kira-kira ★10 per minggu). Beri tiap
   langkah `id` baru yang unik, beberapa dengan 3 pilihan gaya `v`, dan stiker bagian `st`
   (`id:'a-<nama>'`, ikon dari `I` di `hadiah.js`). Gambar setiap langkah di `scene()` dengan
   `has('<id>')` dan `nw('<id>')`, di tempat yang masih kosong (misalnya kiri bawah, langit,
   belakang pagar). Contoh ide: rumah burung, bangku taman, kebun sayur, kincir angin, meja
   piknik, tenda, rumah kucing, untaian lampu, kotak pasir, perahu kecil di kolam.
   Cek hasilnya dengan screenshot sebelum dan sesudah semua langkah dibangun.
2. **Tema minggu** (`TEMA` di `taman.js`): tambah 1 tema baru di akhir (langit, warna halaman,
   `sun`, `deco`; boleh menambah jenis `deco` baru di `deco()`). Tema berganti sendiri setiap Senin.
3. **Toko Pipo** (`SHOP` di `hadiah.js`): tambah **minimal 3** barang `lim:1` baru di akhir, dengan slot yang berbeda-beda
   (`hat`, `face`, `neck`, `hand` dipegang di kiri x 0–18, `back`, `pet` teman kecil di kanan bawah x 54–80, `color`).
   Stok disiapkan **beberapa minggu ke depan**: beri `mg` untuk minggu **pertama yang belum punya barang** (2 Jan 2027: stok
   sudah ada sampai minggu 55), supaya toko tetap punya barang baru walaupun satu pembaruan terlewat. Barang dengan `mg` minggu depan
   tampil sebagai bayangan "Datang hari Senin". Orang tua meminta aksesoris **selalu ada yang baru** dan tidak pernah habis.
   Rak mingguan hanya berisi barang yang belum dimiliki anak (`limited`).
3b. **Cerita Pipo** (`cerita.js`): tambah 1 bab baru di **akhir** `BAB` (5 episode, 4–8 kalimat pendek per episode), lihat bagian
   "Cerita Pipo" di bawah.
4. **Stiker mingguan** (`THEMES` di `hadiah.js`): tambah 1 tema stiker baru di akhir (ikon baru di `I` kalau perlu).
5. **Event**: cek `SPECIAL` untuk hari spesial 2 minggu ke depan. Tambahkan kalau ada hari
   nasional yang cocok untuk anak (bukan hari raya agama tertentu).
   Tema minggu, tema stiker, dan barang toko baru diberi `mg:<nomor minggu>` supaya langsung tampil di minggu
   itu (`forWk` dan `limited` di `hadiah.js`); setelah itu ikut giliran biasa. Nomor minggu = `HADIAH.wkOf(tanggal)`:
   28 Des 2026 = 51, 4 Jan 2027 = 52, 11 Jan 2027 = 53, dan seterusnya. Pakai minggu yang mulai hari Senin
   setelah pembaruan. Tidak boleh ada dua tema (atau dua tema stiker) dengan `mg` yang sama.
6. Naikkan `?v=N` untuk file yang berubah (`hadiah.js` dan `taman.js`) di `index.html`,
   `matematika/index.html` dan `inggris/index.html`.

Selera anak (Des 2026): anak laki-laki yang suka game petualangan dan koleksi monster. Barang toko,
stiker, dan hiasan taman bergaya petualang, ksatria, ninja, naga, robot, pilot, luar angkasa,
dinosaurus, harta karun, dan elemen (api, air, daun, petir, es, batu). Hindari barang yang feminin
(bunga rambut, pita, bando hati, warna pink). Tetap orisinal: jangan memakai nama, karakter, logo,
topi bertulisan huruf, atau bola penangkap dari game yang sudah ada.

Aturan: hanya tambah di akhir dan jangan ubah atau hapus `id` lama, karena barang, langkah taman,
dan stiker yang sudah didapat disimpan dengan `id`. Gambar harus orisinal (bukan dari game,
kartun, atau merek yang sudah ada). Tidak ada tugas wajib tambahan untuk anak.
| 2026-12-22 | Inggris OMNAS | Naskah Penyisihan Provinsi OMNAS-15 Level 1–4 dan kisi-kisi Final Provinsi OMNAS-16, dari orang tua | x043–x178 |
| 2026-12-23 | Inggris OMNAS | Susunan naskah Penyisihan Provinsi OMNAS-15 Level 2, dari orang tua | x179–x221, teks isian es11–es53 |
| 2026-12-26 | Matematika dan Inggris | Dicari lagi; tidak ditemukan sumber yang terbit sejak 21 Des 2026 | tidak ada |
| 2026-12-22 | Matematika OMNAS | Kisi-kisi Final Provinsi OMNAS-16 Level 2, dari orang tua | x047–x103 |

## Hadiah: stiker dan Toko Pipo (opsional, saat pembaruan mingguan)

Toko dan stiker sudah berganti sendiri setiap Senin (`hadiah.js`): sampai 6 barang "Edisi minggu ini"
dari daftar barang `lim:1`, dan satu tantangan mingguan dengan stiker bertema dari `THEMES`.
Event muncul sendiri di hari Sabtu/Minggu, Rabu, dan hari spesial (`SPECIAL`).
Kalau mau menambah variasi:

- Barang baru: tambahkan di **akhir** `SHOP` dengan `id` baru yang unik, `lim:1`, harga 50–150,
  dan gambar SVG sendiri (koordinat Pipo 80×80). Jangan ubah atau hapus `id` lama, karena barang
  yang sudah dibeli disimpan dengan `id`.
- Tema stiker mingguan baru: tambahkan di **akhir** `THEMES` (ikon dari `I`, atau ikon baru di `I`).
- Gambar harus orisinal, bukan karakter game atau kartun yang sudah ada.
- Naikkan `hadiah.js?v=N` di `index.html`, `matematika/index.html`, dan `inggris/index.html`.

## Cerita Pipo (`cerita.js`)

Cerita petualangan bergambar di halaman utama. Satu latihan selesai membuka satu episode (paling banyak 3 tersimpan), jadi
tidak ada tugas tambahan. Anak membaca, mencari benda tersembunyi, dan memilih jalan cerita.

- Bab baru: tambahkan di **akhir** `BAB`. Jangan ubah, hapus, atau sisipkan bab atau episode lama, karena progres disimpan
  sebagai jumlah episode yang sudah dibaca.
- Isi bab: `id` unik, `n` judul, `h` id barang hadiah, `st` stiker (`id:'cr-bab4'`, ikon dari `I`), `ep` 5 episode. Barang hadiah
  ditambahkan di akhir `SHOP` dengan `cerita:<nomor bab>`, `p:0`, tanpa `lim`.
- Setiap bab punya minimal 1 `cari` (benda ditaruh di tempat kosong, jangan menutupi tokoh: dengan 2 tokoh, x sekitar 22, 185,
  atau 342), 1 `pilih` dengan akibat yang terlihat, tempat baru di `LATAR`, dan kalau cocok tokoh baru di `TOKOH`.
  Akhir episode dibuat penasaran. Pesan baik (berani, menolong, jujur, tidak menyerah) tanpa menggurui.
- Cerita sejauh ini: Bab 1 Peta di Dalam Botol, Bab 2 Rimba Bisik, Bab 3 Gunung Naga Tidur. Tiga Mercusuar Cahaya padam karena
  kristalnya diambil Kapten Capit, penjaga mercusuar yang kesepian, yang sekarang menjadi teman. Dua mercusuar sudah menyala.
  Bab 4: mercusuar terakhir ada di atas awan. Tokoh: Pipo, Nara (burung hantu), Koko (dino kecil), Lumi (kunang-monster), Gora (naga tua).
- Semua tokoh, tempat, dan cerita harus orisinal. Naikkan `cerita.js?v=N` di `index.html`. Cek setiap episode dengan screenshot.
