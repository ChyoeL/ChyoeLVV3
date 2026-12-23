# CHYOO – personal website

Website pribadi dengan gaya dashboard kaca (liquid glass). Tanpa framework dan tanpa proses build: cukup buka `index.html`.

## Struktur folder

```
chyoo-site/
├── index.html            Markup halaman (diberi komentar per bagian)
├── css/                  URUTAN MEMUAT PENTING: file di bawah menimpa file di atasnya
│   ├── tokens.css        Warna, nilai kaca, tema terang/gelap (hanya custom property)
│   ├── base.css          Reset, elemen global, ikon, heading
│   ├── layout.css        Grid kartu besar dan posisi tiap area
│   ├── components.css    Tampilan tiap komponen (header, kartu hero, daftar proyek, dialog QR)
│   ├── effects.css       Liquid glass, teks jelly, kilau pinggir, dekorasi, latar blur
│   └── responsive.css    Layar kecil (≤ 980px) dan mode "kurangi animasi"
├── js/
│   ├── config.js         Pengaturan yang boleh kamu ubah (link karakter, zona waktu)
│   └── main.js           Perilaku halaman, satu fungsi per fitur
└── assets/
    ├── character.webp    Karakter besar di tengah
    ├── background.webp   Gambar latar yang di-blur
    ├── card-photo.webp   Foto di kartu hero
    └── avatar.webp       Avatar di pill "Hi, ..."
```

## Cara membuka

Buka `index.html` di browser. Font dimuat dari Google Fonts, jadi butuh internet.
Untuk online, upload seluruh folder (misalnya ke GitHub Pages) dan pastikan `index.html` ada di akar.

## Yang sering diubah

| Mau mengubah | Ubah di |
|---|---|
| Karakter besar | Ganti `assets/character.webp`, atau isi `characterUrl` di `js/config.js` (gunakan PNG/WebP transparan; kalau link gagal, otomatis pakai gambar bawaan) |
| Kekuatan blur latar | `--bg-blur` di `.bgart` pada `css/effects.css` (0 sampai 100) |
| Gambar latar, foto kartu, avatar | Ganti file di `assets/` dengan nama sama |
| Warna dan tema | `css/tokens.css` |
| Link GitHub, Instagram, Discord | Atribut `href` di `index.html` (cari `href=""`, beberapa masih kosong) |
| Nomor WhatsApp dan QR | Link di dialog `#qrDlg` dan SVG QR di `.qr` pada `index.html` |
| Daftar proyek | Elemen `.rw` di `index.html` (satu `.rw` per baris) |
| Zona waktu jam | `timeZone` di `js/config.js` |

## Catatan

- Semua link `href=""` yang masih kosong akan membuka halaman ini lagi saat diklik. Isi dengan link tujuan.
- Animasi tetap berjalan pelan saat perangkat memakai mode "kurangi animasi"; efek kilau pinggir kartu dimatikan di mode itu.
