// Bank pilihan isian modul. Tambah materi cukup dengan menambah satu baris di BANK.
// [nama, kata kunci, tema, pengetahuan awal, lintas disiplin, objek yang dipelajari, tugas praktik]
const BANK=[
['Informatika: Berpikir komputasional','komputasional|dekomposisi|pola|abstraksi','Memecahkan masalah sehari-hari','menyelesaikan teka-teki dan mengurutkan langkah kegiatan','Matematika (pola dan logika)','dekomposisi, pengenalan pola, abstraksi, dan algoritma','memecahkan satu studi kasus dengan empat tahap berpikir komputasional'],
['Informatika: Pengolahan data (spreadsheet)','formula|fungsi|spreadsheet|lembar kerja','Data di sekolah kita','mengetik data dalam tabel dan menghitung dasar','Matematika (statistika) dan Ekonomi','fungsi dan formula pada lembar kerja','mengolah daftar nilai atau kas kelas dengan SUM, AVERAGE, dan IF'],
['Informatika: Analisis dan visualisasi data','diagram|grafik|visualisasi|analisis data','Membaca informasi dari data','membaca tabel dan diagram sederhana','Matematika dan IPS','penyajian serta penafsiran data dalam diagram','mengumpulkan data kelas lalu membuat diagram dan kesimpulannya'],
['Informatika: Sistem komputer','perangkat keras|sistem komputer|sistem operasi','Cara kerja perangkat di sekitar kita','mengenal perangkat masukan dan keluaran','IPA (listrik dan energi)','perangkat keras, perangkat lunak, dan sistem operasi','memetakan alur masukan, proses, dan keluaran sebuah perangkat'],
['Informatika: Jaringan komputer dan internet','jaringan|internet|enkripsi|keamanan','Aman dan cerdas berinternet','menggunakan Wi-Fi, peramban, dan aplikasi pesan','PPKn dan Bahasa Inggris','jaringan, internet, dan keamanan data','menggambar topologi jaringan dan menyusun aturan kata sandi yang kuat'],
['Informatika: Algoritma dan pemrograman','algoritma|program|scratch|coding|robot','Membuat solusi dengan kode','menyusun instruksi berurutan','Matematika dan Seni Budaya','urutan, percabangan, dan perulangan','membuat animasi atau gim sederhana dengan pemrograman blok'],
['Informatika: Dampak sosial informatika','dampak|etika|digital|media sosial','Warga digital yang bertanggung jawab','menggunakan media sosial dan mesin pencari','PPKn dan Bahasa Indonesia','etika, privasi, dan dampak teknologi','membuat poster digital tentang etika bermedia sosial']];
const topikTp=x=>x[0].replace(/^Contoh:\s*/,'')||'materi ini';
const cariBank=x=>!/informatika/i.test(D.p.mapel)?'-1':x[2]?.bank??String(BANK.findIndex(b=>new RegExp(b[1],'i').test(x[0])));
// Isian lengkap untuk satu TP. b = baris BANK, atau kosong untuk semua mapel.
function isiOtomatis(x,b){
 const t=x[2]?.materi||topikTp(x),obj=b?b[5]:t,tugas=b?b[6]:`menyelesaikan tugas nyata tentang ${t}`,nama=b?b[0].split(': ').pop().replace(/^./,c=>c.toUpperCase()):t;
 return{materi:nama,tema:b?b[2]:'Penerapan dalam kehidupan sehari-hari',awalan:`Murid sudah dapat ${b?b[3]:'menyebutkan contoh sederhana terkait materi dari pengalaman sehari-hari'}.`,lintas:b?b[4]:'Bahasa Indonesia (literasi)',
 indikator:`1. Menjelaskan ${obj}.\n2. Menerapkannya dalam tugas praktik.\n3. Mempresentasikan dan mengevaluasi hasil.`,topik:nama,
 awal:`Salam, doa, dan presensi.\nApersepsi: mengaitkan ${obj} dengan pengalaman murid.\nPertanyaan pemantik: "Di mana kalian menjumpainya sehari-hari?"\nPenyampaian tujuan pembelajaran.`,
 paham:`Murid mengamati contoh tentang ${obj}, lalu berdiskusi dan mencatat konsep utamanya.`,aplik:`Murid berkelompok ${tugas}, kemudian mempresentasikannya.`,
 l1:`Kriteria: pemahaman konsep, ketepatan hasil praktik, kerja sama, dan presentasi (skor 1-4).`,
 l2:`Materi: ${nama}\nPokok bahasan: ${obj}.\n(Lengkapi dengan penjelasan dan contoh.)`,
 l3:`Tugas kelompok: ${tugas}.\nLangkah: 1) pahami masalah, 2) rancang, 3) kerjakan, 4) periksa dan presentasikan.\nPanduan jawaban: (lengkapi sesuai tugas).`,
 l4:`1. Berikan satu masalah nyata yang dapat diselesaikan dengan ${obj}. Jelaskan alasanmu.\n2. Bandingkan dua cara penyelesaian. Mana yang lebih tepat, dan mengapa?\n3. Temukan kesalahan yang mungkin terjadi saat ${tugas}, lalu usulkan perbaikannya.`};
}
const PILIHAN={
praktik:['Pembelajaran Berbasis Proyek (PjBL).','Pembelajaran Berbasis Masalah (PBL).','Inkuiri terbimbing.','Demonstrasi dan latihan terbimbing.'],
mitra:['Tutor sebaya dalam kelompok.','Kolaborasi dengan guru mata pelajaran lain.','Orang tua mendampingi tugas di rumah.','Narasumber atau praktisi dari luar sekolah.'],
lingkungan:['Laboratorium komputer, kelompok kecil.','Ruang kelas tanpa komputer (unplugged), memakai kartu dan LKPD.','Ruang kelas dengan proyektor, tempat duduk berkelompok.'],
refl:['Apa hal baru yang kamu pahami hari ini?','Bagian mana yang masih sulit, dan apa rencanamu?','Di mana kamu bisa memakai materi ini?'],
tutup:['Menyimpulkan bersama dan memberi umpan balik.','Kuis singkat, lalu informasi pertemuan berikutnya.','Apresiasi kelompok dan doa penutup.'],
ases:['Observasi sikap selama diskusi.','Tanya jawab lisan (asesmen awal).','Penilaian diri dan antarteman.'],
terampil:['Unjuk kerja praktik.','Produk proyek kelompok.','Presentasi hasil.'],
tahu:['Tes tertulis uraian singkat.','Kuis pilihan ganda.','Tes lisan.']};
const opsi=(x,k)=>{const b=BANK[cariBank(x)],o=isiOtomatis(x,b)[k];return[...new Set([...(k==='materi'||k==='topik'?daftarKur().map(a=>a[0]):[]),...(o?[o]:[]),...(PILIHAN[k]??[])])]};
const pilihBox=(x,k)=>{const o=opsi(x,k);return o.length?`<select data-o="${k}" aria-label="Pilihan ${k}"><option value="">▾ Pilih isian…</option>${o.map((v,i)=>`<option value="${i}">${E(v.length>70?v.slice(0,70)+'…':v)}</option>`).join('')}</select>`:''};
const panelBank=x=>`<label>Isi otomatis berdasarkan materi<select id="bank"><option value="-1">Sesuai teks TP (semua mapel)</option>${BANK.map((b,i)=>`<option value="${i}" ${cariBank(x)===String(i)?'selected':''}>${b[0]}</option>`).join('')}</select></label><div class="r"><button class="p" data-a="auto">Isi kolom yang belum diubah</button></div>`;
document.addEventListener('change',e=>{
 const s=e.target,x=K().tp[sel];if(!x)return;
 if(s.id==='bank'){(x[2]??={}).bank=s.value;save();draw()}
 const key=s.dataset.o;if(!key||!s.value)return;
 const list=opsi(x,key),v=list[s.value],f=MA.find(f=>f[0]===key),t=$(`[data-m="${key}"]`),lama=t.value.trim();
 // Teks buatan guru tidak ditimpa, pilihan ditambahkan di bawahnya
 const ganti=!lama||list.includes(lama)||x[2]?.[key]===undefined||lama===String(mv([x[0],x[1]],f));
 if(!lama.includes(v))t.value=ganti?v:lama+'\n'+v;
 (x[2]??={})[key]=t.value;s.value='';save();
});
document.addEventListener('click',e=>{
 if(!e.target.closest('[data-a=auto]'))return;
 const x=K().tp[sel],m=x[2]??={};let n=0;
 for(const[key,v]of Object.entries(isiOtomatis(x,BANK[cariBank(x)])))if(!m[key]){m[key]=v;n++}
 save();draw();setTimeout(()=>say(n?`${n} kolom terisi. Periksa dan sesuaikan sebelum diunduh.`:'Semua kolom sudah berisi, tidak ada yang ditimpa.'));
});
