// Pengaturan khusus jenjang SMP
const J={"id": "smp", "sekolah": "SMP Negeri 1 Baubau", "menit": 40, "mapel": "Informatika", "guru": "Guru Mata Pelajaran", "kelas": ["VII-1", "VIII-1", "IX-1"], "cp": "D", "contoh": "Mengolah data dengan fungsi dan formula logika"};
function faseKelas(nama){
 const t=nama.split(/[- ]/)[0].toUpperCase(),r=['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'];
 const a=r.indexOf(t)+1||parseInt(t);
 return a>=1&&a<=12?'AABBCCDDDEFF'[a-1]:J.cp;
}
