// Draf CP (ringkasan, BUKAN teks resmi), TP, dan materi SMP Fase D.
// Format per kelas: "Materi~lanjutan kalimat TP", dipisah ";". Dua pertama = Ganjil.
const KUR={
'Pendidikan Agama Islam dan Budi Pekerti':['memahami Al-Qur’an dan Hadis, akidah, akhlak, fikih, dan sejarah peradaban Islam serta mengamalkannya dalam kehidupan.',
'Al-Qur’an: ilmu dan iman~membaca serta menjelaskan ayat tentang semangat menuntut ilmu;Asmaul Husna~meneladani makna Asmaul Husna;Salat berjamaah~mempraktikkan salat berjamaah;Daulah Umayyah~mengambil teladan dari sejarah Daulah Umayyah',
'Iman kepada kitab Allah~menjelaskan makna beriman kepada kitab Allah;Menjauhi minuman keras dan judi~menganalisis dampaknya dan cara menghindarinya;Sujud syukur, sahwi, tilawah~mempraktikkan ketiga sujud;Daulah Abbasiyah~menganalisis kemajuan ilmu pada masa Abbasiyah',
'Iman kepada hari akhir~menjelaskan hikmah beriman kepada hari akhir;Toleransi~menerapkan sikap toleran sesuai tuntunan;Penyembelihan, kurban, akikah~menjelaskan dan mensimulasikan tata caranya;Islam di Nusantara~menceritakan proses masuknya Islam dan teladannya'],
'Pendidikan Pancasila':['memahami Pancasila, UUD 1945, Bhinneka Tunggal Ika, dan NKRI serta menerapkannya sebagai warga negara.',
'Sejarah kelahiran Pancasila~menjelaskan proses perumusan Pancasila;Norma dan UUD 1945~menganalisis pentingnya norma dan aturan;Keberagaman~menghargai keberagaman di lingkungan;Wilayah NKRI~menjelaskan wilayah dan sikap menjaganya',
'Kedudukan Pancasila~menjelaskan Pancasila sebagai dasar negara;Peraturan perundang-undangan~menelaah tata urutan peraturan;Kebangkitan Nasional dan Sumpah Pemuda~mengambil nilai perjuangan persatuan;Gotong royong~merancang aksi gotong royong',
'Penerapan Pancasila~mengevaluasi penerapan nilai Pancasila;Hak dan kewajiban~menganalisis kasus hak dan kewajiban;Harmoni dalam keberagaman~menyusun solusi konflik keberagaman;Menjaga keutuhan NKRI~merancang partisipasi menjaga persatuan'],
'Bahasa Indonesia':['menyimak, membaca dan memirsa, berbicara dan mempresentasikan, serta menulis beragam teks untuk berbagai tujuan.',
'Teks deskripsi~menyusun teks deskripsi;Cerita fantasi~menganalisis dan menulis cerita fantasi;Teks prosedur~menulis dan memperagakan prosedur;Teks berita~menemukan unsur berita',
'Teks laporan hasil observasi~menyusun laporan observasi;Iklan, slogan, poster~membuat teks persuasif visual;Teks eksposisi~menyampaikan gagasan dengan argumen;Puisi~mengapresiasi dan menulis puisi',
'Laporan percobaan~menyusun laporan percobaan;Pidato persuasif~menulis dan menyampaikan pidato;Cerita pendek~menganalisis dan menulis cerpen;Teks tanggapan~menulis tanggapan kritis atas karya'],
'Matematika':['menggunakan bilangan, aljabar, pengukuran, geometri, serta analisis data dan peluang untuk memecahkan masalah.',
'Bilangan bulat dan pecahan~mengoperasikan bilangan dalam masalah nyata;Bentuk aljabar~menyederhanakan bentuk aljabar;Persamaan linear satu variabel~menyelesaikan persamaan dan pertidaksamaan;Perbandingan~memecahkan masalah perbandingan dan skala',
'Relasi dan fungsi~menyajikan relasi dan fungsi;Sistem persamaan linear dua variabel~menyelesaikan masalah dengan SPLDV;Teorema Pythagoras~menerapkan teorema Pythagoras;Statistika~menganalisis ukuran pemusatan data',
'Bilangan berpangkat~menggunakan sifat pangkat dan notasi ilmiah;Transformasi geometri~menentukan hasil transformasi;Kesebangunan dan bangun ruang~menghitung ukuran bangun sebangun dan volume;Peluang~menentukan peluang dan frekuensi harapan'],
'Ilmu Pengetahuan Alam':['memahami makhluk hidup, zat, energi dan perubahannya, serta bumi dan antariksa melalui keterampilan proses sains.',
'Pengukuran dan metode ilmiah~merancang penyelidikan sederhana;Zat dan perubahannya~membedakan sifat dan perubahan zat;Suhu dan kalor~menyelidiki perpindahan kalor;Ekologi~menganalisis interaksi dalam ekosistem',
'Sel dan sistem tubuh~menjelaskan kerja sistem organ;Usaha, energi, pesawat sederhana~menganalisis pemanfaatan pesawat sederhana;Getaran, gelombang, cahaya~menyelidiki sifat gelombang dan cahaya;Unsur, senyawa, campuran~mengelompokkan materi',
'Reproduksi~menjelaskan reproduksi makhluk hidup;Pewarisan sifat~memprediksi pewarisan sifat sederhana;Listrik dan magnet~merangkai dan menganalisis rangkaian;Bumi dan tata surya~menjelaskan fenomena akibat gerak benda langit'],
'Ilmu Pengetahuan Sosial':['memahami manusia, ruang, waktu, ekonomi, dan sosial budaya serta menyelidiki masalah di sekitarnya.',
'Keluarga dan lingkungan~mendeskripsikan sejarah dan lokasi tempat tinggal;Interaksi sosial~menganalisis bentuk interaksi;Kebutuhan dan kelangkaan~menentukan prioritas kebutuhan;Keberagaman alam Indonesia~menghubungkan kondisi alam dan kegiatan ekonomi',
'Kondisi geografis Indonesia~menganalisis pengaruhnya bagi masyarakat;Kemajemukan budaya~menghargai pluralitas;Nasionalisme~menjelaskan perlawanan terhadap kolonialisme;Perdagangan antardaerah~menganalisis pelaku dan manfaat perdagangan',
'Perubahan sosial budaya~menganalisis dampak globalisasi;Kemerdekaan~menjelaskan perjuangan mempertahankan kemerdekaan;Ekonomi kreatif~merancang gagasan usaha;Kerja sama antarnegara~menjelaskan peran Indonesia di ASEAN'],
'Bahasa Inggris':['berkomunikasi lisan, tulis, dan visual dalam bahasa Inggris pada konteks sehari-hari dan sekolah.',
'Self introduction~memperkenalkan diri dan orang lain;Daily activities~menceritakan kegiatan harian;Describing things~mendeskripsikan benda dan tempat;Simple instructions~memahami dan memberi instruksi',
'Past events (recount)~menceritakan pengalaman lampau;Invitation and message~menulis undangan dan pesan singkat;Comparison~membandingkan orang dan benda;Future plans~menyampaikan rencana',
'Narrative text~memahami dan menceritakan kembali cerita;Procedure text~menulis prosedur;Report text~menyusun laporan informatif;Expressing opinions~menyampaikan pendapat dan harapan'],
'PJOK':['mempraktikkan keterampilan gerak, menjaga kebugaran, dan menerapkan pola hidup sehat serta sportivitas.',
'Bola besar~mempraktikkan gerak dasar permainan bola besar;Atletik~melakukan jalan, lari, dan lompat;Kebugaran jasmani~melatih komponen kebugaran;Pubertas dan kesehatan~menjaga kesehatan pada masa remaja',
'Bola kecil~mempraktikkan permainan bola kecil;Senam lantai~merangkai gerak senam;Pencak silat~mempraktikkan jurus dasar;Gizi seimbang~menyusun kebiasaan makan sehat',
'Strategi permainan~menerapkan taktik permainan beregu;Aktivitas gerak berirama~menampilkan rangkaian gerak;Program latihan kebugaran~menyusun program latihan;Bahaya NAPZA~menjelaskan cara pencegahannya'],
'Informatika':['menerapkan berpikir komputasional, menggunakan perangkat dan internet, mengolah data, serta membuat program dengan memperhatikan dampak sosialnya.',
'Berpikir komputasional~memecahkan masalah secara sistematis;Teknologi informasi~mengelola dokumen dan mencari informasi;Sistem komputer~menjelaskan komponen komputer;Warga digital~menerapkan etika bermedia',
'Algoritma dan pemrograman blok~membuat program sederhana;Pengolahan data spreadsheet~mengolah data dengan fungsi;Jaringan dan internet~menjelaskan koneksi dan keamanan;Privasi data~melindungi data pribadi',
'Analisis dan visualisasi data~menyajikan temuan dari data;Pemrograman lanjutan~mengembangkan program interaktif;Keamanan digital~mengenali ancaman dan pencegahannya;Proyek lintas bidang~menghasilkan artefak komputasional'],
'Koding dan Kecerdasan Artifisial':['berpikir komputasional, memahami cara kerja dan etika kecerdasan artifisial, serta membuat solusi dengan koding.',
'Pengenalan KA~mengenali penerapan KA sehari-hari;Algoritma~menyusun algoritma;Pemrograman blok~membuat program dengan blok;Etika KA~menilai hasil KA secara kritis',
'Data untuk KA~menjelaskan peran dan bias data;Pemrograman dengan kondisi~memakai percabangan dan perulangan;KA generatif~menyusun perintah yang jelas;Keamanan data~melindungi data saat memakai KA',
'Model sederhana~melatih model klasifikasi sederhana;Proyek koding~merancang aplikasi sederhana;Dampak sosial KA~mendiskusikan dampaknya;Pengujian~mengevaluasi dan memperbaiki solusi'],
'Seni Musik':['mengalami, merefleksikan, dan menciptakan musik secara mandiri maupun berkelompok.',
'Unsur musik~mengidentifikasi irama, melodi, dan tempo;Teknik vokal~bernyanyi dengan teknik dasar;Musik daerah~menampilkan lagu daerah;Alat musik ritmis~memainkan pola irama',
'Tangga nada~membedakan tangga nada;Ansambel~bermain musik bersama;Alat musik melodis~memainkan melodi sederhana;Apresiasi musik~memberi ulasan karya',
'Harmoni~menyanyikan lagu dua suara;Aransemen~membuat aransemen sederhana;Cipta lagu~menciptakan lagu pendek;Pertunjukan musik~merancang dan menampilkan pertunjukan'],
'Seni Rupa':['mengamati, mengapresiasi, dan menciptakan karya rupa serta merefleksikannya.',
'Unsur rupa~menerapkan garis, bidang, dan warna;Gambar bentuk~menggambar benda dengan proporsi;Ragam hias~membuat ragam hias daerah;Kolase~membuat karya dari bahan sekitar',
'Perspektif~menggambar ruang;Ilustrasi~membuat ilustrasi cerita;Poster~merancang poster;Seni patung~membentuk karya tiga dimensi',
'Seni lukis~melukis dengan gagasan sendiri;Seni grafis~mencetak karya sederhana;Desain produk~merancang benda pakai;Pameran~mengelola pameran karya'],
'Prakarya':['mengamati, merancang, memproduksi, dan mengevaluasi produk kerajinan, rekayasa, budidaya, atau pengolahan.',
'Kerajinan serat alam~membuat kerajinan;Pengolahan buah dan sayur~mengolah minuman atau makanan;Budidaya sayuran~merawat tanaman;Rekayasa sederhana~membuat alat sederhana',
'Kerajinan limbah~mengubah limbah menjadi produk;Pengolahan serealia~membuat olahan pangan;Budidaya ikan~merancang budidaya;Rekayasa penjernih air~membuat penjernih air sederhana',
'Kerajinan fungsional~merancang produk bernilai jual;Pengolahan hasil ikan~membuat olahan ikan;Budidaya ternak kesayangan~menjelaskan perawatan;Rekayasa listrik sederhana~merakit alat dan mengevaluasinya']};
const TK=['7','8','9'];
const tingkat=()=>K().tk??(/^(IX|9)/i.test(D.cur)?'9':/^(VIII|8)/i.test(D.cur)?'8':'7');
const daftarKur=()=>(KUR[D.p.mapel]?.[1+TK.indexOf(tingkat())]??'').split(';').filter(Boolean).map(s=>s.split('~'));
const panelKur=()=>`<section><h2>Isi CP, TP, dan materi</h2><label>Mata pelajaran<select id="kmapel"><option value="">Pilih…</option>${Object.keys(KUR).map(m=>`<option ${m===D.p.mapel?'selected':''}>${m}</option>`).join('')}</select></label><label>Kelas<select id="ktk">${TK.map(t=>`<option ${t===tingkat()?'selected':''}>${t}</option>`).join('')}</select></label><div class="r"><button class="p" data-a="kur">Isi CP & TP semester ${D.p.sem}</button></div><p class="m">Draf untuk disesuaikan. CP di sini ringkasan; salin teks resmi dari Keputusan BSKAP 046/H/KR/2025 (Agama: BKPDM 020/2026).</p></section>`;
document.addEventListener('change',e=>{
 const s=e.target;
 if(s.id==='kmapel'&&s.value){D.p.mapel=s.value;save();draw()}
 if(s.id==='ktk'){K().tk=s.value;save();draw()}
});
document.addEventListener('click',e=>{
 if(!e.target.closest('[data-a=kur]'))return;
 const cp=KUR[D.p.mapel];if(!cp)return setTimeout(()=>say('Pilih mata pelajaran dulu.'));
 const k=K();
 if((k.cp||k.tp.some(t=>!t[0].startsWith('Contoh')))&&!confirm(`Ganti CP, TP, dan isi modul kelas ${D.cur}?`))return;
 const semua=daftarKur(),ambil=D.p.sem==='Genap'?semua.slice(2):semua.slice(0,2);
 k.cp='Ringkasan CP Fase D: pada akhir fase, murid mampu '+cp[0];
 k.tp=ambil.map(([m,t])=>[`Murid mampu ${t}.`,8,{materi:m,topik:m}]);
 sel=0;save();draw();setTimeout(()=>say(`${ambil.length} TP kelas ${tingkat()} terisi. Buka menu Modul untuk memilih materi pokok.`));
});
