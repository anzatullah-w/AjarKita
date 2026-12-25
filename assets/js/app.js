const KEY='ajarkita1',$=s=>document.querySelector(s),E=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let D={p:{sekolah:'SMP Negeri 1 Baubau',guru:'',nip:'',kepsek:'',nipk:'',mapel:'Informatika',tahun:'2026/2027',sem:'Genap',menit:40,jpw:2,uh:2,kota:'Baubau',tglttd:'Juli 2026'},kelas:{},cur:'IX-1',off:{},ab:{}};
try{const s=JSON.parse(localStorage.getItem(KEY));if(s)D={...D,...s,p:{...D.p,...s.p}}}catch(e){}
if(!Object.keys(D.kelas).length)['IX-1','IX-2','IX-3'].forEach((n,i)=>D.kelas[n]={cp:'',tp:i?[]:[['Contoh: Mengolah data dengan fungsi dan formula logika',8],['Contoh: Memvisualisasikan data dalam diagram',8]],siswa:Array.from({length:12},(_,j)=>'Siswa '+(j+1))});
if(!D.kelas[D.cur])D.cur=Object.keys(D.kelas)[0];
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){say('Data tidak bisa disimpan di browser ini.')}};
const say=t=>$('#msg').textContent=t,K=()=>D.kelas[D.cur];
let tab='tp',tgl=new Date().toLocaleDateString('sv');
const bulan=()=>D.p.sem==='Genap'?['Jan','Feb','Mar','Apr','Mei','Jun']:['Jul','Agu','Sep','Okt','Nov','Des'];
const off=()=>D.off[D.p.sem]??={};
function promes(){
 const t=K().tp,u=+D.p.uh,b=[];
 t.forEach((x,i)=>{b.push(['TP '+(i+1),+x[1]]);if(u)b.push(['UH '+(i+1),u]);if(i+1===Math.ceil(t.length/2))b.push(['STS',+D.p.jpw])});
 if(t.length)b.push(['SAS',+D.p.jpw]);
 let w=0,sisa=+D.p.jpw,lebih=0;
 const rows=b.map(([n,jp])=>{const c=Array(24).fill('');let r=jp;while(r>0){while(w<24&&off()[w])w++;if(w>=24||!(D.p.jpw>0)){lebih+=r;break}const a=Math.min(r,sisa);c[w]=a;r-=a;sisa-=a;if(!sisa){w++;sisa=+D.p.jpw}}return[n,jp,c]});
 return{rows,lebih}
}
let sel=0;
const MA=[['ke','Pertemuan ke-','1'],['waktu','Alokasi waktu',()=>`${D.p.jpw} x ${D.p.menit} Menit`],['materi','Materi pokok',''],['tema','Tema integrasi',''],['awalan','Pengetahuan awal',''],['lintas','Lintas disiplin ilmu',''],['indikator','Indikator TP',''],['topik','Topik pembelajaran',''],['praktik','Praktik pedagogis','Pembelajaran berbasis proyek, diskusi, dan praktik.'],['mitra','Kemitraan pembelajaran','Tutor sebaya dalam kelompok.'],['lingkungan','Lingkungan pembelajaran',x=>'Ruang kelas / laboratorium komputer. Media: '+(x[2]?.media??'komputer/laptop, proyektor, LKPD')],['awal','Awal (berkesadaran)','Salam, presensi, apersepsi, pertanyaan pemantik, penyampaian tujuan.'],['paham','Inti: memahami','Murid mengamati contoh dan berdiskusi untuk memahami konsep.'],['aplik','Inti: mengaplikasi','Murid berkelompok mengerjakan tugas nyata dan mempresentasikan hasilnya.'],['refl','Merefleksi','Murid menuliskan apa yang dipahami, kesulitan, dan tindak lanjutnya.'],['tutup','Penutup','Menyimpulkan bersama, umpan balik, informasi pertemuan berikutnya.'],['ases','Asesmen (sikap / proses)','Tanya jawab dan observasi diskusi.'],['terampil','Asesmen keterampilan / performa','Unjuk kerja dan produk LKPD.'],['tahu','Asesmen pengetahuan','Tes formatif di akhir pembelajaran.'],['l1','Lampiran 1: rubrik penilaian',''],['l2','Lampiran 2: materi ringkas murid',''],['l3','Lampiran 3: LKPD dan panduan jawaban',''],['l4','Lampiran 4: soal formatif HOTS','']];
const KK=[['k0','0-40: perlu bimbingan','Belum mencapai, remedial di seluruh bagian.'],['k1','41-65: cukup','Belum mencapai ketuntasan, remedial di bagian yang diperlukan.'],['k2','66-85: baik','Sudah mencapai ketuntasan, tidak perlu remedial.'],['k3','86-100: sangat baik','Sudah mencapai ketuntasan, diberi pengayaan.']];
const mv=(x,f)=>x[2]?.[f[0]]??(typeof f[2]==='function'?f[2](x):f[2]);
const area=(x,f)=>`<label>${f[1]}</label>${pilihBox(x,f[0])}<textarea rows="2" aria-label="${f[1]}" data-m="${f[0]}">${E(mv(x,f))}</textarea>`;
const aoa=()=>[['Kegiatan','JP',...bulan().flatMap(m=>[1,2,3,4].map(i=>m+' '+i))],...promes().rows.map(r=>[r[0],r[1],...r[2]])];
const kop=()=>{const p=D.p;return[p.sekolah,`${p.mapel} | Kelas ${D.cur} | Fase D`,`Semester ${p.sem} ${p.tahun}`]};
const dlBtn=()=>`<div class="r"><button class="p" data-a="word">Unduh Word</button><button data-a="xls">Unduh Excel</button></div>`;
const kepala=()=>$('#sub').textContent=`${D.p.sekolah}, ${D.p.mapel}, semester ${D.p.sem} ${D.p.tahun}`;
const total=()=>K().tp.reduce((s,x)=>s+ +x[1],0);
const fld=(k,l)=>`<label>${l}<input data-p="${k}" value="${E(D.p[k])}"></label>`;
function draw(){
 const k=K(),p=D.p;
 kepala();
 $('#kls').innerHTML=Object.keys(D.kelas).map(n=>`<option ${n===D.cur?'selected':''}>${E(n)}</option>`).join('');
 $('nav').innerHTML=[['tp','TP & Prota'],['ps','Promes'],['md','Modul'],['ab','Absen'],['set','Pengaturan']].map(([i,l])=>`<button data-t="${i}" class="${i===tab?'on':''}">${l}</button>`).join('');
 let h='';
 if(tab==='tp')h=`<section><h2>Capaian Pembelajaran</h2><textarea rows="4" data-cp placeholder="Tempel CP Fase D resmi di sini">${E(k.cp)}</textarea></section>
 <section><h2>Tujuan Pembelajaran</h2>${k.tp.map((x,i)=>`<label>TP ${i+1}<textarea rows="2" data-tp="${i}">${E(x[0])}</textarea></label><div class="r"><input type="number" min="1" data-jp="${i}" value="${E(x[1])}" aria-label="JP TP ${i+1}"><button data-a="del" data-i="${i}">Hapus TP ${i+1}</button></div>`).join('')}
 <p><b>Total prota semester ini: <span id="tot">${total()}</span> JP</b> (belum termasuk asesmen)</p><div class="r"><button class="p" data-a="add">Tambah TP</button><button data-a="copy">Salin CP & TP ke semua kelas</button></div></section>`;
 if(tab==='ps'){const{rows,lebih}=promes();h=`<section><h2>Program semester</h2><p class="m">Ketuk nomor minggu untuk menandai libur atau tidak efektif.</p><div class="sc"><table><tr><th rowspan="2">Kegiatan</th><th rowspan="2">JP</th>${bulan().map(m=>`<th colspan="4">${m}</th>`).join('')}</tr><tr>${Array.from({length:24},(_,i)=>`<th class="${off()[i]?'off':''}"><button data-a="wk" data-i="${i}">${i%4+1}</button></th>`).join('')}</tr>${rows.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td>${r[2].map((c,i)=>`<td class="${c?'f':off()[i]?'off':''}">${c}</td>`).join('')}</tr>`).join('')}</table></div>${lebih?`<p style="color:var(--bad)">${lebih} JP tidak muat. Kurangi JP atau cek minggu libur.</p>`:''}${dlBtn()}</section>`}
 if(tab==='ab'){const key=D.cur+'|'+tgl,a=D.ab[key]||{s:{},j:''},n=c=>Object.values(a.s).filter(x=>x===c).length;h=`<section><h2>Absen dan jurnal</h2><input type="date" id="tgl" value="${tgl}" aria-label="Tanggal"><p class="m">Semua dianggap hadir. Ketuk nama untuk Sakit, Izin, lalu Alpa.</p><div class="g">${k.siswa.map(s=>`<button data-a="ab" data-n="${E(s)}" class="${a.s[s]||''}">${E(s)}<br><b>${a.s[s]||'H'}</b></button>`).join('')}</div><p>Hadir ${k.siswa.filter(s=>!a.s[s]).length}, sakit ${n('S')}, izin ${n('I')}, alpa ${n('A')}</p><label>Jurnal mengajar<textarea rows="3" id="jur">${E(a.j)}</textarea></label><div class="r"><button class="p" data-a="simpan">Simpan absen & jurnal</button><button data-a="rekap">Unduh rekap Excel</button></div></section>`}
 if(tab==='md'){if(!k.tp[sel])sel=0;const x=k.tp[sel];h=x?`<section><h2>Modul ajar</h2><select id="stp" aria-label="Pilih TP">${k.tp.map((y,i)=>`<option value="${i}" ${i===sel?'selected':''}>TP ${i+1}: ${E(y[0])}</option>`).join('')}</select><p class="m">${E(x[1])} JP x ${E(p.menit)} menit. Isian awal hanya contoh, sesuaikan dengan TP. Capaian Pembelajaran diambil dari menu TP & Prota.</p><p><b>Dimensi Profil Pelajar Pancasila</b></p>${DIM.map(d=>`<label><input type="checkbox" data-d value="${d}" style="width:auto" ${dims(x).includes(d)?'checked':''}> ${d}</label>`).join('')}${panelBank(x)}${MA.map(f=>area(x,f)).join('')}</section><section><h2>KKTP (interval nilai)</h2>${KK.map(f=>area(x,f)).join('')}<div class="r"><button class="p" data-a="rpm">Unduh RPM TP ini</button><button data-a="rpmall">Unduh RPM semua TP</button></div></section>`:'<section>Belum ada TP. Tambahkan dulu di menu TP & Prota.</section>'}
 if(tab==='set')h=`<section><h2>Kop dan identitas</h2>${fld('sekolah','Sekolah')+fld('mapel','Mata pelajaran')+fld('guru','Nama guru')+fld('nip','NIP guru')+fld('kepsek','Kepala sekolah')+fld('nipk','NIP kepala sekolah')+fld('tahun','Tahun ajaran')+fld('kota','Kota (tanda tangan)')+fld('tglttd','Tanggal tanda tangan')}<label>Semester<select data-p="sem">${['Ganjil','Genap'].map(s=>`<option ${s===p.sem?'selected':''}>${s}</option>`).join('')}</select></label>${fld('menit','Menit per JP')+fld('jpw','JP per minggu')+fld('uh','JP per ulangan harian (0 = tanpa)')}</section>
 <section><h2>Kelas ${E(D.cur)}</h2><label>Daftar siswa, satu nama per baris<textarea rows="8" data-sw>${E(k.siswa.join('\n'))}</textarea></label><label>Tambah kelas<input id="baru" placeholder="Contoh: IX-4"></label><div class="r"><button data-a="kelas">Tambah kelas</button></div></section>`;
 $('#v').innerHTML=h
}
function kirim(filename,blob){const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),5000);say('File diunduh: '+filename)}
function excel(name,sheets){kirim(name,buatXlsx(sheets))}
async function word(mode){
 const W=docx,p=D.p,k=K(),P=(t,b,c)=>new W.Paragraph({alignment:c?'center':'left',children:[new W.TextRun({text:String(t),bold:b})]});
 // Lebar kolom dalam twip; 13958 = lebar isi A4 mendatar
 const T=(r,w)=>new W.Table({width:{size:13958,type:'dxa'},columnWidths:w,rows:r.map(x=>new W.TableRow({children:x.map((c,i)=>new W.TableCell({width:{size:w[i],type:'dxa'},children:String(c).split('\n').map(t=>P(t))}))}))});
 const awal={properties:{page:{size:{width:12242,height:18711,orientation:'landscape'}}},children:[...kop().map(t=>P(t,true,true)),P(''),P('Capaian Pembelajaran',true),...(k.cp||'-').split('\n').map(t=>P(t)),P('Tujuan Pembelajaran dan Program Tahunan',true),T([['No','Tujuan Pembelajaran','JP'],...k.tp.map((x,i)=>[i+1,x[0],x[1]])],[700,12358,900]),P(''),P('Program Semester',true),T(aoa().map((r,i)=>i?r:r.map(c=>c.replace(' ','\n'))),[2462,544,...Array(24).fill(456)])]};
 const sections=mode==='rpm'?[bagianRpm(sel)]:mode==='rpmall'?k.tp.map((_,i)=>bagianRpm(i)):[awal,...k.tp.map((_,i)=>bagianRpm(i))];
 const doc=new W.Document({styles:{default:{document:{run:{size:16}}}},sections});
 const nama=mode==='rpm'?`RPM_${D.cur}_TP${sel+1}`:mode==='rpmall'?`RPM_${D.cur}_semua_TP`:`Perangkat_${D.cur}_${p.sem}`;
 kirim(nama+'.docx',await W.Packer.toBlob(doc))
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;say('');
 const{t,a,i,n}=b.dataset,k=K(),key=D.cur+'|'+tgl;
 if(t){tab=t;return draw()}
 if(a==='add')k.tp.push(['',4]);
 if(a==='del'){if(!confirm(`Hapus TP ${+i+1} beserta modul ajarnya?`))return;k.tp.splice(i,1)}
 if(a==='copy'){let c=0;for(const[m,x]of Object.entries(D.kelas))if(m!==D.cur){if(x.tp.some(y=>!y[0].startsWith('Contoh')))continue;x.cp=k.cp;x.tp=JSON.parse(JSON.stringify(k.tp));c++}say(`Disalin ke ${c} kelas. Kelas yang sudah punya TP tidak ditimpa.`)}
 if(a==='wk')off()[i]=!off()[i];
 if(a==='ab'){const r=D.ab[key]??={s:{},j:''},nx={undefined:'S',S:'I',I:'A'}[r.s[n]];nx?r.s[n]=nx:delete r.s[n]}
 if(a==='simpan'){(D.ab[key]??={s:{},j:''}).j=$('#jur').value;say('Absen dan jurnal tersimpan.')}
 if(a==='kelas'){const m=$('#baru').value.trim();if(!m||D.kelas[m])return say('Isi nama kelas yang belum ada.');D.kelas[m]={cp:'',tp:[],siswa:[]};D.cur=m}
 if(['word','rpm','rpmall'].includes(a))return word(a).catch(e=>{console.error(e);say('File Word gagal dibuat: '+e.message)});
 if(a==='xls')return excel(`Promes_${D.cur}.xlsx`,[['Promes',[...kop().map(x=>[x]),[],...aoa()]]]);
 if(a==='rekap'){const rec=Object.entries(D.ab).filter(([x])=>x.startsWith(D.cur+'|')).sort();return excel(`Rekap_${D.cur}.xlsx`,[['Absen',[['Nama',...rec.map(([x])=>x.split('|')[1])],...k.siswa.map(s=>[s,...rec.map(([,r])=>r.s[s]||'H')])]],['Jurnal',[['Tanggal','Jurnal'],...rec.map(([x,r])=>[x.split('|')[1],r.j])]]])}
 save();draw()
});
document.addEventListener('input',e=>{
 const x=e.target,d=x.dataset,v=x.value,k=K();
 if('d'in d)(k.tp[sel][2]??={}).dims=[...document.querySelectorAll('[data-d]:checked')].map(c=>c.value);
 else if(d.p)D.p[d.p]=v;
 else if('cp'in d)k.cp=v;
 else if(d.m)(k.tp[sel][2]??={})[d.m]=v;
 else if(d.tp)k.tp[d.tp][0]=v;
 else if(d.jp)k.tp[d.jp][1]=Math.max(0,Math.min(99,+v||0));
 else if('sw'in d)k.siswa=[...new Set(v.split('\n').map(s=>s.trim()).filter(Boolean))];
 else if(x.id==='jur')(D.ab[D.cur+'|'+tgl]??={s:{},j:''}).j=v;
 else return;
 save();
 if(d.p)kepala();
 if(d.jp)$('#tot').textContent=total()
});
document.addEventListener('change',e=>{const x=e.target;if(x.id==='stp')sel=+x.value;else if(x.id==='kls')D.cur=x.value;else if(x.id==='tgl')tgl=x.value||tgl;else return;save();draw()});
draw();
