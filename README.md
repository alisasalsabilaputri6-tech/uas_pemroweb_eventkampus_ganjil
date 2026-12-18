# EventKampus

Website informasi kegiatan dan event kampus untuk mempermudah mahasiswa melihat agenda acara, mengecek daftar alat pendukung dari file `alat.json`, serta melakukan pendaftaran peserta secara terdata.

## Identitas Mahasiswa
- **Nama:** Alisa Salsabila Putri
- **NIM:** 241091700264
- **Nomor Absensi:** 5
- **Tema Proyek:** Website Informasi Kegiatan dan Event Kampus
- **Mata Kuliah:** Pemrograman Web 1 (Semester 5)
- **Program Studi:** Sistem Informasi, Universitas Pamulang — Kampus Serang
- **Link video:** https://drive.google.com/file/d/1WxBU3dGy9oyjyvlFQdymf5YyBcnnzdJ6/view?usp=drive_link
## Tujuan Pengembangan
Membangun website yang responsif dan interaktif untuk menyajikan informasi seminar, workshop, dan kompetisi mahasiswa dalam satu halaman, sekaligus menerapkan materi Pemrograman Web 1 (HTML semantik, CSS responsif, JavaScript, DOM, Event Handling, jQuery, dan AJAX JSON).

## Fitur Utama
- Halaman utama dengan navigasi responsif (desktop & smartphone) dan panel info penyelenggara.
- Daftar agenda kegiatan dengan fitur filter kategori dan pencarian kata kunci.
- Popup modal untuk menampilkan detail lengkap acara.
- Pengambilan data perlengkapan/alat pendukung event secara asinkron dari `alat.json` menggunakan AJAX jQuery (`$.ajax()`).
- Formulir pendaftaran peserta dengan validasi input (nama, email, nomor telepon, pilihan event, dan tanggal) beserta notifikasi berhasil atau gagal.
- Pengelolaan data peserta (tambah data, hapus per baris, dan hapus semua) menggunakan array dan `localStorage`.

## Teknologi yang Digunakan
- HTML5 (elemen semantik: `header`, `nav`, `main`, `section`, `article`, `footer`)
- CSS3 (Flexbox, Grid, dan media query untuk tampilan responsif)
- JavaScript (variabel, percabangan, fungsi, array, perulangan, DOM, `addEventListener()`, dan `localStorage`)
- jQuery (selector, `.text()`, `.html()`, `.val()`, `.append()`, `.remove()`, `.slideToggle()`, `.fadeIn()`, `.fadeOut()`, `.on()`)
- AJAX & JSON (`alat.json`)

## Struktur Folder
```text
event-kampus/
├── index.html
├── style.css
├── script.js
├── alat.json
└── README.md
