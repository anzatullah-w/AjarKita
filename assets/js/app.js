const KEY='ajarkita1',$=s=>document.querySelector(s),E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- Data ---------- */
const hariIni=()=>new Date().toLocaleDateString('sv');
const awalData=()=>{const d=new Date(),ganjil=d.getMonth()>=6,y=d.getFullYear()-(ganjil?0:1);
 return{v:2,onb:false,p:{sekolah:'',guru:'',nip:'',kepsek:'',nipk:'',tahun:`${y}/${y+1}`,sem:ganjil?'Ganjil':'Genap',uh:2,kota:'',tglttd:''},kelas:{},cur:'',off:{},ab:{},cpBank:{}}};
const obj=o=>o&&typeof o==='object'&&!Array.isArray(o)?o:{};
const str=v=>typeof v==='string'||typeof v==='number'?String(v):'';
const num=(v,d,max=999)=>v===''||v==null||isNaN(+v)?d:Math.max(0,Math.min(max,+v));
const aman=k=>!['__proto__','constructor','prototype'].includes(k);
const ROMAWI=['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'];
const tebakTingkat=n=>{const a=String(n).trim().split(/[\s\-./]/)[0].toUpperCase(),i=ROMAWI.indexOf(a);return i>=0?i+1:(parseInt(a)||7)};

// Membaca data tersimpan / cadangan, termasuk dari versi lama (khusus Informatika)
function rapikan(s){
 const d=awalData(),p=obj(s.p),lama=!s.v;
 for(const k in d.p)if(p[k]!=null)d.p[k]=str(p[k]);
 for(const[id,x]of Object.entries(obj(s.kelas))){
  if(!aman(id)||id.includes('|'))continue;
  const c=obj(x),nama=str(c.nama)||id,tingkat=num(c.tingkat,tebakTingkat(nama),13);
  d.kelas[id]={nama,mapel:str(c.mapel||p.mapel)||'Informatika',tingkat,fase:FASE.includes(c.fase)?c.fase:faseDari(tingkat),
   jpw:num(c.jpw??p.jpw,2,60),menit:num(c.menit??p.menit,menitDari(tingkat),120),cp:str(c.cp),
   siswa:(Array.isArray(c.siswa)?c.siswa:[]).map(str).filter(Boolean),
   tp:(Array.isArray(c.tp)?c.tp:[]).map(t=>{const m={};for(const[k,v]of Object.entries(obj(t?.[2])))if(aman(k))m[k]=k==='dims'?(Array.isArray(v)?v:[]).map(n=>DIM_LAMA[n]||n).filter(n=>DIM.includes(n)):str(v);return[str(t?.[0]),num(t?.[1],4,99),m]})};
 }
 for(const[key,v]of Object.entries(obj(s.cpBank)))if(aman(key)&&str(v))d.cpBank[key]=str(v);
 for(const k of Object.values(d.kelas))if(k.cp.trim())d.cpBank[k.mapel+'|'+k.fase]??=k.cp;
 for(const[sem,w]of Object.entries(obj(s.off)))if(sem==='Ganjil'||sem==='Genap')d.off[sem]=Object.fromEntries(Object.entries(obj(w)).filter(([,v])=>v).map(([i])=>[i,true]));
 for(const[k,r]of Object.entries(obj(s.ab)))if(aman(k))d.ab[k]={j:str(r?.j),s:Object.fromEntries(Object.entries(obj(r?.s)).filter(([n,v])=>aman(n)&&['S','I','A'].includes(v)))};
 d.cur=d.kelas[s.cur]?s.cur:Object.keys(d.kelas)[0]||'';
 d.onb=(lama||!!s.onb)&&!!d.cur;
 return d;
}
let D=awalData();
try{const s=JSON.parse(localStorage.getItem(KEY));if(s)D=rapikan(s)}catch(e){console.error(e)}

let tab='home',tgl=hariIni(),sel=0;
const buka=new Set(['Identitas']);
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){say('Data tidak bisa disimpan di browser ini. Unduh cadangan di Pengaturan.')}};
let jeda;
const say=t=>{const m=$('#msg');m.textContent=t;m.classList.toggle('show',!!t);clearTimeout(jeda);if(t)jeda=setTimeout(()=>say(''),5000)};
const K=()=>D.kelas[D.cur];

/* ---------- Perhitungan ---------- */
const bulan=()=>D.p.sem==='Genap'?['Jan','Feb','Mar','Apr','Mei','Jun']:['Jul','Agu','Sep','Okt','Nov','Des'];
const off=()=>D.off[D.p.sem]??={};
function promes(){
 const t=K().tp,u=+D.p.uh||0,j=+K().jpw||0,b=[];
 t.forEach((x,i)=>{b.push(['TP '+(i+1),+x[1]]);if(u)b.push(['UH '+(i+1),u]);if(i+1===Math.ceil(t.length/2))b.push(['STS',j])});
 if(t.length)b.push(['SAS',j]);
 let w=0,sisa=j,lebih=0;
 const rows=b.map(([n,jp])=>{const c=Array(24).fill('');let r=jp;while(r>0){while(w<24&&off()[w])w++;if(w>=24||!(j>0)){lebih+=r;break}const a=Math.min(r,sisa);c[w]=a;r-=a;sisa-=a;if(!sisa){w++;sisa=j}}return[n,jp,c]});
 return{rows,lebih}
}
const total=()=>K().tp.reduce((s,x)=>s+ +x[1],0);
const mv=(x,key)=>x[2]?.[key]??(/^k\d$/.test(key)?kktp().find(f=>f[0]===key)[2]:bawaan(key));
const dims=x=>x[2]?.dims??rumpun(K().mapel).dim.map(i=>DIM[i]);
const kktp=()=>K().fase==='Fondasi'?
 [['k0','Belum muncul','Perlu pendampingan penuh.'],['k1','Mulai muncul','Muncul dengan bantuan guru.'],['k2','Berkembang','Muncul secara mandiri.'],['k3','Berkembang sangat baik','Konsisten dan dapat membantu teman.']]:
 [['k0','0-40: perlu bimbingan','Belum mencapai, remedial di seluruh bagian.'],['k1','41-65: cukup','Belum mencapai ketuntasan, remedial di bagian yang diperlukan.'],['k2','66-85: baik','Sudah mencapai ketuntasan, tidak perlu remedial.'],['k3','86-100: sangat baik','Sudah mencapai ketuntasan, diberi pengayaan.']];

/* ---------- Komponen tampilan ---------- */
const IKON={home:'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10',tp:'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01',ps:'M4 5h16v16H4zM4 10h16M8 3v4M16 3v4',md:'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7',ab:'M9 11a4 4 0 100-8 4 4 0 000 8zM2 21a7 7 0 0114 0M16 11l2 2 4-4',set:'M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4'};
const ikon=n=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IKON[n]}"/></svg>`;
const inp=(label,attr,val,extra='')=>`<label>${label}<input ${attr} value="${E(val)}" ${extra}></label>`;
const pilih=(label,attr,opts,val)=>`<label>${label}<select ${attr}>${opts.map(([v,l])=>`<option value="${E(v)}" ${String(v)===String(val)?'selected':''}>${E(l)}</option>`).join('')}</select></label>`;
// Daftar pilihan penuh; "Lainnya" memunculkan kotak ketik
const LAIN='__lain__';
const mapelField=(attr,attrLain,val)=>{const lain=!!val&&!MAPEL.includes(val);
 return `<label>Mata pelajaran<select ${attr} data-mapel><option value="" disabled ${val?'':'selected'}>Pilih mata pelajaran…</option>${Object.entries(KELOMPOK_MAPEL).map(([g,l])=>`<optgroup label="${E(g)}">${l.map(m=>`<option ${m===val?'selected':''}>${E(m)}</option>`).join('')}</optgroup>`).join('')}<option value="${LAIN}" ${lain?'selected':''}>Mapel lain (ketik sendiri)</option></select></label>
 <input class="lain" ${attrLain} value="${E(lain?val:'')}" placeholder="Tulis nama mata pelajaran" aria-label="Nama mata pelajaran lain" ${lain?'':'hidden'}>`};
/* CP tersimpan per mapel + fase, dipakai ulang oleh kelas lain */
const kunciCp=k=>k.mapel+'|'+k.fase;
const agama=k=>/agama/i.test(k.mapel);
// CP Agama di 046/2025 sudah diubah (020/2026), jadi tidak diisikan otomatis
const cpUntuk=k=>D.cpBank[kunciCp(k)]||(agama(k)?'':CP_RESMI[kunciCp(k)]||'');
const faseAda=k=>FASE.filter(f=>CP_RESMI[k.mapel+'|'+f]);
function infoCp(k){
 const resmi=CP_RESMI[kunciCp(k)],m=`${E(k.mapel)} Fase ${k.fase}`;
 if(resmi&&agama(k))return `CP ${m} dari 046/H/KR/2025 <b class="bad">sudah diubah oleh Keputusan 020/2026</b>. Sebaiknya tempel CP terbaru.`;
 if(resmi)return k.cp===resmi?`CP resmi ${m}, dari Keputusan 046/H/KR/2025.`:k.cp.trim()?`Teks ini berbeda dari CP resmi ${m}.`:`CP resmi ${m} tersedia.`;
 const ada=faseAda(k);
 return ada.length?`CP ${E(k.mapel)} hanya ada untuk Fase ${ada.join(', ')}. Periksa tingkat kelas di Pengaturan.`:`CP ${m} tidak ada dalam Keputusan 046/H/KR/2025. Tempel dari dokumen yang berlaku di sekolah Anda.`;
}
const formKelas=(t=7)=>`<div class="dua">${pilih('Tingkat','id="f-tingkat"',TINGKAT,t)}${inp('Nama kelas / rombel','id="f-nama"','','placeholder="Contoh: VII-A" autocomplete="off"')}</div>
 ${mapelField('id="f-mapel"','id="f-mapel-lain"','')}
 ${inp('JP per minggu','id="f-jpw" type="number" min="1" max="60"',2)}`;
const kosong=(teks,ke,label)=>`<section class="kosong"><p>${teks}</p><button class="p" data-t="${ke}">${label}</button></section>`;
const dlBtn=()=>`<div class="r"><button class="p" data-a="word">Unduh perangkat (Word)</button><button data-a="xls">Unduh Promes (Excel)</button></div>`;

/* ---------- Halaman ---------- */
const HAL={
home(){
 const k=K(),p=D.p,mgg=24-Object.values(off()).filter(Boolean).length,butuh=promes().rows.reduce((s,r)=>s+r[1],0),ada=mgg*k.jpw,rec=D.ab[D.cur+'|'+hariIni()];
 const stat=(n,l,ke)=>`<button class="stat" data-t="${ke}"><b>${n}</b><span>${l}</span></button>`;
 const cek=[[p.sekolah&&p.guru,'Lengkapi identitas sekolah dan guru','set'],[k.cp.trim(),'Tempel Capaian Pembelajaran','tp'],[k.tp.length,'Tulis Tujuan Pembelajaran','tp'],[k.siswa.length,'Masukkan daftar murid','set'],[k.tp.some(x=>Object.keys(x[2]||{}).length),'Susun modul ajar pertama','md']];
 return `<section class="hero"><p>Halo${p.guru?', '+E(p.guru):''}</p><h2>${E(k.mapel)}</h2><p>Kelas ${E(k.nama)}, Fase ${k.fase}, ${k.jpw} JP per minggu</p></section>
 <div class="stats">${stat(k.tp.length,'Tujuan Pembelajaran','tp')+stat(`${butuh}/${ada}`,'JP terpakai / tersedia','ps')+stat(k.siswa.length,'Murid','set')+stat(rec?'Sudah':'Belum','Absen hari ini','ab')}</div>
 <section><h2>Kesiapan perangkat ajar</h2><ul class="cek">${cek.map(([ok,l,ke])=>`<li class="${ok?'ok':''}"><button data-t="${ke}"><i>${ok?'✓':''}</i>${l}</button></li>`).join('')}</ul></section>`},

tp(){const k=K();return `<section><h2>Capaian Pembelajaran (Fase ${k.fase})</h2><p class="m">${infoCp(k)}</p>${CP_RESMI[kunciCp(k)]&&CP_RESMI[kunciCp(k)]!==k.cp?'<div class="r"><button data-a="pakaicp">Pakai CP resmi</button></div>':''}<textarea rows="10" data-cp aria-label="Capaian Pembelajaran" placeholder="Tempel CP resmi di sini">${E(k.cp)}</textarea></section>
 <section><h2>Tujuan Pembelajaran dan Prota</h2>${k.tp.map((x,i)=>`<div class="tp"><label>TP ${i+1}<textarea rows="2" data-tp="${i}" placeholder="Contoh: Murid mampu ...">${E(x[0])}</textarea></label><div class="jp"><label>JP<input type="number" min="1" max="99" data-jp="${i}" value="${E(x[1])}" aria-label="JP untuk TP ${i+1}"></label><button class="hapus" data-a="del" data-i="${i}">Hapus TP ${i+1}</button></div></div>`).join('')||'<p class="m">Belum ada TP.</p>'}
 <p><b>Total prota semester ini: <span id="tot">${total()}</span> JP</b> (belum termasuk asesmen)</p><div class="r"><button class="p" data-a="add">Tambah TP</button><button data-a="copy">Salin ke kelas paralel</button></div></section>`},

ps(){const k=K();if(!k.tp.length)return kosong('Promes disusun otomatis dari daftar TP.','tp','Tulis TP dulu');
 const{rows,lebih}=promes();
 return `<section><h2>Program semester ${E(D.p.sem)}</h2><p class="m">${k.jpw} JP per minggu. Ketuk nomor minggu untuk menandai libur atau tidak efektif.</p><div class="sc"><table><tr><th rowspan="2">Kegiatan</th><th rowspan="2">JP</th>${bulan().map(m=>`<th colspan="4">${m}</th>`).join('')}</tr><tr>${Array.from({length:24},(_,i)=>`<th class="${off()[i]?'off':''}"><button data-a="wk" data-i="${i}" aria-pressed="${!!off()[i]}" aria-label="${bulan()[i/4|0]} minggu ${i%4+1}">${i%4+1}</button></th>`).join('')}</tr>${rows.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td>${r[2].map((c,i)=>`<td class="${c?'f':off()[i]?'off':''}">${c}</td>`).join('')}</tr>`).join('')}</table></div>${lebih?`<p class="bad">${lebih} JP tidak muat. Kurangi JP atau cek minggu libur.</p>`:''}${dlBtn()}</section>`},

md(){const k=K();if(!k.tp.length)return kosong('Modul ajar dibuat per Tujuan Pembelajaran.','tp','Tulis TP dulu');
 if(!k.tp[sel])sel=0;const x=k.tp[sel];
 const kolom=([key,label])=>{const o=opsi(x,key);return `<div class="kolom"><label>${label}<textarea rows="2" data-m="${key}">${E(mv(x,key))}</textarea></label>${o.length?`<select class="saran" data-o="${key}" aria-label="Saran untuk ${label}"><option value="">Pilih saran isian…</option>${o.map((v,i)=>`<option value="${i}">${E(v.length>70?v.slice(0,70)+'…':v)}</option>`).join('')}</select>`:''}</div>`};
 const grup=(g,isi)=>`<details data-g="${g}" ${buka.has(g)?'open':''}><summary>${g}</summary>${isi}</details>`;
 return `<section><h2>Modul ajar</h2>${pilih('Tujuan Pembelajaran','id="stp"',k.tp.map((y,i)=>[i,`TP ${i+1}: ${y[0]||'(belum ditulis)'}`]),sel)}<p class="m">${E(x[1])} JP x ${k.menit} menit. Isian otomatis hanyalah draf, periksa dan sesuaikan.</p>
 ${pakaiBank()?pilih('Materi Informatika','id="bank"',[[-1,'Sesuai teks TP'],...BANK.map((b,i)=>[i,b[0]])],cariBank(x)):''}
 <div class="r"><button class="p" data-a="auto">Isi otomatis untuk ${E(k.mapel)}</button></div>
 <p class="judul">Dimensi Profil Lulusan</p><div class="chips">${DIM.map(d=>`<label><input type="checkbox" data-d value="${d}" ${dims(x).includes(d)?'checked':''}><span>${d}</span></label>`).join('')}</div></section>
 <section>${[...new Set(MA.map(f=>f[2]))].map(g=>grup(g,MA.filter(f=>f[2]===g).map(kolom).join(''))).join('')}${grup('KKTP',kktp().map(kolom).join(''))}
 <div class="r"><button class="p" data-a="rpm">Unduh RPM TP ini</button><button data-a="rpmall">Unduh RPM semua TP</button></div></section>`},

ab(){const k=K();if(!k.siswa.length)return kosong('Daftar murid kelas ini masih kosong.','set','Masukkan daftar murid');
 const a=D.ab[D.cur+'|'+tgl]||{s:{},j:''},n=c=>k.siswa.filter(s=>a.s[s]===c).length;
 return `<section><h2>Absen dan jurnal</h2><input type="date" id="tgl" value="${tgl}" aria-label="Tanggal"><p class="m">Semua dianggap hadir. Ketuk nama untuk Sakit, Izin, lalu Alpa.</p><div class="g">${k.siswa.map(s=>`<button data-a="ab" data-n="${E(s)}" class="${a.s[s]||''}">${E(s)}<b>${a.s[s]||'H'}</b></button>`).join('')}</div><p><b>Hadir ${k.siswa.filter(s=>!a.s[s]).length}</b>, sakit ${n('S')}, izin ${n('I')}, alpa ${n('A')}</p><label>Jurnal mengajar<textarea rows="3" id="jur">${E(a.j)}</textarea></label><div class="r"><button class="p" data-a="simpan">Simpan absen & jurnal</button><button data-a="rekap">Unduh rekap Excel</button></div></section>`},

set(){const k=K(),p=D.p,f=(key,l,ph='')=>inp(l,`data-p="${key}"`,p[key],`placeholder="${ph}"`),c=(key,l,extra='')=>inp(l,`data-c="${key}"`,k[key],extra);
 return `<section><h2>Kelas yang sedang dipilih</h2><div class="dua">${pilih('Tingkat','data-c="tingkat"',TINGKAT,k.tingkat)}${pilih('Fase','data-c="fase"',FASE.map(v=>[v,v]),k.fase)}</div>${c('nama','Nama kelas / rombel')}${mapelField('data-c="mapel"','data-c="mapel"',k.mapel)}<div class="dua">${c('jpw','JP per minggu','type="number" min="1" max="60"')}${c('menit','Menit per JP','type="number" min="10" max="120"')}</div>
 <label>Daftar murid, satu nama per baris (bisa ditempel dari Excel)<textarea rows="8" data-sw>${E(k.siswa.join('\n'))}</textarea></label><div class="r"><button class="hapus" data-a="hapuskelas">Hapus kelas ini</button></div></section>
 <section><h2>Tambah kelas atau mata pelajaran</h2><p class="m">Guru kelas cukup menambah satu entri untuk tiap mata pelajaran.</p>${formKelas(k.tingkat)}<div class="r"><button class="p" data-a="kelas">Tambah kelas</button></div></section>
 <section><h2>Identitas sekolah dan guru</h2>${f('sekolah','Sekolah')+f('guru','Nama guru')+f('nip','NIP guru')+f('kepsek','Kepala sekolah')+f('nipk','NIP kepala sekolah')}<div class="dua">${f('tahun','Tahun ajaran')}${pilih('Semester','data-p="sem"',[['Ganjil','Ganjil'],['Genap','Genap']],p.sem)}</div><div class="dua">${f('kota','Kota (tanda tangan)')}${f('tglttd','Tanggal tanda tangan')}</div>${inp('JP per ulangan harian (0 = tanpa)','data-p="uh" type="number" min="0" max="20"',p.uh)}</section>
 <section><h2>Cadangan data</h2><p class="m">Data hanya tersimpan di browser ini. Simpan cadangan secara berkala, atau untuk pindah perangkat.</p><div class="r"><button data-a="backup">Unduh cadangan</button><button data-a="restore">Pulihkan dari cadangan</button></div></section>`}
};

const onboarding=()=>`<section class="hero"><h2>Selamat datang di AjarKita</h2><p>Perangkat ajar untuk semua guru, dari PAUD sampai SMA/SMK.</p></section>
 <section><h2>Atur kelas pertama Anda</h2>${inp('Nama guru','data-p="guru"',D.p.guru,'autocomplete="name"')}${inp('Sekolah','data-p="sekolah"',D.p.sekolah)}${formKelas()}<p class="m">Semua bisa diubah nanti di Pengaturan.</p><div class="r"><button class="p" data-a="mulai">Mulai</button><button data-a="restore">Saya punya cadangan</button></div></section>`;

const NAV=[['home','Beranda'],['tp','TP & Prota'],['ps','Promes'],['md','Modul'],['ab','Absen']];
function kepala(){const p=D.p;$('#sub').textContent=D.onb?`${p.sekolah||'Sekolah belum diisi'}, ${p.sem} ${p.tahun}`:'Perangkat ajar guru'}
function draw(){
 document.body.classList.toggle('baru',!D.onb);
 kepala();
 $('#kls').innerHTML=D.onb?Object.entries(D.kelas).map(([id,k])=>`<button data-k="${E(id)}" class="${id===D.cur?'on':''}" aria-pressed="${id===D.cur}"><b>${E(k.nama)}</b>${E(k.mapel)}</button>`).join('')+'<button class="plus" data-a="baru">+ Kelas</button>':'';
 $('nav').innerHTML=D.onb?NAV.map(([i,l])=>`<button data-t="${i}" class="${i===tab?'on':''}">${ikon(i)}<span>${l}</span></button>`).join(''):'';
 $('#gear').hidden=!D.onb;$('#gear').classList.toggle('on',tab==='set');
 $('#v').innerHTML=D.onb?HAL[tab]():onboarding();
}

/* ---------- Aksi ---------- */
function tambahKelas(){
 const nama=$('#f-nama').value.trim().replace(/\|/g,'-'),pm=$('#f-mapel').value,mapel=(pm===LAIN?$('#f-mapel-lain').value:pm).trim().replace(/\|/g,'-'),tingkat=+$('#f-tingkat').value;
 if(!nama||!mapel){say('Isi nama kelas dan mata pelajaran.');return false}
 if(Object.values(D.kelas).some(k=>k.nama.toLowerCase()===nama.toLowerCase()&&k.mapel.toLowerCase()===mapel.toLowerCase())){say('Kelas dengan mata pelajaran itu sudah ada.');return false}
 let id=`${nama} · ${mapel}`;while(D.kelas[id]||!aman(id)||Object.keys(D.ab).some(k=>k.startsWith(id+'|')))id+=' *';
 const kembar=Object.values(D.kelas).find(k=>k.nama.toLowerCase()===nama.toLowerCase()&&k.siswa.length);
 D.kelas[id]={nama,mapel,tingkat,fase:faseDari(tingkat),jpw:num($('#f-jpw').value,2,60),menit:menitDari(tingkat),cp:'',tp:[],siswa:kembar?[...kembar.siswa]:[]};
 D.kelas[id].cp=cpUntuk(D.kelas[id]);
 D.cur=id;sel=0;return true;
}
const namaFile=s=>s.replace(/[\\/:*?"<>|·]+/g,'-').replace(/\s+/g,'_');
function kirim(filename,blob){const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),5000);say('File diunduh: '+filename)}
const kop=()=>{const p=D.p,k=K();return[p.sekolah,`${k.mapel} | Kelas ${k.nama} | Fase ${k.fase}`,`Semester ${p.sem} ${p.tahun}`]};
const aoa=()=>[['Kegiatan','JP',...bulan().flatMap(m=>[1,2,3,4].map(i=>m+' '+i))],...promes().rows.map(r=>[r[0],r[1],...r[2]])];
async function word(mode){
 const W=docx,p=D.p,k=K(),P=(t,b,c)=>new W.Paragraph({alignment:c?'center':'left',children:[new W.TextRun({text:String(t),bold:b})]});
 // Lebar kolom dalam twip; 13958 = lebar isi A4 mendatar
 const T=(r,w)=>new W.Table({width:{size:13958,type:'dxa'},columnWidths:w,rows:r.map(x=>new W.TableRow({children:x.map((c,i)=>new W.TableCell({width:{size:w[i],type:'dxa'},children:String(c).split('\n').map(t=>P(t))}))}))});
 const awal={properties:{page:{size:{width:12242,height:18711,orientation:'landscape'}}},children:[...kop().map(t=>P(t,true,true)),P(''),P('Capaian Pembelajaran',true),...(k.cp||'-').split('\n').map(t=>P(t)),P('Tujuan Pembelajaran dan Program Tahunan',true),T([['No','Tujuan Pembelajaran','JP'],...k.tp.map((x,i)=>[i+1,x[0],x[1]])],[700,12358,900]),P(''),P('Program Semester',true),T(aoa().map((r,i)=>i?r:r.map(c=>c.replace(' ','\n'))),[2462,544,...Array(24).fill(456)])]};
 const sections=mode==='rpm'?[bagianRpm(sel)]:mode==='rpmall'?k.tp.map((_,i)=>bagianRpm(i)):[awal,...k.tp.map((_,i)=>bagianRpm(i))];
 const doc=new W.Document({styles:{default:{document:{run:{size:16}}}},sections});
 const dasar=`${k.nama}_${k.mapel}`;
 const nama=mode==='rpm'?`RPM_${dasar}_TP${sel+1}`:mode==='rpmall'?`RPM_${dasar}_semua_TP`:`Perangkat_${dasar}_${p.sem}`;
 kirim(namaFile(nama)+'.docx',await W.Packer.toBlob(doc))
}
function rekap(){
 const k=K(),rec=Object.entries(D.ab).filter(([x])=>x.startsWith(D.cur+'|')).sort(),tg=rec.map(([x])=>x.split('|').pop());
 kirim(namaFile(`Rekap_${k.nama}_${k.mapel}`)+'.xlsx',buatXlsx([['Absen',[...kop().map(x=>[x]),[],['Nama',...tg,'Hadir','Sakit','Izin','Alpa'],...k.siswa.map(s=>{const h=rec.map(([,r])=>r.s[s]||'H');return[s,...h,...['H','S','I','A'].map(c=>h.filter(v=>v===c).length)]})]],['Jurnal',[['Tanggal','Jurnal'],...rec.map(([,r],i)=>[tg[i],r.j])]]]))
}

const isiCpKosong=()=>Object.values(D.kelas).forEach(k=>{if(!k.cp.trim())k.cp=cpUntuk(k)});

document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;say('');
 const{t,a,i,n,k:kls}=b.dataset,k=K(),key=D.cur+'|'+tgl;
 if(t){tab=t;draw();return scrollTo(0,0)}
 if(kls){D.cur=kls;sel=0;save();return draw()}
 if(a==='restore')return $('#berkas').click();
 if(a==='backup')return kirim(`Cadangan_AjarKita_${hariIni()}.json`,new Blob([JSON.stringify(D)],{type:'application/json'}));
 if(a==='baru'){tab='set';draw();return $('#f-nama').scrollIntoView({block:'center'})}
 if(a==='mulai'){if(!tambahKelas())return;D.onb=true;tab='home'}
 if(a==='kelas'){if(!tambahKelas())return;tab='tp';scrollTo(0,0);say('Kelas ditambahkan. Lanjutkan dengan CP dan TP.')}
 if(a==='hapuskelas'){if(!confirm(`Hapus kelas ${k.nama} (${k.mapel}) beserta TP, modul, absen, dan jurnalnya?`))return;delete D.kelas[D.cur];for(const x of Object.keys(D.ab))if(x.startsWith(D.cur+'|'))delete D.ab[x];D.cur=Object.keys(D.kelas)[0]||'';if(!D.cur)D.onb=false;sel=0;tab='home'}
 if(a==='pakaicp'){if(k.cp.trim()&&!confirm('Ganti CP kelas ini dengan CP resmi?'))return;k.cp=CP_RESMI[kunciCp(k)];if(k.cp)D.cpBank[kunciCp(k)]=k.cp}
 if(a==='add')k.tp.push(['',4,{}]);
 if(a==='del'){if(!confirm(`Hapus TP ${+i+1} beserta modul ajarnya?`))return;k.tp.splice(i,1)}
 if(a==='copy'){
  if(!k.tp.length)return say('Belum ada TP untuk disalin.');
  let c=0;for(const[id,x]of Object.entries(D.kelas))if(id!==D.cur&&x.mapel===k.mapel&&x.fase===k.fase&&!x.tp.some(y=>!y[0].startsWith('Contoh'))){x.cp=k.cp;x.tp=JSON.parse(JSON.stringify(k.tp));c++}
  say(c?`CP dan TP disalin ke ${c} kelas.`:'Tidak ada kelas paralel (mapel dan fase sama) yang masih kosong.')}
 if(a==='wk')off()[i]=!off()[i];
 if(a==='auto'){const x=k.tp[sel],m=x[2]??={};let c=0;for(const[f,v]of Object.entries(isiOtomatis(x)))if(!m[f]){m[f]=v;c++}say(c?`${c} kolom terisi. Periksa dan sesuaikan sebelum diunduh.`:'Semua kolom sudah berisi, tidak ada yang ditimpa.')}
 if(a==='ab'){const r=D.ab[key]??={s:{},j:''},nx={undefined:'S',S:'I',I:'A'}[r.s[n]];nx?r.s[n]=nx:delete r.s[n]}
 if(a==='simpan'){(D.ab[key]??={s:{},j:''}).j=$('#jur').value;say('Absen dan jurnal tersimpan.')}
 if(['word','rpm','rpmall'].includes(a))return word(a).catch(e=>{console.error(e);say('File Word gagal dibuat: '+e.message)});
 if(a==='xls')return kirim(namaFile(`Promes_${k.nama}_${k.mapel}`)+'.xlsx',buatXlsx([['Promes',[...kop().map(x=>[x]),[],...aoa()]]]));
 if(a==='rekap')return rekap();
 save();draw()
});

document.addEventListener('input',e=>{
 const x=e.target,d=x.dataset,v=x.value,k=K();
 if(d.p)D.p[d.p]=v;
 else if(!D.onb)return;
 else if('d'in d)(k.tp[sel][2]??={}).dims=[...document.querySelectorAll('[data-d]:checked')].map(c=>c.value);
 else if('mapel'in d&&d.c)return;
 else if(d.c==='nama'||d.c==='mapel'){if(!v.trim()||v===LAIN)return;k[d.c]=v.trim().replace(/\|/g,'-')}
 else if(d.c==='jpw'||d.c==='menit'){if(!v)return;k[d.c]=num(v,k[d.c],120)}
 else if('cp'in d){k.cp=v;if(v.trim())D.cpBank[kunciCp(k)]=v}
 else if(d.m)(k.tp[sel][2]??={})[d.m]=v;
 else if(d.tp)k.tp[d.tp][0]=v;
 else if(d.jp)k.tp[d.jp][1]=num(v,0,99);
 else if('sw'in d)k.siswa=[...new Set(v.split('\n').map(s=>s.split('\t')[0].trim()).filter(Boolean))];
 else if(x.id==='jur')(D.ab[D.cur+'|'+tgl]??={s:{},j:''}).j=v;
 else return;
 save();
 if(d.p)kepala();
 if(d.jp)$('#tot').textContent=total()
});

document.addEventListener('change',e=>{
 const s=e.target,k=K(),d=s.dataset;
 if(s.id==='berkas')return pulihkan(s);
 if('mapel'in d){
  const t=s.closest('label').nextElementSibling,lain=s.value===LAIN;t.hidden=!lain;
  if(lain)return t.focus();
  if(!d.c)return;
  // Ganti mapel kelas yang ada: CP mapel lama tidak dibawa
  k.mapel=s.value;k.cp=cpUntuk(k);save();draw();return say('Mapel diganti. Periksa TP, karena TP lama masih tersimpan.')
 }
 if(s.id==='f-tingkat'||s.id==='f-mapel-lain')return;
 if(!k)return;
 if(s.id==='stp')sel=+s.value;
 else if(s.id==='tgl')tgl=s.value||tgl;
 else if(s.id==='bank')(k.tp[sel][2]??={}).bank=s.value;
 else if(d.c==='tingkat'){k.tingkat=+s.value;k.fase=faseDari(s.value);k.menit=menitDari(s.value);k.cp=cpUntuk(k)}
 else if(d.c==='fase'){k.fase=s.value;k.cp=cpUntuk(k)}
 else if(d.c==='nama'||d.c==='mapel'){if(d.c==='mapel')k.cp=cpUntuk(k);save();return setTimeout(draw,200)}
 else if(d.o){
  if(!s.value)return;
  const x=k.tp[sel],key=d.o,list=/^k\d$/.test(key)?[]:opsi(x,key),val=list[s.value],t=$(`[data-m="${key}"]`),lama=t.value.trim();
  // Teks buatan guru tidak ditimpa; pilihan ditambahkan di bawahnya
  if(!lama.includes(val))t.value=!lama||list.includes(lama)||x[2]?.[key]===undefined?val:lama+'\n'+val;
  (x[2]??={})[key]=t.value;s.value='';return save();
 }
 else return;
 save();draw()
});
// Ingat bagian modul yang sedang terbuka
document.addEventListener('toggle',e=>{const g=e.target.dataset?.g;if(g)e.target.open?buka.add(g):buka.delete(g)},true);

async function pulihkan(input){
 const f=input.files[0];input.value='';if(!f)return;
 try{
  const d=rapikan(JSON.parse(await f.text()));
  if(!d.cur)throw new Error('kosong');
  if(D.onb&&!confirm('Semua data di perangkat ini akan diganti dengan isi cadangan. Lanjutkan?'))return;
  d.onb=true;D=d;isiCpKosong();sel=0;tab='home';save();draw();say('Data berhasil dipulihkan.');
 }catch(e){say('File ini bukan cadangan AjarKita yang valid.')}
}
isiCpKosong();
draw();
