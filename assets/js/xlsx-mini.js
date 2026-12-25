// Pembuat file .xlsx sederhana (zip tanpa kompresi), tanpa pustaka luar.
function buatXlsx(sheets){
 const enc=new TextEncoder(),esc=v=>String(v??'').replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g,'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const col=i=>(i>25?col(Math.floor(i/26)-1):'')+String.fromCharCode(65+i%26);
 const crc=b=>{let c=-1;for(const x of b){c^=x;for(let k=0;k<8;k++)c=c>>>1^(0xEDB88320&-(c&1))}return(c^-1)>>>0};
 const NS='http://schemas.openxmlformats.org/',R=NS+'officeDocument/2006/relationships',CT='application/vnd.openxmlformats-officedocument.spreadsheetml.';
 const rel=a=>`<Relationships xmlns="${NS}package/2006/relationships">${a.map((t,i)=>`<Relationship Id="rId${i+1}" Type="${R}/${t[0]}" Target="${t[1]}"/>`).join('')}</Relationships>`;
 const files=[
  ['[Content_Types].xml',`<Types xmlns="${NS}package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="${CT}sheet.main+xml"/>${sheets.map((_,i)=>`<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="${CT}worksheet+xml"/>`).join('')}</Types>`],
  ['_rels/.rels',rel([['officeDocument','xl/workbook.xml']])],
  ['xl/workbook.xml',`<workbook xmlns="${NS}spreadsheetml/2006/main" xmlns:r="${R}"><sheets>${sheets.map((s,i)=>`<sheet name="${esc(s[0])}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join('')}</sheets></workbook>`],
  ['xl/_rels/workbook.xml.rels',rel(sheets.map((_,i)=>['worksheet',`worksheets/sheet${i+1}.xml`]))],
  ...sheets.map(([,rows],i)=>[`xl/worksheets/sheet${i+1}.xml`,`<worksheet xmlns="${NS}spreadsheetml/2006/main"><sheetData>${rows.map((r,y)=>`<row r="${y+1}">${r.map((v,x)=>typeof v==='number'?`<c r="${col(x)}${y+1}"><v>${v}</v></c>`:`<c r="${col(x)}${y+1}" t="inlineStr"><is><t xml:space="preserve">${esc(v)}</t></is></c>`).join('')}</row>`).join('')}</sheetData></worksheet>`])];
 const n=(v,len)=>Array.from({length:len},(_,i)=>v>>>8*i&255),parts=[],dir=[];let off=0;
 for(const[name,text]of files){const nm=enc.encode(name),d=enc.encode(text),h=[...n(20,2),...n(0x800,2),...n(0,2),...n(0,2),...n(33,2),...n(crc(d),4),...n(d.length,4),...n(d.length,4),...n(nm.length,2),...n(0,2)];
  const loc=new Uint8Array([...n(0x04034b50,4),...h]);parts.push(loc,nm,d);
  dir.push(new Uint8Array([...n(0x02014b50,4),...n(20,2),...h,...n(0,2),...n(0,2),...n(0,2),...n(0,4),...n(off,4)]),nm);off+=loc.length+nm.length+d.length}
 const size=dir.reduce((a,b)=>a+b.length,0),end=new Uint8Array([...n(0x06054b50,4),...n(0,4),...n(files.length,2),...n(files.length,2),...n(size,4),...n(off,4),...n(0,2)]);
 return new Blob([...parts,...dir,end],{type:CT+'sheet'})
}
