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
  (gambar dibuat otomatis dari teks langkah). `tr:"osn"`/`"omnas"`/`"iob"` untuk soal khusus
  jalur lomba, `lv:2` (kelas 5) atau `lv:3` (kelas 6). Soal materi kelas 4 semester 2 ke atas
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

## Hadiah: stiker dan Toko Pipo (opsional, saat pembaruan mingguan)

Toko dan stiker sudah berganti sendiri setiap Senin (`hadiah.js`): 3 barang "Edisi minggu ini"
dari daftar barang `lim:1`, dan satu tantangan mingguan dengan stiker bertema dari `THEMES`.
Event muncul sendiri di hari Sabtu/Minggu, Rabu, dan hari spesial (`SPECIAL`).
Kalau mau menambah variasi:

- Barang baru: tambahkan di **akhir** `SHOP` dengan `id` baru yang unik, `lim:1`, harga 50–150,
  dan gambar SVG sendiri (koordinat Pipo 80×80). Jangan ubah atau hapus `id` lama, karena barang
  yang sudah dibeli disimpan dengan `id`.
- Tema stiker mingguan baru: tambahkan di **akhir** `THEMES` (ikon dari `I`, atau ikon baru di `I`).
- Gambar harus orisinal, bukan karakter game atau kartun yang sudah ada.
- Naikkan `hadiah.js?v=N` di `index.html`, `matematika/index.html`, dan `inggris/index.html`.
