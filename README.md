# AjarKita SMP

Perangkat ajar guru SMP (kelas 7-9, Fase D): TP & Prota, Promes, Modul Ajar (RPM), KKTP, Absen & Jurnal. Berjalan tanpa internet.

## Cara memakai (laptop/komputer)
1. Ekstrak file ZIP ini.
2. Buka `index.html` dengan Chrome, Edge, atau Firefox.
3. Isi nama, sekolah, tingkat, kelas, dan mata pelajaran, lalu tekan **Mulai**.

Guru kelas atau guru dengan beberapa mapel cukup menambah satu entri untuk tiap pasangan kelas dan mata pelajaran.

## Data
Data tersimpan di browser perangkat itu saja. Gunakan **Pengaturan > Unduh cadangan** secara berkala, dan **Pulihkan dari cadangan** untuk pindah perangkat.

## Pindah dari AjarKita v6
Di versi lama, pilih Pengaturan > Unduh cadangan. Di aplikasi ini, pilih Pulihkan dari cadangan. Hanya kelas 7-9 yang dipindahkan.

## Rujukan kurikulum
- Dimensi Profil Lulusan (8 dimensi): Permendikdasmen 10/2025 dan 13/2025.
- Capaian Pembelajaran: Kep. Kepala BSKAP 046/H/KR/2025 (Agama dan Budi Pekerti diubah dengan Kep. Kepala BKPDM 020/2026). Teks CP tidak disertakan; salin dari dokumen resmi.
- Isian otomatis hanyalah draf. Guru tetap memeriksa dan menyesuaikannya.

## Struktur folder
```text
index.html              halaman utama
assets/css/style.css    tampilan (terang/gelap, ponsel/laptop)
assets/js/data.js       fase, mapel, profil rumpun mapel, bank materi
assets/js/bank.js       kolom modul dan isian otomatis
assets/js/rpm.js        format Word RPM
assets/js/app.js        logika aplikasi
assets/js/xlsx-mini.js  pembuat file Excel
assets/vendor/          pustaka docx 9.5.1 (lisensi MIT)
```
