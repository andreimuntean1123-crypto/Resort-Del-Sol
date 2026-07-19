// Generates all illustration assets for the "UnicăSuți — Muntean's Home 3D" deck.
// Rustic-premium flat-vector style rendered SVG -> PNG via sharp.
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');
const OUT = path.join(__dirname, 'assets');
if (!fs.existsSync(OUT)) fs.mkdirSync(OUT, { recursive: true });

// ---- palette ----
const C = {
  skyTop: '15251C', skyMid: '2E4636', skyLow: '6E7C4E', horizon: 'E0A85C', sun: 'F6D08A',
  green: '24352A', green2: '31472F', moss: '6F8F5B', mossD: '4E6A42',
  wood: '875730', woodL: 'B07C48', woodD: '5E3D22', woodF: 'C89A62',
  stone: 'A99E8C', stoneD: '857A69', stoneL: 'C4BBAB',
  cream: 'F1E7D2', creamL: 'F8F1E2', creamD: 'E4D6B8',
  amber: 'CDA349', amberD: 'B08535', glow: 'F5CD82', glowSoft: 'FBE4B0',
  ink: '2A2620', line: '6B5E48',
};
const h = (c) => '#' + c;

function svg(w, h, body, defs = '') {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
<defs>${defs}</defs>${body}</svg>`;
}
async function render(name, w, hgt, body, defs = '', scale = 2) {
  const s = svg(w, hgt, body, defs);
  await sharp(Buffer.from(s)).resize(Math.round(w * scale), Math.round(hgt * scale)).png().toFile(path.join(OUT, name));
  console.log('  ' + name);
}

// pine tree silhouette
function pine(x, y, s, col, op = 1) {
  const w = s * 0.62;
  return `<g opacity="${op}" fill="${h(col)}">
  <rect x="${x - s*0.05}" y="${y}" width="${s*0.1}" height="${s*0.22}"/>
  <polygon points="${x},${y-s} ${x-w*0.55},${y-s*0.42} ${x+w*0.55},${y-s*0.42}"/>
  <polygon points="${x},${y-s*0.72} ${x-w*0.68},${y-s*0.12} ${x+w*0.68},${y-s*0.12}"/>
  <polygon points="${x},${y-s*0.42} ${x-w*0.8},${y+s*0.18} ${x+w*0.8},${y+s*0.18}"/>
  </g>`;
}

// ---------- 3D-ish axonometric cabin ----------
// returns svg markup, house drawn with origin baseline. w=front width, d=depth, wallH, roofH
function cabin(cx, baseY, scale, opt = {}) {
  const wallCol = opt.wall || C.wood, wallSide = opt.wallSide || C.woodD,
        roofCol = opt.roof || C.green, roofSide = opt.roofSide || '1D2B20',
        glow = opt.glow || C.glow, stone = opt.stone || C.stoneD;
  const W = 300 * scale, D = 150 * scale, H = 175 * scale, R = 120 * scale;
  const dx = D * 0.72, dy = -D * 0.42; // iso depth vector
  const x0 = cx - W / 2, x1 = cx + W / 2, yb = baseY, yt = baseY - H;
  const P = (x, y) => `${x.toFixed(1)},${y.toFixed(1)}`;
  let s = `<g>`;
  // ground shadow
  s += `<ellipse cx="${cx + dx*0.4}" cy="${yb + 14*scale}" rx="${W*0.72}" ry="${28*scale}" fill="#1a130b" opacity="0.22"/>`;
  // right side wall (parallelogram)
  s += `<polygon points="${P(x1,yb)} ${P(x1+dx,yb+dy)} ${P(x1+dx,yt+dy)} ${P(x1,yt)}" fill="${h(wallSide)}"/>`;
  // stone base side
  s += `<polygon points="${P(x1,yb)} ${P(x1+dx,yb+dy)} ${P(x1+dx,yb+dy-26*scale)} ${P(x1,yb-26*scale)}" fill="${h(stone)}" opacity="0.9"/>`;
  // front wall
  s += `<rect x="${x0}" y="${yt}" width="${W}" height="${H}" fill="${h(wallCol)}"/>`;
  // vertical plank lines on front
  for (let i = 1; i < 10; i++) { const px = x0 + (W/10)*i; s += `<line x1="${px}" y1="${yt}" x2="${px}" y2="${yb}" stroke="${h(wallSide)}" stroke-width="${1.4*scale}" opacity="0.35"/>`; }
  // stone base front
  s += `<rect x="${x0}" y="${yb-26*scale}" width="${W}" height="${26*scale}" fill="${h(stone)}"/>`;
  for (let i=0;i<6;i++){ s+=`<rect x="${x0+ (W/6)*i +2*scale}" y="${yb-24*scale}" width="${W/6-4*scale}" height="${9*scale}" fill="#ffffff" opacity="0.06"/>`; }
  // front windows (two) with warm glow
  const winW = 62*scale, winH = 78*scale, wy = yt + 46*scale;
  for (const wx of [x0 + 42*scale, x1 - 42*scale - winW]) {
    s += `<rect x="${wx-4*scale}" y="${wy-4*scale}" width="${winW+8*scale}" height="${winH+8*scale}" fill="${h(C.woodD)}"/>`;
    s += `<rect x="${wx}" y="${wy}" width="${winW}" height="${winH}" fill="${h(glow)}"/>`;
    s += `<line x1="${wx+winW/2}" y1="${wy}" x2="${wx+winW/2}" y2="${wy+winH}" stroke="${h(C.woodD)}" stroke-width="${3*scale}"/>`;
    s += `<line x1="${wx}" y1="${wy+winH/2}" x2="${wx+winW}" y2="${wy+winH/2}" stroke="${h(C.woodD)}" stroke-width="${3*scale}"/>`;
  }
  // door
  const dW=52*scale, dH=96*scale, dxp=cx-dW/2;
  s += `<rect x="${dxp}" y="${yb-dH}" width="${dW}" height="${dH}" fill="${h(C.woodD)}"/>`;
  s += `<rect x="${dxp+5*scale}" y="${yb-dH+5*scale}" width="${dW-10*scale}" height="${dH-10*scale}" fill="none" stroke="${h(C.woodL)}" stroke-width="${2*scale}"/>`;
  // roof: front gable triangle
  const apexF = { x: cx, y: yt - R }, apexB = { x: cx + dx, y: yt - R + dy };
  s += `<polygon points="${P(x0-14*scale,yt)} ${P(x1+14*scale,yt)} ${P(apexF.x,apexF.y)}" fill="${h(roofCol)}"/>`;
  // right roof slope
  s += `<polygon points="${P(x1+14*scale,yt)} ${P(apexF.x,apexF.y)} ${P(apexB.x,apexB.y)} ${P(x1+14*scale+dx,yt+dy)}" fill="${h(roofSide)}"/>`;
  // roof ridge highlight
  s += `<line x1="${apexF.x}" y1="${apexF.y}" x2="${apexB.x}" y2="${apexB.y}" stroke="#ffffff" stroke-width="${2*scale}" opacity="0.15"/>`;
  // chimney
  s += `<rect x="${cx+dx*0.55}" y="${yt-R+40*scale+dy*0.55}" width="${22*scale}" height="${54*scale}" fill="${h(stone)}"/>`;
  s += `</g>`;
  return s;
}

async function main() {
  // ===== COVER BACKGROUND =====
  {
    const W=1400,Hh=788;
    const defs = `
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${h(C.skyTop)}"/>
      <stop offset="0.5" stop-color="${h(C.skyMid)}"/>
      <stop offset="0.82" stop-color="${h(C.skyLow)}"/>
      <stop offset="1" stop-color="${h(C.horizon)}"/>
    </linearGradient>
    <radialGradient id="sunG" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="${h(C.sun)}" stop-opacity="0.95"/>
      <stop offset="0.4" stop-color="${h(C.horizon)}" stop-opacity="0.55"/>
      <stop offset="1" stop-color="${h(C.horizon)}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="vig" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0d160f" stop-opacity="0.55"/>
      <stop offset="0.35" stop-color="#0d160f" stop-opacity="0"/>
      <stop offset="0.7" stop-color="#0d160f" stop-opacity="0"/>
      <stop offset="1" stop-color="#0b1109" stop-opacity="0.82"/>
    </linearGradient>
    <linearGradient id="vigL" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#0b1109" stop-opacity="0.62"/>
      <stop offset="0.4" stop-color="#0b1109" stop-opacity="0.12"/>
      <stop offset="0.62" stop-color="#0b1109" stop-opacity="0"/>
    </linearGradient>`;
    let b = `<rect width="${W}" height="${Hh}" fill="url(#sky)"/>`;
    b += `<circle cx="${W*0.63}" cy="${Hh*0.66}" r="${W*0.34}" fill="url(#sunG)"/>`;
    // mountain layers
    b += `<polygon points="0,${Hh*0.62} 250,${Hh*0.44} 520,${Hh*0.6} 800,${Hh*0.4} 1080,${Hh*0.6} 1400,${Hh*0.46} 1400,${Hh} 0,${Hh}" fill="#2b3f31" opacity="0.7"/>`;
    b += `<polygon points="0,${Hh*0.72} 320,${Hh*0.56} 640,${Hh*0.72} 940,${Hh*0.54} 1400,${Hh*0.7} 1400,${Hh} 0,${Hh}" fill="#223528" opacity="0.85"/>`;
    // forest band
    b += `<rect x="0" y="${Hh*0.74}" width="${W}" height="${Hh*0.26}" fill="#17241a"/>`;
    for (let i=0;i<26;i++){ const x=15+i*54+(i%2?12:0); b+=pine(x, Hh*0.8+(i%3)*6, 60+(i%4)*10, '132018', 0.9); }
    // cabin (right side, keeps lower-left clear for the title)
    b += cabin(W*0.72, Hh*0.8, 0.6, {roof:'22331f', roofSide:'16241a'});
    // foreground trees framing
    b += pine(W*0.95, Hh*1.0, 240, '0e1710', 0.96);
    b += pine(W*0.06, Hh*1.02, 250, '0e1710', 0.96);
    b += pine(W*0.16, Hh*1.04, 200, '0e1710', 0.9);
    b += `<rect width="${W}" height="${Hh}" fill="url(#vig)"/>`;
    b += `<rect width="${W}" height="${Hh}" fill="url(#vigL)"/>`;
    await render('bg_cover.png', W, Hh, b, defs);
  }

  // ===== DARK BACKGROUND (sections / closing) =====
  {
    const W=1400,Hh=788;
    const defs=`<radialGradient id="dg" cx="0.5" cy="0.32" r="0.9">
      <stop offset="0" stop-color="#33482F"/><stop offset="0.55" stop-color="#24352A"/><stop offset="1" stop-color="#16241A"/>
    </radialGradient>`;
    let b=`<rect width="${W}" height="${Hh}" fill="url(#dg)"/>`;
    // faint pine texture corners
    for (let i=0;i<10;i++){ b+=pine(40+i*46, Hh+20, 120, '1b2a1f', 0.5); b+=pine(W-40-i*46, Hh+20, 120, '1b2a1f', 0.5); }
    b+=`<rect width="${W}" height="${Hh}" fill="#0e150d" opacity="0.12"/>`;
    await render('bg_dark.png', W, Hh, b, defs);
  }

  // ===== MAIN HOUSE RENDER (on soft cream) =====
  {
    const W=1200,Hh=920;
    const defs=`<radialGradient id="pad" cx="0.5" cy="0.42" r="0.75">
      <stop offset="0" stop-color="${h(C.creamL)}"/><stop offset="1" stop-color="${h(C.creamD)}"/></radialGradient>`;
    let b=`<rect width="${W}" height="${Hh}" fill="url(#pad)"/>`;
    b+=pine(W*0.16, Hh*0.78, 240, '3f5a3c', 0.5);
    b+=pine(W*0.88, Hh*0.8, 210, '3f5a3c', 0.45);
    b+=cabin(W*0.5, Hh*0.74, 1.15);
    await render('house_main.png', W, Hh, b, defs);
  }

  // ===== EXTERIOR ANGLES (4 mini renders) =====
  const angleOpts = [
    {roof:C.green}, {roof:'3A2E20', roofSide:'271F16', wall:C.woodL, wallSide:C.wood},
    {roof:'5B6B4A', roofSide:'44503A'}, {roof:C.amberD, roofSide:'7A5A22'},
  ];
  for (let i=0;i<4;i++){
    const W=560,Hh=420;
    let b=`<rect width="${W}" height="${Hh}" rx="18" fill="${h(C.creamL)}"/>`;
    b+=cabin(W*0.5, Hh*0.72, 0.58, angleOpts[i]);
    await render(`angle${i+1}.png`, W, Hh, b);
  }

  // ===== FLOOR PLAN (top view) =====
  {
    const W=1180,Hh=860;
    let b=`<rect width="${W}" height="${Hh}" fill="${h(C.creamL)}"/>`;
    const ox=150, oy=120, pw=820, ph=560, t=16; // outer
    const wall=(x,y,w,hh)=>`<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="${h(C.green)}"/>`;
    // terrace (front, bottom)
    b+=`<rect x="${ox-70}" y="${oy+ph-190}" width="70" height="190" fill="${h(C.woodF)}" opacity="0.5"/>`;
    for(let i=0;i<9;i++) b+=`<line x1="${ox-70}" y1="${oy+ph-190+i*21}" x2="${ox}" y2="${oy+ph-190+i*21}" stroke="${h(C.wood)}" stroke-width="2" opacity="0.5"/>`;
    // room floors
    b+=`<rect x="${ox}" y="${oy}" width="${pw}" height="${ph}" fill="#ffffff"/>`;
    // interior partitions: living (front-left big), kitchen (back-left), bedroom (back-right), bath+hall (front-right)
    const midX=ox+pw*0.52, midY=oy+ph*0.5, hallY=oy+ph*0.62;
    // fills tint per room
    b+=`<rect x="${ox}" y="${hallY}" width="${midX-ox}" height="${oy+ph-hallY}" fill="${h(C.cream)}" opacity="0.55"/>`; // living
    b+=`<rect x="${ox}" y="${oy}" width="${midX-ox}" height="${hallY-oy}" fill="${h(C.moss)}" opacity="0.14"/>`; // kitchen
    b+=`<rect x="${midX}" y="${oy}" width="${ox+pw-midX}" height="${midY-oy}" fill="${h(C.amber)}" opacity="0.13"/>`; // bedroom
    b+=`<rect x="${midX}" y="${midY}" width="${(ox+pw-midX)*0.5}" height="${oy+ph-midY}" fill="${h(C.stone)}" opacity="0.3"/>`; // bath
    b+=`<rect x="${midX+(ox+pw-midX)*0.5}" y="${midY}" width="${(ox+pw-midX)*0.5}" height="${oy+ph-midY}" fill="${h(C.creamD)}" opacity="0.5"/>`; // hall/entry
    // outer walls
    b+=wall(ox-t,oy-t,pw+2*t,t)+wall(ox-t,oy+ph,pw+2*t,t)+wall(ox-t,oy-t,t,ph+2*t)+wall(ox+pw,oy-t,t,ph+2*t);
    // interior walls
    b+=wall(midX-6,oy,12,ph);
    b+=wall(ox,hallY-6,midX-ox,12);
    b+=wall(midX,midY-6,ox+pw-midX,12);
    b+=wall(midX+(ox+pw-midX)*0.5-6,midY,12,oy+ph-midY);
    // door openings (white gaps + arcs)
    const gap=(x,y,w,hh)=>`<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="#ffffff"/>`;
    b+=gap(midX-6,hallY+40,12,64); // living-hall
    b+=gap(midX-6,oy+70,12,64); // kitchen-bed
    b+=gap(midX+70,midY-6,64,12);
    // entry door (front bottom, hall)
    b+=gap(midX+(ox+pw-midX)*0.72,oy+ph-6,66,12);
    b+=`<path d="M ${midX+(ox+pw-midX)*0.72} ${oy+ph} A 66 66 0 0 1 ${midX+(ox+pw-midX)*0.72+66} ${oy+ph-66}" fill="none" stroke="${h(C.line)}" stroke-width="2" opacity="0.6"/>`;
    // windows (ticks on outer wall)
    const win=(x,y,w,hh)=>`<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="${h(C.amber)}"/>`;
    b+=win(ox+120,oy+ph+2,150,12)+win(ox+430,oy-14,150,12)+win(ox-14,oy+150,12,120)+win(ox+pw+2,oy+120,12,110);
    // furniture glyphs (faint)
    const F='#8a7f66';
    b+=`<rect x="${ox+70}" y="${hallY+70}" width="180" height="70" rx="10" fill="none" stroke="${F}" stroke-width="3"/>`; // sofa
    b+=`<rect x="${ox+70}" y="${oy+60}" width="150" height="46" fill="none" stroke="${F}" stroke-width="3"/>`; // kitchen counter
    b+=`<rect x="${midX+40}" y="${oy+60}" width="150" height="120" rx="8" fill="none" stroke="${F}" stroke-width="3"/>`; // bed
    b+=`<circle cx="${midX+70}" cy="${midY+90}" r="34" fill="none" stroke="${F}" stroke-width="3"/>`; // tub
    // labels
    const lab=(x,y,t,sz=30)=>`<text x="${x}" y="${y}" font-family="Georgia, serif" font-size="${sz}" fill="${h(C.ink)}" font-weight="bold" text-anchor="middle">${t}</text>`;
    const sub=(x,y,t)=>`<text x="${x}" y="${y}" font-family="Calibri, sans-serif" font-size="20" fill="${h(C.line)}" text-anchor="middle">${t}</text>`;
    b+=lab(ox+(midX-ox)/2, hallY+150+40, 'LIVING')+sub(ox+(midX-ox)/2, hallY+150+66,'22 m²');
    b+=lab(ox+(midX-ox)/2, oy+(hallY-oy)/2, 'BUCĂTĂRIE')+sub(ox+(midX-ox)/2, oy+(hallY-oy)/2+26,'11 m²');
    b+=lab(midX+(ox+pw-midX)/2, oy+(midY-oy)/2, 'DORMITOR')+sub(midX+(ox+pw-midX)/2, oy+(midY-oy)/2+26,'14 m²');
    b+=lab(midX+(ox+pw-midX)*0.25, midY+(oy+ph-midY)/2, 'BAIE',24)+sub(midX+(ox+pw-midX)*0.25, midY+(oy+ph-midY)/2+24,'6 m²');
    b+=lab(midX+(ox+pw-midX)*0.72, midY+(oy+ph-midY)/2-10, 'HOL',24)+sub(midX+(ox+pw-midX)*0.72, midY+(oy+ph-midY)/2+16,'intrare');
    b+=`<text x="${ox-40}" y="${oy+ph-95}" font-family="Calibri" font-size="19" fill="${h(C.wood)}" text-anchor="middle" transform="rotate(-90 ${ox-40} ${oy+ph-95})">TERASĂ</text>`;
    // dimension lines
    const dimH=(x1,x2,y,txt)=>`<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${h(C.wood)}" stroke-width="2"/>
      <line x1="${x1}" y1="${y-8}" x2="${x1}" y2="${y+8}" stroke="${h(C.wood)}" stroke-width="2"/>
      <line x1="${x2}" y1="${y-8}" x2="${x2}" y2="${y+8}" stroke="${h(C.wood)}" stroke-width="2"/>
      <text x="${(x1+x2)/2}" y="${y-12}" font-family="Calibri" font-size="22" fill="${h(C.wood)}" text-anchor="middle">${txt}</text>`;
    const dimV=(y1,y2,x,txt)=>`<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="${h(C.wood)}" stroke-width="2"/>
      <line x1="${x-8}" y1="${y1}" x2="${x+8}" y2="${y1}" stroke="${h(C.wood)}" stroke-width="2"/>
      <line x1="${x-8}" y1="${y2}" x2="${x+8}" y2="${y2}" stroke="${h(C.wood)}" stroke-width="2"/>
      <text x="${x+16}" y="${(y1+y2)/2}" font-family="Calibri" font-size="22" fill="${h(C.wood)}" text-anchor="start">${txt}</text>`;
    b+=dimH(ox,ox+pw,oy-40,'8,0 m');
    b+=dimV(oy,oy+ph,ox+pw+40,'6,0 m');
    await render('floorplan.png', W, Hh, b);
  }

  // ===== 3D SECTION (roof removed dollhouse) =====
  {
    const W=1180,Hh=860;
    let b=`<rect width="${W}" height="${Hh}" fill="${h(C.creamL)}"/>`;
    // iso params
    const cx=W*0.5, by=Hh*0.72, W2=360, D2=250, wallH=120;
    const dx=D2*0.72, dy=-D2*0.42;
    const P=(x,y)=>`${x.toFixed(1)},${y.toFixed(1)}`;
    const x0=cx-W2/2, x1=cx+W2/2;
    // floor slab (top face) split into 4 rooms
    const A={x:x0,y:by}, Bp={x:x1,y:by}, Cp={x:x1+dx,y:by+dy}, Dp={x:x0+dx,y:by+dy};
    b+=`<ellipse cx="${cx+dx*0.4}" cy="${by+30}" rx="${W2*0.72}" ry="34" fill="#1a130b" opacity="0.16"/>`;
    // room floor tints
    const mid1={x:(A.x+Bp.x)/2,y:by}, mid2={x:(Dp.x+Cp.x)/2,y:by+dy};
    const midL={x:(A.x+Dp.x)/2,y:by+dy/2}, midR={x:(Bp.x+Cp.x)/2,y:by+dy/2}, ctr={x:cx+dx/2,y:by+dy/2};
    // 4 quadrant floors
    b+=`<polygon points="${P(A.x,A.y)} ${P(mid1.x,mid1.y)} ${P(ctr.x,ctr.y)} ${P(midL.x,midL.y)}" fill="${h(C.cream)}"/>`;
    b+=`<polygon points="${P(mid1.x,mid1.y)} ${P(Bp.x,Bp.y)} ${P(midR.x,midR.y)} ${P(ctr.x,ctr.y)}" fill="${h(C.creamD)}"/>`;
    b+=`<polygon points="${P(midL.x,midL.y)} ${P(ctr.x,ctr.y)} ${P(mid2.x,mid2.y)} ${P(Dp.x,Dp.y)}" fill="${h(C.creamD)}"/>`;
    b+=`<polygon points="${P(ctr.x,ctr.y)} ${P(midR.x,midR.y)} ${P(Cp.x,Cp.y)} ${P(mid2.x,mid2.y)}" fill="${h(C.cream)}"/>`;
    // wood floor lines
    for(let i=1;i<10;i++){const t=i/10; b+=`<line x1="${A.x+(Dp.x-A.x)*t}" y1="${A.y+(Dp.y-A.y)*t}" x2="${Bp.x+(Cp.x-Bp.x)*t}" y2="${Bp.y+(Cp.y-Bp.y)*t}" stroke="${h(C.woodF)}" stroke-width="1.5" opacity="0.35"/>`;}
    // exterior low walls (front + right) at wallH
    const up=(p)=>({x:p.x,y:p.y-wallH});
    b+=`<polygon points="${P(A.x,A.y)} ${P(Bp.x,Bp.y)} ${P(Bp.x,Bp.y-wallH)} ${P(A.x,A.y-wallH)}" fill="${h(C.wood)}"/>`;
    b+=`<polygon points="${P(Bp.x,Bp.y)} ${P(Cp.x,Cp.y)} ${P(Cp.x,Cp.y-wallH)} ${P(Bp.x,Bp.y-wallH)}" fill="${h(C.woodD)}"/>`;
    // back walls (interior visible) short
    b+=`<polygon points="${P(A.x,A.y-wallH)} ${P(Dp.x,Dp.y-wallH)} ${P(Dp.x,Dp.y)} ${P(A.x,A.y)}" fill="${h(C.woodL)}" opacity="0.55"/>`;
    // interior partition walls (cross) half height
    const ph2=wallH*0.66;
    b+=`<polygon points="${P(mid1.x,mid1.y)} ${P(mid2.x,mid2.y)} ${P(mid2.x,mid2.y-ph2)} ${P(mid1.x,mid1.y-ph2)}" fill="${h(C.creamD)}"/>`;
    b+=`<polygon points="${P(midL.x,midL.y)} ${P(midR.x,midR.y)} ${P(midR.x,midR.y-ph2)} ${P(midL.x,midL.y-ph2)}" fill="${h(C.stoneL)}"/>`;
    // furniture blocks (simple iso boxes)
    function box(px,py,w,d,hh,col,colT){const A2={x:px,y:py},B2={x:px+w,y:py},Cc={x:px+w+d*0.72,y:py+d*-0.42},Dd={x:px+d*0.72,y:py+d*-0.42};
      let g=`<polygon points="${P(A2.x,A2.y)} ${P(B2.x,B2.y)} ${P(B2.x,B2.y-hh)} ${P(A2.x,A2.y-hh)}" fill="${h(col)}"/>`;
      g+=`<polygon points="${P(B2.x,B2.y)} ${P(Cc.x,Cc.y)} ${P(Cc.x,Cc.y-hh)} ${P(B2.x,B2.y-hh)}" fill="${h(col)}" opacity="0.75"/>`;
      g+=`<polygon points="${P(A2.x,A2.y-hh)} ${P(B2.x,B2.y-hh)} ${P(Cc.x,Cc.y-hh)} ${P(Dd.x,Dd.y-hh)}" fill="${h(colT)}"/>`;return g;}
    b+=box(A.x+40,by-30,120,60,34,C.moss,'8CA876'); // sofa living
    b+=box(A.x+30,by+dy*0.62,90,70,40,C.woodL,C.woodF); // bed
    b+=box(cx+30,by-20,60,90,50,C.stoneD,C.stoneL); // kitchen counter
    b+=box(cx+60,by+dy*0.55,60,44,26,C.stoneL,'D8D0C0'); // tub
    // labels floating
    const tag=(x,y,t)=>`<text x="${x}" y="${y}" font-family="Georgia, serif" font-size="24" font-weight="bold" fill="${h(C.green)}" text-anchor="middle">${t}</text>`;
    b+=tag(A.x+90,by+60,'Living')+tag(cx+70,by+dy+58,'Dormitor')+tag(cx+90,by+58,'Bucătărie')+tag(x0+60,by+dy*0.5-40,'Baie');
    await render('section.png', W, Hh, b);
  }

  // ===== INTERIOR SCENES =====
  async function interior(name, kind){
    const W=760,Hh=560;
    const defs=`<linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${h(C.woodF)}"/><stop offset="1" stop-color="${h(C.wood)}"/></linearGradient>
    <radialGradient id="lamp" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="${h(C.glowSoft)}" stop-opacity="0.9"/><stop offset="1" stop-color="${h(C.glowSoft)}" stop-opacity="0"/></radialGradient>
    <linearGradient id="viewg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fb3c9"/><stop offset="1" stop-color="#6f9269"/></linearGradient>`;
    const floorY=Hh*0.72;
    let b=`<rect width="${W}" height="${Hh}" fill="${h(C.creamD)}"/>`; // back wall
    b+=`<rect x="0" y="0" width="${W}" height="${Hh*0.16}" fill="${h(C.wood)}" opacity="0.85"/>`; // ceiling beam band
    for(let i=0;i<6;i++) b+=`<rect x="${20+i*128}" y="0" width="18" height="${Hh*0.16}" fill="${h(C.woodD)}" opacity="0.6"/>`;
    b+=`<rect x="0" y="${floorY}" width="${W}" height="${Hh-floorY}" fill="url(#fl)"/>`;
    for(let i=1;i<8;i++) b+=`<line x1="0" y1="${floorY+i*((Hh-floorY)/8)}" x2="${W}" y2="${floorY+i*((Hh-floorY)/8)}" stroke="${h(C.woodD)}" stroke-width="1.5" opacity="0.3"/>`;
    // window with nature view
    const wx=W*0.62,wy=Hh*0.22,ww=W*0.3,wh=Hh*0.42;
    b+=`<rect x="${wx-8}" y="${wy-8}" width="${ww+16}" height="${wh+16}" fill="${h(C.woodD)}"/>`;
    b+=`<rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" fill="url(#viewg)"/>`;
    b+=pine(wx+ww*0.3,wy+wh*0.9,wh*0.5,'3f5a3c',0.9)+pine(wx+ww*0.62,wy+wh*0.95,wh*0.62,'34492f',0.9);
    b+=`<line x1="${wx+ww/2}" y1="${wy}" x2="${wx+ww/2}" y2="${wy+wh}" stroke="${h(C.woodD)}" stroke-width="6"/>`;
    b+=`<line x1="${wx}" y1="${wy+wh/2}" x2="${wx+ww}" y2="${wy+wh/2}" stroke="${h(C.woodD)}" stroke-width="6"/>`;
    if(kind==='living'){
      b+=`<circle cx="${W*0.24}" cy="${Hh*0.34}" r="90" fill="url(#lamp)"/>`;
      b+=`<rect x="${W*0.08}" y="${floorY-80}" width="240" height="80" rx="18" fill="${h(C.mossD)}"/>`; // sofa
      b+=`<rect x="${W*0.08}" y="${floorY-116}" width="240" height="40" rx="14" fill="${h(C.moss)}"/>`;
      b+=`<rect x="${W*0.18}" y="${floorY-6}" width="150" height="30" rx="6" fill="${h(C.woodD)}"/>`; // table
      b+=`<rect x="${W*0.02}" y="${floorY-150}" width="70" height="150" fill="${h(C.stoneD)}"/>`; // stove
      b+=`<rect x="${W*0.03}" y="${floorY-96}" width="48" height="40" fill="${h(C.glow)}"/>`;
    } else if(kind==='bed'){
      b+=`<circle cx="${W*0.2}" cy="${Hh*0.34}" r="70" fill="url(#lamp)"/>`;
      b+=`<rect x="${W*0.08}" y="${floorY-70}" width="300" height="70" rx="8" fill="${h(C.creamL)}"/>`; // bed
      b+=`<rect x="${W*0.08}" y="${floorY-150}" width="70" height="150" fill="${h(C.woodL)}"/>`; // headboard
      b+=`<rect x="${W*0.1}" y="${floorY-92}" width="120" height="30" rx="8" fill="${h(C.amber)}" opacity="0.5"/>`;
      b+=`<rect x="${W*0.44}" y="${floorY-56}" width="46" height="56" fill="${h(C.wood)}"/>`; // nightstand
      b+=`<circle cx="${W*0.44+23}" cy="${floorY-70}" r="16" fill="${h(C.glow)}"/>`;
    } else if(kind==='kitchen'){
      b+=`<circle cx="${W*0.28}" cy="${Hh*0.28}" r="70" fill="url(#lamp)"/>`;
      b+=`<rect x="0" y="${Hh*0.16}" width="${W*0.55}" height="${Hh*0.2}" fill="${h(C.woodL)}"/>`; // upper cabinets
      b+=`<rect x="${W*0.02}" y="${floorY-110}" width="${W*0.5}" height="30" fill="${h(C.stoneL)}"/>`; // counter
      b+=`<rect x="${W*0.02}" y="${floorY-80}" width="${W*0.5}" height="80" fill="${h(C.wood)}"/>`; // base
      for(let i=0;i<4;i++) b+=`<rect x="${W*0.02+8+i*(W*0.5/4)}" y="${floorY-70}" width="${W*0.5/4-14}" height="60" fill="none" stroke="${h(C.woodD)}" stroke-width="3"/>`;
      b+=`<circle cx="${W*0.28}" cy="${Hh*0.18}" r="10" fill="${h(C.glow)}"/><line x1="${W*0.28}" y1="0" x2="${W*0.28}" y2="${Hh*0.18}" stroke="${h(C.woodD)}" stroke-width="3"/>`;
    } else if(kind==='bath'){
      b+=`<circle cx="${W*0.24}" cy="${Hh*0.34}" r="70" fill="url(#lamp)"/>`;
      b+=`<rect x="${W*0.08}" y="${floorY-60}" width="200" height="60" rx="30" fill="${h(C.creamL)}"/>`; // tub
      b+=`<rect x="${W*0.08}" y="${floorY-74}" width="200" height="20" rx="10" fill="${h(C.stoneL)}"/>`;
      b+=`<rect x="${W*0.42}" y="${floorY-120}" width="120" height="50" fill="${h(C.wood)}"/>`; // vanity
      b+=`<rect x="${W*0.44}" y="${floorY-160}" width="80" height="40" rx="6" fill="${h(C.stoneL)}"/>`; // mirror
      b+=`<circle cx="${W*0.14}" cy="${floorY-30}" r="8" fill="${h(C.mossD)}"/>`;
    }
    // soft warm vignette
    b+=`<rect width="${W}" height="${Hh}" fill="#3a2a12" opacity="0.06"/>`;
    await render(name, W, Hh, b, defs);
  }
  await interior('int_living.png','living');
  await interior('int_bed.png','bed');
  await interior('int_kitchen.png','kitchen');
  await interior('int_bath.png','bath');

  // ===== MATERIAL SWATCHES =====
  async function swatch(name, draw){ const W=360,Hh=300; let b=`<rect width="${W}" height="${Hh}" rx="16" fill="${h(C.creamL)}"/>`; b+=draw(W,Hh); await render(name,W,Hh,b); }
  await swatch('mat_wood.png',(W,H)=>{let g=`<rect x="16" y="16" width="${W-32}" height="${H-32}" rx="10" fill="${h(C.woodL)}"/>`;
    for(let i=0;i<6;i++) g+=`<rect x="16" y="${16+i*((H-32)/6)}" width="${W-32}" height="${(H-32)/6-4}" fill="${h(C.wood)}" opacity="${0.25+0.08*(i%3)}"/>`;
    for(let i=0;i<6;i++) g+=`<path d="M16 ${30+i*((H-32)/6)} q ${W/2} 10 ${W-32} 0" stroke="${h(C.woodD)}" stroke-width="2" fill="none" opacity="0.4"/>`; return g;});
  await swatch('mat_stone.png',(W,H)=>{let g=`<rect x="16" y="16" width="${W-32}" height="${H-32}" rx="10" fill="${h(C.stone)}"/>`;
    const cols=[C.stoneD,C.stoneL,C.stone,'948A78']; let y=20;let r=0; while(y<H-40){let x=20;let bh=34+((r*13)%20); while(x<W-30){const bw=44+((x*7)%40); g+=`<rect x="${x}" y="${y}" width="${Math.min(bw,W-24-x)}" height="${bh}" rx="4" fill="${h(cols[(x+r)%4])}" stroke="${h(C.creamL)}" stroke-width="2"/>`; x+=bw+4;} y+=bh+4;r++;} return g;});
  await swatch('mat_roof.png',(W,H)=>{let g=`<rect x="16" y="16" width="${W-32}" height="${H-32}" rx="10" fill="${h(C.green)}"/>`;
    for(let row=0;row<7;row++){const y=24+row*((H-40)/7); for(let i=0;i<9;i++){const x=20+i*((W-40)/9)+(row%2?((W-40)/18):0); g+=`<rect x="${x}" y="${y}" width="${(W-40)/9-3}" height="${(H-40)/7-3}" rx="4" fill="${h(row%2?'2C4127':'1E2E1C')}"/>`;}} return g;});
  await swatch('mat_window.png',(W,H)=>{let g=`<rect x="16" y="16" width="${W-32}" height="${H-32}" rx="10" fill="${h(C.woodD)}"/>`;
    g+=`<rect x="34" y="34" width="${W-68}" height="${H-68}" fill="#9db9c4"/>`;
    g+=`<polygon points="40,${H-40} 120,40 190,40 60,${H-40}" fill="#ffffff" opacity="0.25"/>`;
    g+=`<line x1="${W/2}" y1="34" x2="${W/2}" y2="${H-34}" stroke="${h(C.woodD)}" stroke-width="10"/>`;
    g+=`<line x1="34" y1="${H/2}" x2="${W-34}" y2="${H/2}" stroke="${h(C.woodD)}" stroke-width="10"/>`; return g;});
  await swatch('mat_furniture.png',(W,H)=>{let g=`<rect x="16" y="16" width="${W-32}" height="${H-32}" rx="10" fill="${h(C.woodF)}"/>`;
    g+=`<rect x="80" y="120" width="200" height="90" rx="14" fill="${h(C.mossD)}"/>`;
    g+=`<rect x="80" y="80" width="200" height="50" rx="12" fill="${h(C.moss)}"/>`;
    g+=`<rect x="90" y="200" width="18" height="50" fill="${h(C.woodD)}"/><rect x="252" y="200" width="18" height="50" fill="${h(C.woodD)}"/>`; return g;});
  await swatch('mat_light.png',(W,H)=>{let g=`<rect x="16" y="16" width="${W-32}" height="${H-32}" rx="10" fill="${h(C.green)}"/>`;
    g+=`<defs><radialGradient id="gl" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="${h(C.glowSoft)}" stop-opacity="0.95"/><stop offset="1" stop-color="${h(C.glowSoft)}" stop-opacity="0"/></radialGradient></defs>`;
    g+=`<circle cx="${W/2}" cy="${H*0.55}" r="120" fill="url(#gl)"/>`;
    g+=`<line x1="${W/2}" y1="30" x2="${W/2}" y2="${H*0.36}" stroke="${h(C.woodF)}" stroke-width="4"/>`;
    g+=`<path d="M ${W/2-46} ${H*0.36} h 92 l -20 46 h -52 z" fill="${h(C.woodD)}"/>`;
    g+=`<circle cx="${W/2}" cy="${H*0.5}" r="22" fill="${h(C.glow)}"/>`; return g;});

  // ===== MODEL VARIANTS =====
  const models=[
    {n:'model_luna.png', o:{roof:'2E4636', roofSide:'1E2E1C', wall:C.woodL, wallSide:C.wood}},
    {n:'model_munte.png', o:{roof:'3A2E20', roofSide:'271F16', wall:C.wood, wallSide:C.woodD}},
    {n:'model_steluta.png', o:{roof:'5B6B4A', roofSide:'44503A', wall:C.woodF, wallSide:C.woodL}},
    {n:'model_soarele.png', o:{roof:C.amberD, roofSide:'7A5A22', wall:C.woodL, wallSide:C.wood}},
  ];
  for(const m of models){ const W=520,Hh=420;
    const defs=`<radialGradient id="mv" cx="0.5" cy="0.42" r="0.7"><stop offset="0" stop-color="${h(C.creamL)}"/><stop offset="1" stop-color="${h(C.creamD)}"/></radialGradient>`;
    let b=`<rect width="${W}" height="${Hh}" fill="url(#mv)"/>`;
    b+=pine(W*0.85,Hh*0.82,150,'4E6A42',0.4);
    b+=cabin(W*0.5,Hh*0.76,0.62,m.o);
    await render(m.n,W,Hh,b,defs);
  }

  console.log('ALL ASSETS DONE');
}
main().catch(e=>{console.error(e);process.exit(1);});
