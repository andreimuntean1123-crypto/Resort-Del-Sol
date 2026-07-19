// Faithful SVG preview of the deck (LibreOffice unavailable). 96px/inch.
const sharp = require('sharp');
const fs = require('fs'); const path = require('path');
const A = (f) => path.join(__dirname, 'assets', f);
const PX = 96, W = 13.333*PX, H = 7.5*PX;
const GREEN='25362A',GREEN2='31472F',MOSS='6F8F5B',CREAM='F3E9D4',WOOD='875730',WOODD='5E3D22',
      AMBER='C7A24A',AMBERD='A9842F',INK='2A2620',MUTE='7C6E52',PAPER='F8F2E4',LINE='C9B994';
const dataURI = (f) => 'data:image/png;base64,'+fs.readFileSync(A(f)).toString('base64');
const esc = (t)=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');

function wrap(text, widthIn, fontPx){
  const cpl = Math.max(4, Math.floor((widthIn*PX)/(fontPx*0.50)));
  const words = text.split(' '); const lines=[]; let cur='';
  for(const w of words){ if((cur+' '+w).trim().length>cpl){ if(cur)lines.push(cur); cur=w; } else cur=(cur+' '+w).trim(); }
  if(cur)lines.push(cur); return lines;
}
let S='';
function img(f,x,y,w,h){ S+=`<image href="${dataURI(f)}" x="${x*PX}" y="${y*PX}" width="${w*PX}" height="${h*PX}" preserveAspectRatio="none"/>`; }
function rrect(x,y,w,h,r,fill,stroke){ S+=`<rect x="${x*PX}" y="${y*PX}" width="${w*PX}" height="${h*PX}" rx="${r*PX}" fill="#${fill}"${stroke?` stroke="#${stroke}" stroke-width="1"`:''}/>`; }
function ell(x,y,w,h,fill){ S+=`<ellipse cx="${(x+w/2)*PX}" cy="${(y+h/2)*PX}" rx="${w/2*PX}" ry="${h/2*PX}" fill="#${fill}"/>`; }
function txt(t,x,y,w,h,{size=14,color=INK,bold,italic,align='left',valign='top',face='Georgia',lh=1.15,spacing=0}={}){
  const fpx=size*PX/72; const lines=wrap(t,w,fpx); const lineH=fpx*lh;
  const total=lines.length*lineH;
  let cy;
  if(valign==='middle') cy=(y+h/2)*PX - total/2 + fpx*0.82;
  else if(valign==='bottom') cy=(y+h)*PX-total+fpx*0.82; else cy=y*PX+fpx*0.9;
  const anchor= align==='center'?'middle':align==='right'?'end':'start';
  const ax= align==='center'?(x+w/2)*PX: align==='right'?(x+w)*PX: x*PX;
  for(const ln of lines){ S+=`<text x="${ax}" y="${cy}" font-family="${face}" font-size="${fpx}" fill="#${color}" text-anchor="${anchor}"${bold?' font-weight="bold"':''}${italic?' font-style="italic"':''}${spacing?` letter-spacing="${spacing}"`:''}>${esc(ln)}</text>`; cy+=lineH; }
}
function eyebrow(num,t,color){ const c=color||AMBERD; ell(0.6,0.62,0.42,0.42,c); txt(String(num),0.6,0.62,0.42,0.42,{size:16,bold:1,color:PAPER,align:'center',valign:'middle'}); txt(t.toUpperCase(),1.16,0.62,8,0.42,{size:12.5,bold:1,color:c,valign:'middle',face:'Arial',spacing:2}); }
function pageNo(n){ txt("Muntean's Home  ·  UnicăSuți 3D",0.5,7.02,6,0.3,{size:9,color:MUTE,face:'Arial'}); txt(String(n).padStart(2,'0')+' / 09',11.4,7.02,1.43,0.3,{size:9,color:MUTE,align:'right',face:'Arial'}); }
function frame(){ return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${S}</svg>`; }

const slides=[];
function begin(bg){ S=`<rect width="${W}" height="${H}" fill="#${bg}"/>`; }
function end(){ slides.push(frame()); }

// 1 cover
begin(GREEN); img('bg_cover.png',0,0,13.333,7.5);
txt("MUNTEAN'S HOME  ·  PROIECT 3D",0.75,0.6,8,0.4,{size:12.5,bold:1,color:'EAD9AE',face:'Arial',spacing:3});
txt('UnicăSuți',0.7,4.35,12,1.15,{size:66,bold:1,color:PAPER});
txt("Muntean's Home 3D",0.74,5.5,12,0.7,{size:30,italic:1,color:AMBER});
txt('„Acasă, departe de lume”',0.75,6.25,9,0.5,{size:16,color:'E7DAC0',face:'Arial'}); end();

// 2 model 3D
begin(PAPER); eyebrow(2,'Modelul casei 3D');
img('house_main.png',6.55,1.15,6.4,4.9);
txt('Casa UnicăSuți',0.6,1.7,5.8,0.9,{size:40,bold:1,color:GREEN});
txt('Randare principală',0.62,2.6,5.8,0.4,{size:14,italic:1,color:AMBERD,face:'Arial'});
txt('Lemn masiv, bază din piatră și un acoperiș elegant în două ape — o casă gândită pentru liniște, în mijlocul naturii.',0.62,3.25,5.5,1.4,{size:16.5,color:INK,face:'Arial',lh:1.25});
[['1','nivel'],['48','m² utili'],['2','terase']].forEach((c,i)=>{const x=0.62+i*1.9; rrect(x,4.85,1.7,1.25,0.1,GREEN); txt(c[0],x,5.0,1.7,0.6,{size:30,bold:1,color:AMBER,align:'center'}); txt(c[1],x,5.62,1.7,0.4,{size:12,color:CREAM,align:'center',face:'Arial'});});
pageNo(2); end();

// 3 exterior 360
begin(GREEN2); img('bg_dark.png',0,0,13.333,7.5); eyebrow(3,'Exterior 360°',AMBER);
txt('Casa, din orice unghi',0.6,1.15,9,0.7,{size:30,bold:1,color:PAPER});
const L3=['Fațada principală','Colț sud-vest','Latura grădinii','Vedere de seară'];
['angle1.png','angle2.png','angle3.png','angle4.png'].forEach((im,i)=>{const x=0.6+i*3.12; img(im,x,2.35,2.9,2.18); txt(L3[i],x,4.55,2.9,0.35,{size:12.5,bold:1,color:CREAM,align:'center',face:'Arial'});});
rrect(0.6,5.35,12.13,1.15,0.12,'1E2C1B',AMBERD); ell(1.0,5.62,0.6,0.6,AMBER); txt('▶',1.0,5.62,0.6,0.6,{size:20,color:GREEN,align:'center',valign:'middle'});
txt('Rotire completă 360° — o animație video în care modelul se rotește integral, cu lumină de zi și de seară.',1.85,5.35,10.6,1.15,{size:15,color:CREAM,valign:'middle',face:'Arial'});
pageNo(3); end();

// 4 plan
begin(PAPER); eyebrow(4,'Planul casei'); img('floorplan.png',0.5,1.35,7.7,5.6);
txt('Vedere de sus',8.5,1.5,4.4,0.7,{size:32,bold:1,color:GREEN});
txt('Organizarea camerelor, intrarea și dimensiunile disponibile.',8.52,2.35,4.35,0.9,{size:15,color:INK,face:'Arial',lh:1.2});
[['Living','22 m²'],['Bucătărie','11 m²'],['Dormitor','14 m²'],['Baie','6 m²'],['Hol / Intrare','—'],['Terasă','+ exterior']].forEach((r,i)=>{const y=3.45+i*0.56; ell(8.55,y+0.06,0.16,0.16,AMBERD); txt(r[0],8.85,y,3,0.4,{size:15,bold:1,color:INK,valign:'middle',face:'Arial'}); txt(r[1],11.7,y,1.2,0.4,{size:14,color:MUTE,align:'right',valign:'middle',face:'Arial'});});
txt('Amprentă la sol  8,0 × 6,0 m',8.52,6.85,4.4,0.35,{size:12,italic:1,color:AMBERD,face:'Arial'}); pageNo(4); end();

// 5 section
begin(PAPER); eyebrow(5,'Secțiune 3D'); img('section.png',5.3,1.35,7.5,5.5);
txt('Casa cu acoperișul ridicat',0.6,1.75,4.6,1.3,{size:32,bold:1,color:GREEN,lh:0.95});
txt('Fără acoperiș, se văd camerele și circulația interioară — cum se leagă living-ul de bucătărie, dormitor și baie.',0.62,3.2,4.4,1.6,{size:16,color:INK,face:'Arial',lh:1.25});
['Intrare → Hol','Hol → Living deschis','Living ↔ Bucătărie','Zonă de noapte: Dormitor + Baie'].forEach((f,i)=>{const y=4.9+i*0.5; rrect(0.62,y,0.34,0.34,0.06,MOSS); txt(String(i+1),0.62,y,0.34,0.34,{size:13,bold:1,color:PAPER,align:'center',valign:'middle'}); txt(f,1.08,y,4,0.34,{size:13.5,color:INK,valign:'middle',face:'Arial'});});
pageNo(5); end();

// 6 interior
begin(PAPER); eyebrow(6,'Interior'); txt('Camere calde, luminate natural',6.0,0.6,6.8,0.5,{size:20,italic:1,color:GREEN,align:'right',valign:'middle'});
[['int_living.png','Living'],['int_bed.png','Dormitor'],['int_kitchen.png','Bucătărie'],['int_bath.png','Baie']].forEach((c,i)=>{const x=0.6+(i%2)*6.25,y=1.45+Math.floor(i/2)*2.85; img(c[0],x,y,6.0,2.4); rrect(x+0.18,y+0.18,1.7,0.5,0.08,GREEN); txt(c[1],x+0.18,y+0.18,1.7,0.5,{size:13.5,bold:1,color:CREAM,align:'center',valign:'middle',face:'Arial'});});
pageNo(6); end();

// 7 materiale
begin(GREEN); img('bg_dark.png',0,0,13.333,7.5); eyebrow(7,'Materiale și atmosferă',AMBER);
txt('Textura casei',0.6,1.15,9,0.7,{size:30,bold:1,color:PAPER});
const M=[['mat_wood.png','Lemn','Structură și finisaje din lemn masiv, cald la atingere.'],['mat_stone.png','Piatră','Soclu din piatră naturală, robust și autentic.'],['mat_roof.png','Acoperiș','Învelitoare în două ape, profil clasic montan.'],['mat_window.png','Ferestre','Tâmplărie amplă, cu vedere spre pădure.'],['mat_furniture.png','Mobilier','Piese simple, naturale, în tonuri de pământ.'],['mat_light.png','Iluminare caldă','Lumină aurie, primitoare, la lăsarea serii.']];
M.forEach((m,i)=>{const x=0.6+(i%3)*4.12,y=2.1+Math.floor(i/3)*2.5; img(m[0],x,y,1.55,1.3); txt(m[1],x+1.75,y+0.02,2.2,0.45,{size:17,bold:1,color:AMBER}); txt(m[2],x+1.75,y+0.5,2.25,0.9,{size:11.5,color:CREAM,face:'Arial',lh:1.1});});
pageNo(7); end();

// 8 models
begin(PAPER); eyebrow(8,"Modelele Muntean's Home"); txt('Patru case, aceeași liniște',5.4,0.6,7.4,0.5,{size:20,italic:1,color:GREEN,align:'right',valign:'middle'});
const MM=[['model_luna.png','Luna','Refugiul intim, luminos — perfect pentru escapade în doi.'],['model_munte.png','Munte','Robustă și generoasă, din lemn masiv, ideală pentru familii.'],['model_steluta.png','Steluța','Compactă și fermecătoare — cabana mică, gata de aventură.'],['model_soarele.png','Soarele','Deschisă spre lumină, cu ferestre ample și terase însorite.']];
MM.forEach((m,i)=>{const x=0.55+i*3.12; rrect(x,1.5,2.95,5.05,0.1,PAPER,LINE); img(m[0],x+0.13,1.63,2.69,2.17); txt(m[1],x+0.2,3.95,2.6,0.5,{size:23,bold:1,color:GREEN}); ell(x+0.22,4.5,0.14,0.14,AMBERD); txt(m[2],x+0.2,4.7,2.6,1.6,{size:13,color:INK,face:'Arial',lh:1.2});});
pageNo(8); end();

// 9 inchidere
begin(GREEN); img('bg_dark.png',0,0,13.333,7.5);
txt("MUNTEAN'S HOME",0,1.35,13.333,0.4,{size:13,bold:1,color:AMBER,align:'center',face:'Arial',spacing:4});
txt('Descoperă liniștea',1,2.0,11.333,0.95,{size:46,bold:1,color:PAPER,align:'center'});
txt('Muntean’s Home',1,2.95,11.333,0.95,{size:46,bold:1,color:PAPER,align:'center'});
txt('„Acasă, departe de lume”',1,3.95,11.333,0.5,{size:17,italic:1,color:'E7DAC0',align:'center',face:'Arial'});
[['Amplasament','În mijlocul naturii'],['Web','munteanhome.com'],['Contact','contact@munteanhome.com']].forEach((c,i)=>{const x=1.55+i*3.5; rrect(x,4.85,3.2,1.05,0.12,'1E2C1B','3C4E33'); txt(c[0].toUpperCase(),x+0.25,5.0,2.7,0.3,{size:10.5,bold:1,color:AMBER,face:'Arial',spacing:2}); txt(c[1],x+0.25,5.32,2.75,0.45,{size:14.5,color:PAPER,face:'Arial'});});
rrect(4.9,6.25,3.55,0.72,0.36,AMBER); txt('Rezervă vizionarea 3D',4.9,6.25,3.55,0.72,{size:16,bold:1,color:GREEN,align:'center',valign:'middle',face:'Arial'}); end();

(async()=>{
  for(let i=0;i<slides.length;i++){ await sharp(Buffer.from(slides[i])).png().toFile(path.join(__dirname,`prev-${i+1}.png`)); }
  // contact sheets
  const load=(n)=>sharp(path.join(__dirname,`prev-${n}.png`)).resize(660).toBuffer();
  async function sheet(nums,out){ const bufs=await Promise.all(nums.map(load)); const meta=await sharp(bufs[0]).metadata(); const cw=meta.width, ch=meta.height, cols=2, rows=Math.ceil(nums.length/2);
    const comp=bufs.map((b,i)=>({input:b,left:(i%cols)*cw+(i%cols)*8,top:Math.floor(i/cols)*ch+Math.floor(i/cols)*8}));
    await sharp({create:{width:cols*cw+8,height:rows*ch+(rows-1)*8,channels:3,background:'#ccc'}}).composite(comp).png().toFile(path.join(__dirname,out)); console.log(path.join(__dirname,out)); }
  await sheet([1,2,3,4],'PREV_A.png'); await sheet([5,6,7,8],'PREV_B.png'); await sheet([9],'PREV_C.png');
})();
