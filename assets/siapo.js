/* Tusi Paʻia — siapo (tapa cloth) section backdrops
 * --------------------------------------------------------------------------
 * Adapted from the supplied "Siapo Backdrop": a cream, rust and ink tapa
 * cloth woven from Pacific motifs around a centre medallion, with a soft
 * drape. The wedding-backdrop page animated it full-screen with a names
 * entry and a drape toggle; for the site the cloth is an outstanding
 * *section background texture* instead:
 *
 *   - the cloth is woven once, off-screen, at 1920×1200 (the supplied
 *     build/draw code, unchanged apart from the tile size);
 *   - one draped frame is baked and cropped into four variants
 *     (main / left / right / centre medallion);
 *   - each variant is published as a CSS custom property
 *     (--siapo-main, --siapo-left, --siapo-right, --siapo-centre) that
 *     section rules layer under translucent surfaces, so typography
 *     always sits on a guaranteed-contrast panel while the cloth shows
 *     through at the edges.
 *
 * The Bible reader never loads this script and never receives a siapo
 * background. If the sprite cannot load, sections simply keep their
 * solid translucent surfaces.
 */
(() => {
  "use strict";
  const CREAM = "#e8d6ae", TAN = "#c49a62", RUST = "#7e3b1c", INK = "#1c120c";
  const T = 256, LOOP = 30, TAU = Math.PI * 2; // sprite sheet: 8×7 tiles of 256px
  const stage = document.createElement("canvas");
  const x = stage.getContext("2d");
  const img = new Image();
  const cloth = document.createElement("canvas"), g = cloth.getContext("2d");
  let W = 1920, H = 1200, med, drape = true;
  const names = "";
  let seed = 11; const R = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const spr = {};

function tint(i,col){const k=i+col;if(spr[k])return spr[k];const c=document.createElement('canvas');c.width=c.height=T;const q=c.getContext('2d');
 q.drawImage(img,(i%8)*T,(i/8|0)*T,T,T,0,0,T,T);q.globalCompositeOperation='source-in';q.fillStyle=col;q.fillRect(0,0,T,T);
 q.globalCompositeOperation='destination-out';for(let n=0;n<1100;n++){q.globalAlpha=.15+R()*.35;q.fillRect(R()*T,R()*T,1+R()*4,1+R()*2)}return spr[k]=c}
const put=(q,i,col,cx,cy,s,r=0)=>{q.save();q.translate(cx,cy);q.rotate(r);q.drawImage(tint(i,col),-s/2,-s/2,s,s);q.restore()};
const box=(X,Y,w,h,c)=>{g.fillStyle=c;g.fillRect(X,Y,w,h)};
function teeth(X,Y,len,h,ang,col){g.save();g.translate(X,Y);g.rotate(ang);const n=Math.max(1,Math.round(len/(h*1.2))),w=len/n;g.fillStyle=col;g.beginPath();for(let i=0;i<n;i++){g.moveTo(i*w,0);g.lineTo(i*w+w/2,h);g.lineTo(i*w+w,0)}g.fill();g.restore()}
function frame(X,Y,w,h,t,col){teeth(X,Y,w,t,0,col);teeth(X+w,Y,h,t,Math.PI/2,col);teeth(X+w,Y+h,w,t,Math.PI,col);teeth(X,Y+h,h,t,-Math.PI/2,col)}
function build(){
 seed=11;cloth.width=W;cloth.height=H;const S=Math.min(W,H),land=W>=H,f=S*.092,e=f*.26;
 box(0,0,W,H,INK);box(e,e,W-2*e,H-2*e,CREAM);frame(e,e,W-2*e,H-2*e,e*.8,INK);
 const a=e*1.9,fw=W-2*a,fh=H-2*a,nx=Math.round(fw/f),ny=Math.round(fh/f),cw=fw/nx,ch=fh/ny;
 const b=a+f,iw=W-2*b,ih=H-2*b;box(b-e*.3,b-e*.3,iw+e*.6,ih+e*.6,INK);box(b+e*.4,b+e*.4,iw-e*.8,ih-e*.8,TAN);frame(b+e*.4,b+e*.4,iw-e*.8,ih-e*.8,e*.7,INK);
 // mirrored panel grid
 const c=b+e*1.5,gw=W-2*c,gh=H-2*c,C=land?Math.max(5,Math.round(gw/(gh/3))|1):3,Rw=land?3:Math.max(5,Math.round(gh/(gw/3))|1),pw=gw/C,ph=gh/Rw,gap=S*.008;
 const used=new Set([3,36,44]),mrr=Math.min(gw*(land?.2:.43),gh*(land?.47:.27)),rounds=[3,5,0,6,2,4,1,7],squares=[12,13,15,14,10,11,16,17];
 for(let r=0;r<Rw;r++)for(let q=0;q<C;q++){const mx=Math.min(q,C-1-q),my=Math.min(r,Rw-1-r),X=c+q*pw+gap,Y=c+r*ph+gap,w=pw-gap*2,h=ph-gap*2,odd=(q+r)%2,k=mx+my*2,s=Math.min(w,h);
  const bg=odd?((mx+my)%2?RUST:INK):CREAM;box(X-gap*.5,Y-gap*.5,w+gap,h+gap,INK);box(X,Y,w,h,bg);
  const fg=odd?CREAM:INK,m=s*.055;g.strokeStyle=fg;g.lineWidth=s*.014;g.strokeRect(X+m,Y+m,w-2*m,h-2*m);frame(X+m,Y+m,w-2*m,h-2*m,s*.055,fg);
  [[0,0],[1,0],[1,1],[0,1]].forEach(([u,v],n)=>{g.save();g.translate(X+(u?w-s*.14:s*.14),Y+(v?h-s*.14:s*.14));g.rotate(n*Math.PI/2);g.fillStyle=odd?TAN:RUST;g.beginPath();g.moveTo(0,0);g.lineTo(s*.13,0);g.lineTo(0,s*.13);g.fill();g.restore()});
  const id=odd?rounds[k%8]:squares[k%8];if(Math.hypot(X+w/2-W/2,Y+h/2-H/2)>mrr)used.add(id);
  put(g,id,fg,X+w/2,Y+h/2,s*.74)}
 const rest=Array.from({length:56},(_,i)=>i).filter(i=>!used.has(i));
 const cells=[];

 for(let i=0;i<nx;i++)cells.push([i,0]);for(let j=1;j<ny;j++)cells.push([nx-1,j]);for(let i=nx-2;i>=0;i--)cells.push([i,ny-1]);for(let j=ny-2;j>0;j--)cells.push([0,j]);
 cells.forEach(([i,j],n)=>{const X=a+i*cw,Y=a+j*ch,d=n%2;box(X,Y,cw,ch,d?RUST:CREAM);box(X,Y,Math.max(2,f*.03),ch,INK);put(g,rest[n%rest.length],d?CREAM:INK,X+cw/2,Y+ch/2,Math.min(cw,ch)*.84)});
 // centre medallion
 const mr=Math.min(gw*(land?.2:.43),gh*(land?.47:.27));med={x:W/2,y:H/2,r:mr};
 const disc=(r,col)=>{g.fillStyle=col;g.beginPath();g.arc(W/2,H/2,r,0,TAU);g.fill()};
 g.save();g.shadowColor='#0009';g.shadowBlur=mr*.12;disc(mr,INK);g.restore();
 const ray=(r,h,n,col)=>{g.fillStyle=col;g.beginPath();for(let i=0;i<n;i++){const P=(a,rr)=>[W/2+Math.cos(a)*rr,H/2+Math.sin(a)*rr];g.moveTo(...P(TAU*i/n,r));g.lineTo(...P(TAU*(i+.5)/n,r-h));g.lineTo(...P(TAU*(i+1)/n,r))}g.fill()};
 disc(mr*.95,CREAM);ray(mr*.95,mr*.07,64,INK);disc(mr*.84,RUST);
 for(let i=0;i<16;i++){const an=TAU*i/16;put(g,i%2?44:36,CREAM,W/2+Math.cos(an)*mr*.73,H/2+Math.sin(an)*mr*.73,mr*.21,an+Math.PI/2)}
 disc(mr*.615,INK);disc(mr*.59,CREAM);ray(mr*.59,mr*.05,48,INK);
 // cloth: blotches, fibres, worn folds
 for(let i=0;i<260;i++){const X=R()*W,Y=R()*H,r=S*(.02+R()*.09),gr=g.createRadialGradient(X,Y,0,X,Y,r);gr.addColorStop(0,R()<.55?'rgba(110,62,22,.11)':'rgba(255,238,200,.09)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(X-r,Y-r,r*2,r*2)}
 for(let i=0;i<W*H/170;i++){g.fillStyle=R()<.5?'rgba(70,40,12,.13)':'rgba(255,244,214,.14)';g.fillRect(R()*W,R()*H,2+R()*(R()<.08?S*.03:5),1)}
 for(let i=1;i<6;i++){box(W*i/6,0,S*.002,H,'rgba(255,240,205,.10)');box(W*i/6+S*.002,0,S*.002,H,'rgba(40,20,5,.14)')}
}
function draw(t){const p=(t%LOOP)/LOOP;x.drawImage(cloth,0,0);
 const {x:cx,y:cy,r}=med;
 if(names){x.fillStyle=INK;x.textAlign='center';x.textBaseline='middle';const L=names.split('&').map(v=>v.trim()).filter(Boolean);if(L.length==2)L.splice(1,0,'&');let fs=r*.19;x.font=`${fs}px Georgia,serif`;const mw=Math.max(...L.map(v=>x.measureText(v).width));if(mw>r*.88){fs*=r*.88/mw;x.font=`${fs}px Georgia,serif`}L.forEach((v,i)=>x.fillText(v,cx,cy+(i-(L.length-1)/2)*fs*1.25))}
 else put(x,3,INK,cx,cy,r*.98,TAU*p/8);
 if(drape){const n=9,w=W/n;for(let i=0;i<n;i++){const o=Math.sin(TAU*(p*2+i/n))*w*.08,gr=x.createLinearGradient(i*w+o,0,(i+1)*w+o,0);gr.addColorStop(0,'rgba(25,10,0,.34)');gr.addColorStop(.3,'rgba(255,232,190,.10)');gr.addColorStop(.65,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(25,10,0,.34)');x.fillStyle=gr;x.fillRect(i*w+o-1,0,w+2,H)}}
 const sx=W*(-.5+2*p),li=x.createLinearGradient(sx-W*.3,0,sx+W*.3,H*.4);li.addColorStop(0,'rgba(255,200,120,0)');li.addColorStop(.5,'rgba(255,214,150,.20)');li.addColorStop(1,'rgba(255,200,120,0)');x.globalCompositeOperation='soft-light';x.fillStyle=li;x.fillRect(0,0,W,H);x.globalCompositeOperation='source-over';
 const v=x.createRadialGradient(W/2,H*.42,Math.min(W,H)*.35,W/2,H/2,Math.hypot(W,H)*.6);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(20,8,0,.42)');x.fillStyle=v;x.fillRect(0,0,W,H)}

  function cropURL(sx, sy, sw, sh) {
    const c = document.createElement("canvas");
    c.width = Math.round(sw); c.height = Math.round(sh);
    c.getContext("2d").drawImage(stage, sx, sy, sw, sh, 0, 0, c.width, c.height);
    try { return c.toDataURL("image/webp", 0.82); }
    catch { return c.toDataURL("image/png"); }
  }

  function publish() {
    stage.width = W; stage.height = H;
    draw(LOOP * 0.12); // one draped frame, baked as a still texture
    const side = Math.min(W, H);
    const root = document.documentElement.style;
    root.setProperty("--siapo-main", `url("${cropURL(0, 0, W, H)}")`);
    root.setProperty("--siapo-left", `url("${cropURL(0, 0, W * .62, H)}")`);
    root.setProperty("--siapo-right", `url("${cropURL(W * .38, 0, W * .62, H)}")`);
    root.setProperty("--siapo-centre", `url("${cropURL((W - side) / 2, (H - side) / 2, side, side)}")`);
    document.body.classList.add("siapo-ready");
  }

  img.onload = () => { build(); publish(); };
  img.onerror = () => { /* sections keep their solid surfaces */ };
  const sprite = document.currentScript
    ? new URL("./siapo/siapo-sprite.webp", document.currentScript.src).href
    : "assets/siapo/siapo-sprite.webp";
  img.src = sprite;
})();
