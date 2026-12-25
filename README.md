# AjarKita - Perangkat Ajar Guru

Aplikasi web ringan (berjalan *offline* di browser) untuk mengelola **TP & Prota**, **Promes**, **Modul Ajar**, **KKTP**, serta **Absen & Jurnal Mengajar**. Data tersimpan otomatis di `localStorage` browser perangkat masing-masing dan dapat diekspor ke format **Word (.docx)** dan **Excel (.xlsx)**.

## Cara Menggunakan (Laptop/Komputer)
1. Ekstrak file ZIP ini (atau *clone* repositori ini dari GitHub).
2. Buka file `index.html` menggunakan browser (Chrome, Edge, atau Firefox).
3. Aplikasi dapat langsung dipakai **tanpa koneksi internet**.
4. Unduh file Word/Excel secara berkala sebagai arsip atau cadangan.

## Struktur Folder
```text
AjarKita/
├── index.html               # Halaman utama aplikasi
├── README.md                # Dokumentasi proyek (otomatis tampil di GitHub)
├── README.txt               # Panduan singkat offline
└── assets/
    ├── css/
    │   └── style.css        # Tampilan & tema (Light/Dark mode)
    ├── img/
    │   └── icon.svg         # Ikon aplikasi
    ├── js/
    │   ├── app.js           # Logika utama aplikasi
    │   └── xlsx-mini.js     # Pembuat file Excel (.xlsx) tanpa pustaka luar
    └── vendor/
        └── docx.iife.js     # Pustaka pembuat file Word (.docx)
```

> **Catatan:** Pada file `AjarKita-v2.zip` ini, `assets/vendor/docx.iife.js` masih berisi berkas *placeholder* (kosong/singkat). Silakan timpa/ganti dengan file `docx.iife.js` asli milik Anda yang sudah lengkap agar fitur **Unduh Word** berjalan normal.
