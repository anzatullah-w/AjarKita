// Isian modul: kolom, nilai bawaan, pilihan siap pakai, dan isi otomatis sesuai mapel.
const MA=[ // [kunci, label, kelompok]
['ke','Pertemuan ke-','Identitas'],['waktu','Alokasi waktu','Identitas'],['materi','Materi pokok','Identitas'],['tema','Tema integrasi','Identitas'],['awalan','Pengetahuan awal','Identitas'],
['lintas','Lintas disiplin ilmu','Desain pembelajaran'],['indikator','Indikator TP','Desain pembelajaran'],['topik','Topik pembelajaran','Desain pembelajaran'],['praktik','Praktik pedagogis','Desain pembelajaran'],['mitra','Kemitraan pembelajaran','Desain pembelajaran'],['lingkungan','Lingkungan pembelajaran','Desain pembelajaran'],
['awal','Awal (berkesadaran)','Pengalaman belajar'],['paham','Inti: memahami','Pengalaman belajar'],['aplik','Inti: mengaplikasi','Pengalaman belajar'],['refl','Merefleksi','Pengalaman belajar'],['tutup','Penutup','Pengalaman belajar'],
['ases','Asesmen (sikap / proses)','Asesmen'],['terampil','Asesmen keterampilan / performa','Asesmen'],['tahu','Asesmen pengetahuan','Asesmen'],
['l1','Lampiran 1: rubrik penilaian','Lampiran'],['l2','Lampiran 2: materi ringkas murid','Lampiran'],['l3','Lampiran 3: LKPD dan panduan jawaban','Lampiran'],['l4','Lampiran 4: soal formatif HOTS','Lampiran']];

const DASAR={ke:'1',mitra:'Tutor sebaya dalam kelompok.',awal:'Salam, presensi, apersepsi, pertanyaan pemantik, penyampaian tujuan.',paham:'Murid mengamati contoh dan berdiskusi untuk memahami konsep.',aplik:'Murid berkelompok mengerjakan tugas nyata dan mempresentasikan hasilnya.',refl:'Murid menuliskan apa yang dipahami, kesulitan, dan tindak lanjutnya.',tutup:'Menyimpulkan bersama, umpan balik, informasi pertemuan berikutnya.',ases:'Tanya jawab dan observasi diskusi.',tahu:'Tes formatif di akhir pembelajaran.'};
const bawaan=key=>{const k=K(),r=rumpun(k.mapel);
 if(key==='waktu')return `${k.jpw} x ${k.menit} Menit`;
 if(key==='praktik')return r.praktik[0];
 if(key==='lingkungan')return r.ruang;
 if(key==='terampil')return r.terampil[0];
 return DASAR[key]??''};

const pakaiBank=()=>rumpun(K().mapel).id==='informatika';
const cariBank=x=>!pakaiBank()?-1:+(x[2]?.bank??BANK.findIndex(b=>new RegExp(b[1],'i').test(x[0])));
// Topik = "Materi pokok" bila sudah diisi guru, jika tidak diambil dari kalimat TP
const topikTp=x=>(x[2]?.materi||x[0].replace(/^Contoh:\s*/,'').replace(/^(peserta didik|murid|siswa)\s+(mampu|dapat)\s+/i,'').replace(/[.\s]+$/,''))||'materi ini';

function isiOtomatis(x){
 const r=rumpun(K().mapel),b=BANK[cariBank(x)],t=topikTp(x),obj=b?b[5]:t,tugas=b?b[6]:r.tugas(t),nama=b?b[0]:t;
 return{materi:nama,tema:b?b[2]:r.tema,awalan:`Murid sudah dapat ${b?b[3]:r.awalan}.`,lintas:b?b[4]:r.lintas,
 indikator:`1. Menjelaskan konsep pokok ${obj}.\n2. Menerapkannya dalam tugas.\n3. Mengomunikasikan dan merefleksikan hasil.`,topik:nama,
 praktik:r.praktik[0],lingkungan:r.ruang,terampil:r.terampil[0],
 awal:`Salam, doa, dan presensi.\nApersepsi: mengaitkan ${obj} dengan pengalaman murid.\nPertanyaan pemantik: "Di mana kalian menjumpainya sehari-hari?"\nPenyampaian tujuan pembelajaran.`,
 paham:`Murid mengamati contoh tentang ${obj}, lalu berdiskusi dan mencatat konsep utamanya.`,aplik:`Murid berkelompok ${tugas}, kemudian berbagi hasilnya.`,
 l1:`Kriteria: pemahaman konsep, ketepatan hasil kerja, kerja sama, dan komunikasi (skor 1-4).`,
 l2:`Materi: ${nama}\nPokok bahasan: ${obj}.\n(Lengkapi dengan penjelasan dan contoh.)`,
 l3:`Tugas kelompok: ${tugas}.\nLangkah: 1) pahami tugas, 2) rencanakan, 3) kerjakan, 4) periksa dan sampaikan.\nPanduan jawaban: (lengkapi sesuai tugas).`,
 l4:`1. Berikan satu situasi nyata yang berkaitan dengan ${obj}. Jelaskan alasanmu.\n2. Bandingkan dua cara penyelesaian. Mana yang lebih tepat, dan mengapa?\n3. Temukan kesalahan yang mungkin terjadi, lalu usulkan perbaikannya.`};
}

const PILIHAN={
praktik:['Pembelajaran Berbasis Proyek (PjBL).','Pembelajaran Berbasis Masalah (PBL).','Inkuiri terbimbing.','Demonstrasi dan latihan terbimbing.'],
mitra:['Tutor sebaya dalam kelompok.','Kolaborasi dengan guru mata pelajaran lain.','Orang tua mendampingi tugas di rumah.','Narasumber atau praktisi dari luar sekolah.'],
lingkungan:['Ruang kelas, tempat duduk berkelompok.','Ruang kelas dengan proyektor.','Halaman atau lingkungan sekitar sekolah.','Perpustakaan sekolah.'],
refl:['Apa hal baru yang kamu pahami hari ini?','Bagian mana yang masih sulit, dan apa rencanamu?','Di mana kamu bisa memakai materi ini?'],
tutup:['Menyimpulkan bersama dan memberi umpan balik.','Kuis singkat, lalu informasi pertemuan berikutnya.','Apresiasi kelompok dan doa penutup.'],
ases:['Observasi sikap selama diskusi.','Tanya jawab lisan (asesmen awal).','Penilaian diri dan antarteman.'],
terampil:['Unjuk kerja.','Produk proyek kelompok.','Presentasi hasil.'],
tahu:['Tes tertulis uraian singkat.','Kuis pilihan ganda.','Tes lisan.']};
const opsi=(x,key)=>{const r=rumpun(K().mapel);return[...new Set([isiOtomatis(x)[key],...(r[key]??(key==='lingkungan'?[r.ruang]:[])),...(PILIHAN[key]??[])].filter(Boolean))]};
