// Unduhan Word format RPM (Rencana Pembelajaran Mendalam)
const DIM=['Beriman, Bertakwa kepada Tuhan YME, dan Berakhlak Mulia','Bergotong Royong','Bernalar Kritis','Berkebinekaan Global','Mandiri','Kreatif'];
const dims=x=>x[2]?.dims??['Bergotong Royong','Bernalar Kritis','Mandiri'];
// Bagian Word satu TP: kertas F4, Times New Roman 11 pt
function bagianRpm(i){
 const W=docx,p=D.p,k=K(),x=k.tp[i],v=key=>String(mv(x,MA.find(f=>f[0]===key)));
 const run=(t,o={})=>new W.TextRun({text:t,font:'Times New Roman',size:22,...o});
 const P=(t,o={},a={})=>new W.Paragraph({children:[run(String(t),o)],...a});
 const lines=(t,o)=>String(t).split('\n').map(s=>P(s,o));
 const nomor=t=>/^\s*\d/.test(t)?t:t.split('\n').map((s,n)=>`${n+1}. ${s}`).join('\n');
 const C=(w,isi,o={})=>new W.TableCell({width:{size:w,type:'dxa'},margins:{left:80,right:80},children:Array.isArray(isi)?isi:lines(isi),...o});
 const none={style:'none',size:0,color:'auto'};
 const T=(w,rows,polos)=>new W.Table({width:{size:11382,type:'dxa'},columnWidths:w,...(polos?{borders:{top:none,bottom:none,left:none,right:none,insideHorizontal:none,insideVertical:none}}:{}),rows:rows.map(c=>new W.TableRow({children:c}))});
 const g=[1523,1982,7877],side=(t,n)=>C(g[0],t,{rowSpan:n});
 const full=isi=>C(g[1]+g[2],isi,{columnSpan:2});
 const pair=(label,isi)=>[C(g[1],label),C(g[2],isi)];
 const judul=(t,isi)=>full([P(t,{bold:true}),...lines(isi)]);
 const w=[1650,200,4650,1750,200,2932];
 const info=[['Nama Sekolah',p.sekolah,'Kelas / Fase',D.cur.split('-')[0]+' / '+faseKelas(D.cur)],['Nama Penyusun',p.guru,'Pertemuan Ke-',v('ke')],['Mata Pelajaran',p.mapel,'Alokasi Waktu',v('waktu')]];
 const cek=DIM.map(d=>P(`${dims(x).includes(d)?'☒':'☐'}  ${d}`));
 const rows=[
  [side('Identitas',3),full(`Materi Pokok : ${v('materi')}\nTema Integrasi : ${v('tema')}`)],
  [judul('Pengetahuan Awal :',v('awalan'))],
  [full([P('Dimensi Profil Pelajar Pancasila :',{bold:true}),...cek])],
  [side('Desain Pembelajaran',9),...pair('Capaian Pembelajaran',k.cp)],
  ...[['Lintas Disiplin Ilmu',v('lintas')],['Tujuan Pembelajaran',x[0]],['Indikator TP',v('indikator')],['Topik Pembelajaran',v('topik')],['Praktik Pedagogis',v('praktik')],['Kemitraan Pembelajaran',v('mitra')],['Lingkungan Pembelajaran',v('lingkungan')]].map(a=>pair(...a)),
  [full([P('Langkah-langkah pembelajaran',{bold:true})])],
  [side('Pengalaman Belajar',6),...pair('Awal (Berkesadaran)',v('awal'))],
  [full([P('Inti',{bold:true})])],
  pair('Memahami (berkesadaran, bermakna)',v('paham')),
  pair('Mengaplikasi (bermakna, menggembirakan)',v('aplik')),
  pair('Merefleksi',nomor(v('refl'))),
  pair('Penutup',nomor(v('tutup'))),
  [side('Asesmen Pembelajaran',3),judul('Asesmen',v('ases'))],
  [judul('Asesmen Keterampilan / Performa',nomor(v('terampil')))],
  [judul('Asesmen Pengetahuan',v('tahu'))]];
 const ttd=[['Mengetahui,',`${p.kota},    ${p.tglttd}`],['Kepala Sekolah',J.guru],['\n\n\n','\n\n\n'],[p.kepsek||'....................',p.guru||'....................'],['NIP. '+p.nipk,'NIP. '+p.nip]];
 const ke=v('ke'),head=t=>P(t,{bold:true,color:'12304A'},{spacing:{before:240,after:120}});
 const lamp=[`RUBRIK PENILAIAN PERTEMUAN ${ke}`,'MATERI RINGKAS MURID',`LKPD ${i+1} & PANDUAN JAWABAN GURU`,`SOAL FORMATIF HOTS PERTEMUAN ${ke}`];
 return{properties:{page:{size:{width:12242,height:18711},margin:{left:425,right:425,top:567,bottom:851}}},children:[
  P('Rencana Pembelajaran Mendalam',{bold:true,size:32},{alignment:'center'}),
  T(w,info.map(([a,b,c,d])=>[a,':',b,c,':',d].map((t,n)=>C(w[n],lines(t,{font:'Calibri'})))),true),
  P(''),P('Desain Pembelajaran',{bold:true}),T(g,rows),P(''),
  T([5691,5691],ttd.map(r=>r.map(t=>C(5691,lines(t,{font:'Calibri'}),{margins:{left:600}}))),true),
  ...lamp.flatMap((t,n)=>[P(`LAMPIRAN ${n+1}: ${t}`,{bold:true,color:'12304A'},{pageBreakBefore:!n,spacing:{before:240,after:120}}),...lines(v('l'+(n+1))),
   ...(n?[]:[T([3000,8382],KK.map(f=>[C(3000,f[1]),C(8382,String(mv(x,f)))]))])])
 ]};
}
