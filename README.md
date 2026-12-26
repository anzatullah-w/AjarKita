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
│   │   ├── bank.js          # Bank pilihan isian modul
│   │   ├── rpm.js           # Format unduhan Word RPM
    │   └── xlsx-mini.js     # Pembuat file Excel (.xlsx) tanpa pustaka luar
    └── vendor/
        └── docx.iife.js     # Pustaka pembuat file Word (.docx)
```

`assets/vendor/docx.iife.js` adalah pustaka [docx](https://github.com/dolanmiu/docx) 9.5.1 (lisensi MIT).

## Versi SMP
1 JP = 40 menit. Kelas awal dan fase diatur di `assets/js/jenjang.js`. Data tersimpan terpisah dari jenjang lain.
