const pptx = require('pptxgenjs');
const path = require('path');
const A = (f) => path.join(__dirname, 'assets', f);
const p = new pptx();
p.defineLayout({ name: 'W16', width: 13.333, height: 7.5 });
p.layout = 'W16';
p.author = "Muntean's Home";
p.title = "UnicăSuți — Muntean's Home 3D";

// palette
const GREEN = '25362A', GREEN2 = '31472F', MOSS = '6F8F5B', CREAM = 'F3E9D4', CREAMD = 'E6D9BC',
      WOOD = '875730', WOODD = '5E3D22', AMBER = 'C7A24A', AMBERD = 'A9842F', INK = '2A2620',
      MUTE = '7C6E52', PAPER = 'F8F2E4', LINE = 'C9B994';
const HSER = 'Cambria', SANS = 'Calibri';

function shadow(){ return { type:'outer', color:'2A2010', blur:9, offset:4, angle:90, opacity:0.28 }; }
// Framed image: shadow lives on a backing shape (Mac PowerPoint rejects shadows
// applied directly to a picture -> "cannot display image"). The image sits on top
// and fully covers the backing, so only the drop shadow spills out around it.
function framedImage(s, file, x, y, w, h){
  s.addShape(p.ShapeType.rect, { x, y, w, h, fill:{color:'FFFFFF'}, shadow:shadow() });
  s.addImage({ path:A(file), x, y, w, h });
}
function pageNo(s, n){
  s.addText([{text:"Muntean's Home", options:{color:MUTE, bold:true}},{text:'  ·  UnicăSuți 3D', options:{color:MUTE}}],
    { x:0.5, y:7.02, w:6, h:0.3, fontFace:SANS, fontSize:9, align:'left' });
  s.addText(String(n).padStart(2,'0')+' / 09', { x:11.4, y:7.02, w:1.43, h:0.3, fontFace:SANS, fontSize:9, color:MUTE, align:'right' });
}
function eyebrow(s, num, txt, color){
  const c = color||AMBERD;
  s.addShape(p.ShapeType.ellipse, { x:0.6, y:0.62, w:0.42, h:0.42, fill:{color:c} });
  s.addText(String(num), { x:0.6, y:0.62, w:0.42, h:0.42, fontFace:HSER, fontSize:16, bold:true, color:PAPER, align:'center', valign:'middle' });
  s.addText(txt.toUpperCase(), { x:1.16, y:0.62, w:8, h:0.42, fontFace:SANS, fontSize:12.5, bold:true, color:c, charSpacing:2, align:'left', valign:'middle' });
}

// ---------- SLIDE 1 — COVER ----------
{
  const s = p.addSlide();
  s.background = { color: GREEN };
  s.addImage({ path:A('bg_cover.png'), x:0, y:0, w:13.333, h:7.5 });
  s.addText("MUNTEAN'S HOME  ·  PROIECT 3D", { x:0.75, y:0.6, w:8, h:0.4, fontFace:SANS, fontSize:12.5, bold:true, color:'EAD9AE', charSpacing:3 });
  s.addText('UnicăSuți', { x:0.7, y:4.35, w:12, h:1.15, fontFace:HSER, fontSize:66, bold:true, color:PAPER, align:'left' });
  s.addText("Muntean's Home 3D", { x:0.74, y:5.5, w:12, h:0.7, fontFace:HSER, fontSize:30, italic:true, color:AMBER, align:'left' });
  s.addText('„Acasă, departe de lume”', { x:0.75, y:6.25, w:9, h:0.5, fontFace:SANS, fontSize:16, color:'E7DAC0', align:'left' });
  s.addNotes("Slide de deschidere. UnicăSuți — proiectul 3D al unei case Muntean's Home, prezentat cu randări, plan și secțiune.");
}

// ---------- SLIDE 2 — MODELUL CASEI 3D ----------
{
  const s = p.addSlide();
  s.background = { color: PAPER };
  eyebrow(s, 2, 'Modelul casei 3D');
  framedImage(s, 'house_main.png', 6.55, 1.15, 6.4, 4.9);
  s.addText('Casa UnicăSuți', { x:0.6, y:1.7, w:5.8, h:0.9, fontFace:HSER, fontSize:40, bold:true, color:GREEN });
  s.addText('Randare principală', { x:0.62, y:2.6, w:5.8, h:0.4, fontFace:SANS, fontSize:14, italic:true, color:AMBERD });
  s.addText('Lemn masiv, bază din piatră și un acoperiș elegant în două ape — o casă gândită pentru liniște, în mijlocul naturii.',
    { x:0.62, y:3.25, w:5.5, h:1.4, fontFace:SANS, fontSize:16.5, color:INK, lineSpacingMultiple:1.25 });
  // mini stat chips
  const chips = [['1', 'nivel'], ['48', 'm² utili'], ['2', 'terase']];
  chips.forEach((c,i)=>{
    const x = 0.62 + i*1.9;
    s.addShape(p.ShapeType.roundRect, { x, y:4.85, w:1.7, h:1.25, rectRadius:0.1, fill:{color:GREEN}, shadow:shadow() });
    s.addText(c[0], { x, y:5.0, w:1.7, h:0.6, fontFace:HSER, fontSize:30, bold:true, color:AMBER, align:'center' });
    s.addText(c[1], { x, y:5.62, w:1.7, h:0.4, fontFace:SANS, fontSize:12, color:CREAM, align:'center' });
  });
  pageNo(s,2);
}

// ---------- SLIDE 3 — EXTERIOR 360 ----------
{
  const s = p.addSlide();
  s.background = { color: GREEN2 };
  s.addImage({ path:A('bg_dark.png'), x:0, y:0, w:13.333, h:7.5 });
  eyebrow(s, 3, 'Exterior 360°', AMBER);
  s.addText('Casa, din orice unghi', { x:0.6, y:1.15, w:9, h:0.7, fontFace:HSER, fontSize:30, bold:true, color:PAPER });
  const imgs = ['angle1.png','angle2.png','angle3.png','angle4.png'];
  const labels = ['Fațada principală','Colț sud-vest','Latura grădinii','Vedere de seară'];
  imgs.forEach((im,i)=>{
    const x = 0.6 + (i%4)*3.12;
    framedImage(s, im, x, 2.35, 2.9, 2.18);
    s.addText(labels[i], { x, y:4.55, w:2.9, h:0.35, fontFace:SANS, fontSize:12.5, bold:true, color:CREAM, align:'center' });
  });
  // video note
  s.addShape(p.ShapeType.roundRect, { x:0.6, y:5.35, w:12.13, h:1.15, rectRadius:0.12, fill:{color:'1E2C1B'}, line:{color:AMBERD, width:1} });
  s.addShape(p.ShapeType.ellipse, { x:1.0, y:5.62, w:0.6, h:0.6, fill:{color:AMBER} });
  s.addText('▶', { x:1.0, y:5.62, w:0.6, h:0.6, fontFace:SANS, fontSize:20, color:GREEN, align:'center', valign:'middle' });
  s.addText([{text:'Rotire completă 360°  ', options:{bold:true, color:AMBER}},{text:'— o animație video în care modelul se rotește integral, cu lumină de zi și de seară.', options:{color:CREAM}}],
    { x:1.85, y:5.35, w:10.6, h:1.15, fontFace:SANS, fontSize:15, valign:'middle' });
  pageNo(s,3);
}

// ---------- SLIDE 4 — PLANUL CASEI ----------
{
  const s = p.addSlide();
  s.background = { color: PAPER };
  eyebrow(s, 4, 'Planul casei');
  framedImage(s, 'floorplan.png', 0.5, 1.35, 7.7, 5.6);
  s.addText('Vedere de sus', { x:8.5, y:1.5, w:4.4, h:0.7, fontFace:HSER, fontSize:32, bold:true, color:GREEN });
  s.addText('Organizarea camerelor, intrarea și dimensiunile disponibile.', { x:8.52, y:2.35, w:4.35, h:0.9, fontFace:SANS, fontSize:15, color:INK, lineSpacingMultiple:1.2 });
  const rooms = [['Living','22 m²'],['Bucătărie','11 m²'],['Dormitor','14 m²'],['Baie','6 m²'],['Hol / Intrare','—'],['Terasă','+ exterior']];
  rooms.forEach((r,i)=>{
    const y = 3.45 + i*0.56;
    s.addShape(p.ShapeType.ellipse, { x:8.55, y:y+0.06, w:0.16, h:0.16, fill:{color:AMBERD} });
    s.addText(r[0], { x:8.85, y, w:3, h:0.4, fontFace:SANS, fontSize:15, bold:true, color:INK, valign:'middle' });
    s.addText(r[1], { x:11.7, y, w:1.2, h:0.4, fontFace:SANS, fontSize:14, color:MUTE, align:'right', valign:'middle' });
  });
  s.addText('Amprentă la sol  8,0 × 6,0 m', { x:8.52, y:6.85, w:4.4, h:0.35, fontFace:SANS, fontSize:12, italic:true, color:AMBERD });
  pageNo(s,4);
}

// ---------- SLIDE 5 — SECȚIUNE 3D ----------
{
  const s = p.addSlide();
  s.background = { color: PAPER };
  eyebrow(s, 5, 'Secțiune 3D');
  framedImage(s, 'section.png', 5.3, 1.35, 7.5, 5.5);
  s.addText('Casa cu acoperișul ridicat', { x:0.6, y:1.75, w:4.6, h:1.3, fontFace:HSER, fontSize:32, bold:true, color:GREEN, lineSpacingMultiple:0.95 });
  s.addText('Fără acoperiș, se văd camerele și circulația interioară — cum se leagă living-ul de bucătărie, dormitor și baie.',
    { x:0.62, y:3.2, w:4.4, h:1.6, fontFace:SANS, fontSize:16, color:INK, lineSpacingMultiple:1.25 });
  const flow = ['Intrare → Hol','Hol → Living deschis','Living ↔ Bucătărie','Zonă de noapte: Dormitor + Baie'];
  flow.forEach((f,i)=>{
    const y = 4.9 + i*0.5;
    s.addShape(p.ShapeType.roundRect, { x:0.62, y, w:0.34, h:0.34, rectRadius:0.06, fill:{color:MOSS} });
    s.addText(String(i+1), { x:0.62, y, w:0.34, h:0.34, fontFace:HSER, fontSize:13, bold:true, color:PAPER, align:'center', valign:'middle' });
    s.addText(f, { x:1.08, y, w:4, h:0.34, fontFace:SANS, fontSize:13.5, color:INK, valign:'middle' });
  });
  pageNo(s,5);
}

// ---------- SLIDE 6 — INTERIOR ----------
{
  const s = p.addSlide();
  s.background = { color: PAPER };
  eyebrow(s, 6, 'Interior');
  s.addText('Camere calde, luminate natural', { x:6.0, y:0.6, w:6.8, h:0.5, fontFace:HSER, fontSize:20, italic:true, color:GREEN, align:'right', valign:'middle' });
  const cells = [['int_living.png','Living'],['int_bed.png','Dormitor'],['int_kitchen.png','Bucătărie'],['int_bath.png','Baie']];
  cells.forEach((c,i)=>{
    const x = 0.6 + (i%2)*6.25;
    const y = 1.45 + Math.floor(i/2)*2.85;
    framedImage(s, c[0], x, y, 6.0, 2.4);
    s.addShape(p.ShapeType.roundRect, { x:x+0.18, y:y+0.18, w:1.7, h:0.5, rectRadius:0.08, fill:{color:GREEN} });
    s.addText(c[1], { x:x+0.18, y:y+0.18, w:1.7, h:0.5, fontFace:SANS, fontSize:13.5, bold:true, color:CREAM, align:'center', valign:'middle' });
  });
  pageNo(s,6);
}

// ---------- SLIDE 7 — MATERIALE ȘI ATMOSFERĂ ----------
{
  const s = p.addSlide();
  s.background = { color: GREEN };
  s.addImage({ path:A('bg_dark.png'), x:0, y:0, w:13.333, h:7.5 });
  eyebrow(s, 7, 'Materiale și atmosferă', AMBER);
  s.addText('Textura casei', { x:0.6, y:1.15, w:9, h:0.7, fontFace:HSER, fontSize:30, bold:true, color:PAPER });
  const mats = [
    ['mat_wood.png','Lemn','Structură și finisaje din lemn masiv, cald la atingere.'],
    ['mat_stone.png','Piatră','Soclu din piatră naturală, robust și autentic.'],
    ['mat_roof.png','Acoperiș','Învelitoare în două ape, profil clasic montan.'],
    ['mat_window.png','Ferestre','Tâmplărie amplă, cu vedere spre pădure.'],
    ['mat_furniture.png','Mobilier','Piese simple, naturale, în tonuri de pământ.'],
    ['mat_light.png','Iluminare caldă','Lumină aurie, primitoare, la lăsarea serii.'],
  ];
  mats.forEach((m,i)=>{
    const x = 0.6 + (i%3)*4.12;
    const y = 2.1 + Math.floor(i/3)*2.5;
    framedImage(s, m[0], x, y, 1.55, 1.3);
    s.addText(m[1], { x:x+1.75, y:y+0.02, w:2.2, h:0.45, fontFace:HSER, fontSize:17, bold:true, color:AMBER });
    s.addText(m[2], { x:x+1.75, y:y+0.5, w:2.25, h:0.9, fontFace:SANS, fontSize:11.5, color:CREAM, lineSpacingMultiple:1.1 });
  });
  pageNo(s,7);
}

// ---------- SLIDE 8 — MODELELE MUNTEAN'S HOME ----------
{
  const s = p.addSlide();
  s.background = { color: PAPER };
  eyebrow(s, 8, "Modelele Muntean's Home");
  s.addText('Patru case, aceeași liniște', { x:5.4, y:0.6, w:7.4, h:0.5, fontFace:HSER, fontSize:20, italic:true, color:GREEN, align:'right', valign:'middle' });
  const models = [
    ['model_luna.png','Luna','Refugiul intim, luminos — perfect pentru escapade în doi.'],
    ['model_munte.png','Munte','Robustă și generoasă, din lemn masiv, ideală pentru familii.'],
    ['model_steluta.png','Steluța','Compactă și fermecătoare — cabana mică, gata de aventură.'],
    ['model_soarele.png','Soarele','Deschisă spre lumină, cu ferestre ample și terase însorite.'],
  ];
  models.forEach((m,i)=>{
    const x = 0.55 + i*3.12;
    s.addShape(p.ShapeType.roundRect, { x, y:1.5, w:2.95, h:5.05, rectRadius:0.1, fill:{color:PAPER}, line:{color:LINE, width:1}, shadow:shadow() });
    s.addImage({ path:A(m[0]), x:x+0.13, y:1.63, w:2.69, h:2.17 });
    s.addText(m[1], { x:x+0.2, y:3.95, w:2.6, h:0.5, fontFace:HSER, fontSize:23, bold:true, color:GREEN });
    s.addShape(p.ShapeType.ellipse, { x:x+0.22, y:4.5, w:0.14, h:0.14, fill:{color:AMBERD} });
    s.addText(m[2], { x:x+0.2, y:4.7, w:2.6, h:1.6, fontFace:SANS, fontSize:13, color:INK, lineSpacingMultiple:1.2 });
  });
  pageNo(s,8);
}

// ---------- SLIDE 9 — ÎNCHEIERE ----------
{
  const s = p.addSlide();
  s.background = { color: GREEN };
  s.addImage({ path:A('bg_dark.png'), x:0, y:0, w:13.333, h:7.5 });
  s.addText("MUNTEAN'S HOME", { x:0, y:1.35, w:13.333, h:0.4, fontFace:SANS, fontSize:13, bold:true, color:AMBER, charSpacing:4, align:'center' });
  s.addText('Descoperă liniștea\nMuntean’s Home', { x:1, y:2.0, w:11.333, h:1.9, fontFace:HSER, fontSize:46, bold:true, color:PAPER, align:'center', lineSpacingMultiple:1.0 });
  s.addText('„Acasă, departe de lume”', { x:1, y:3.95, w:11.333, h:0.5, fontFace:SANS, fontSize:17, italic:true, color:'E7DAC0', align:'center' });
  // contact chips
  const chips = [['Amplasament','În mijlocul naturii'],['Web','munteanhome.com'],['Contact','contact@munteanhome.com']];
  chips.forEach((c,i)=>{
    const x = 1.55 + i*3.5;
    s.addShape(p.ShapeType.roundRect, { x, y:4.85, w:3.2, h:1.05, rectRadius:0.12, fill:{color:'1E2C1B'}, line:{color:'3C4E33', width:1} });
    s.addText(c[0].toUpperCase(), { x:x+0.25, y:5.0, w:2.7, h:0.3, fontFace:SANS, fontSize:10.5, bold:true, color:AMBER, charSpacing:2 });
    s.addText(c[1], { x:x+0.25, y:5.32, w:2.75, h:0.45, fontFace:SANS, fontSize:14.5, color:PAPER });
  });
  // CTA
  s.addShape(p.ShapeType.roundRect, { x:4.9, y:6.25, w:3.55, h:0.72, rectRadius:0.36, fill:{color:AMBER}, shadow:shadow() });
  s.addText('Rezervă vizionarea 3D', { x:4.9, y:6.25, w:3.55, h:0.72, fontFace:SANS, fontSize:16, bold:true, color:GREEN, align:'center', valign:'middle' });
  s.addNotes('Încheiere: mesaj, amplasament, contact și posibilitatea de rezervare a unei vizionări a modelului 3D.');
}

const OUT = path.join(__dirname, 'UnicaSuti-Munteans-Home-3D.pptx');
p.writeFile({ fileName: OUT }).then(()=>console.log('WROTE '+OUT));
