/* Tusi Paʻia — fale motion wallpaper (site backdrop)
 * --------------------------------------------------------------------------
 * Adapted from the supplied "Fale night and day" motion wallpaper: a Samoan
 * fale whose sky follows the real sun over the Gold Coast, with passing
 * showers, drifting mist and (at night) candlelit story silhouettes inside.
 * It is the main-page backdrop, on loop. The original control bar (sky and
 * rain pickers, time scrubber, lightning/star/zoom/full-screen buttons and
 * the screen wake-lock) is removed for site use:
 *
 *   - sky is fixed to Gold Coast time (Queensland has no daylight saving,
 *     so a fixed UTC+10 offset is exact);
 *   - rain cycles gently as passing showers instead of a constant storm;
 *   - the camera stays wide and only the cloud-flash of lightning remains;
 *   - `prefers-reduced-motion` renders a single still frame, and the
 *     on-page "Pause motion" toggle freezes the loop on demand.
 *
 * Textures live in assets/wallpaper/. The shaders are the supplied originals.
 */
(() => {
  "use strict";
  const cv = document.getElementById("fale-backdrop");
  if (!cv) return;

  const SRC = {
    photo: "assets/wallpaper/photo.webp",
    sky: "assets/wallpaper/sky.jpg",
    mask: "assets/wallpaper/mask.png",
    solid: "assets/wallpaper/solid.png",
    pola: "assets/wallpaper/pola.webp",
    story: "assets/wallpaper/story.webp",
    nets: "assets/wallpaper/nets.webp"
  };
  const PLACE = { lat: -28.0167, lon: 153.4, tz: 10 }; // Gold Coast, Queensland
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let paused = reduced;

  const VS = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;
  const FS = `precision highp float;
uniform sampler2D photo,sky,mask,solid;uniform vec2 res;uniform float t,alt,rain,wet,flash,boltA,brk,lower;uniform sampler2D pola,story,nets,bolt;uniform vec3 cam,met;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+11.7;a*=.5;}return v;}
const vec2 S=vec2(1060.,648.);
void main(){
 vec2 fc=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y);
 vec2 px=cam.xy+(fc-res*.5)/cam.z;vec2 uv=px/S;
 vec3 m0=texture2D(mask,uv).rgb;
 // wind: slow gusts, stronger in rain
 float sw=texture2D(mask,uv).g;
 vec3 c=texture2D(photo,uv).rgb;
 float skyA=m0.r;
 float day=smoothstep(-7.,9.,alt);
 float gold=exp(-pow((alt-2.)/7.,2.));
 float night=1.-smoothstep(-10.,1.,alt);
 float over=clamp(rain*1.3,0.,1.);
 // sky: the photo's own clouds, drifting
 float dx=t*.0022;vec2 su=uv+vec2(dx,0.);
 su.x=1.-abs(mod(su.x,2.)-1.);
 
 vec3 sd=texture2D(sky,su).rgb;
 float cl=fbm(vec2(px.x*.0045+t*.012,px.y*.011));
 float cl2=fbm(vec2(px.x*.011+t*.026,px.y*.022+7.));
 sd=mix(sd,vec3(.93,.94,.96),smoothstep(.55,.85,cl)*.45);
 vec3 storm=mix(vec3(.27,.31,.36),vec3(.66,.69,.72),smoothstep(.25,.8,cl*.7+cl2*.4));
 sd=mix(sd,storm,over*.92);
 float hz=smoothstep(0.,400.,px.y);
 sd=mix(sd,sd*mix(vec3(.62,.55,.82),vec3(1.35,.78,.46),hz),gold*(1.-over*.7));
 vec3 sn=mix(vec3(.012,.022,.055),vec3(.05,.085,.15),hz);
 vec2 sg=floor(px*.8);float st=step(.996,h(sg))*smoothstep(.45,0.,length(fract(px*.8)-.5));
 sn+=st*(.55+.45*sin(t*1.3+h(sg+3.)*40.))*(1.-smoothstep(.4,.65,cl))*(1.-over);
 vec2 mp=vec2(935.,95.);float md=length(px-mp);
 float moon=smoothstep(17.,15.5,md)*(.82+.25*fbm(px*.16));
 sn+=(vec3(.93,.95,1.)*moon+vec3(.22,.28,.4)*exp(-md/55.)*.6)*(1.-over*.8);
 sn=mix(sn,vec3(.11,.14,.2),smoothstep(.45,.8,cl)*(.45+over*.3));
 float nt=1.-day;
 sn=mix(sn,sn*.55+vec3(.045,.055,.08)*smoothstep(.3,.85,cl*.6+cl2*.5),over*.85);
 // a break in the cloud where stars and the comet show
 float gap=brk*exp(-pow(length((px-vec2(290.,105.))*vec2(1.,1.6))/(120.+90.*cl2),2.));
 vec3 clear=vec3(.012,.024,.058)+st*(.6+.4*sin(t*1.3+h(sg+3.)*40.));
 sn=mix(sn,clear,gap*over);
 vec2 cd=px-vec2(262.,128.);vec2 ax=normalize(vec2(1.,-.55));
 float al_=dot(cd,ax),ac=dot(cd,vec2(-ax.y,ax.x));
 float tail=step(0.,al_)*exp(-al_/55.)*exp(-ac*ac/(3.+al_*al_*.018))*(.8+.2*n(vec2(al_*.08,ac*.3)));
 float head=exp(-dot(cd,cd)/5.)+.35*exp(-dot(cd,cd)/60.);
 sn+=(vec3(.62,.75,.95)*tail*.38+vec3(.93,.96,1.)*head*.6)*max(1.-over,gap);
 // shooting star
 if(met.z>0.&&met.z<1.){vec2 dir=normalize(vec2(1.,.42));vec2 hp=met.xy+dir*met.z*270.;vec2 r=px-hp;
  float back=-dot(r,dir),side=dot(r,vec2(-dir.y,dir.x));
  float tr=step(0.,back)*exp(-back/38.)*exp(-side*side/.9)+exp(-dot(r,r)/5.);
  sn+=vec3(.9,.95,1.)*tr*sin(met.z*3.14159)*1.5;}
 // lightning lights the cloud from inside
 sn+=flash*vec3(.5,.56,.8)*(.2+smoothstep(.3,.8,cl*.6+cl2*.5));
 sd+=flash*vec3(.25,.27,.35);
 vec3 bt=texture2D(bolt,uv).rgb;
 sn+=bt*boltA*1.5;sd+=bt*boltA;
 vec3 skyc=mix(sn,sd,day);
 // land: grade by sun height
 float L=dot(c,vec3(.3,.59,.11));
 vec3 ld=c;
 ld=mix(ld,mix(vec3(L),ld,.72)*vec3(.74,.79,.85)+.025,over);
 ld*=mix(vec3(1.),vec3(1.16,.88,.66),gold*(1.-over*.6));
 vec3 ln=mix(vec3(L),c,.35)*vec3(.13,.19,.31)+vec3(.004,.008,.018);
 vec3 land=mix(ln,ld,day);
 // wet surfaces darken and shine
 float solidA=texture2D(solid,uv).r;
 land*=1.-wet*.12*(solidA+m0.b);
 float gl=smoothstep(.62,.95,n(px*vec2(.11,.55)+vec2(t*.25,0.)))*m0.b*wet;
 land+=gl*mix(vec3(.05,.07,.11),vec3(.16,.19,.22),day)*(.3+L);
 // lamps inside the fale and in the house behind
 float lamp=1.-smoothstep(-6.,2.,alt);
 float fl=1.+.035*sin(t*7.)*n(vec2(t*3.,1.))+.02*sin(t*2.1);
 float inside=smoothstep(381.,408.,px.y)*smoothstep(508.,488.,px.y)*smoothstep(300.,322.,px.x)*smoothstep(890.,860.,px.x);
 float f1=.94+.06*n(vec2(t*5.,1.)),f2=.94+.06*n(vec2(t*6.,5.)),f3=.94+.06*n(vec2(t*4.3,9.));
 float g1=exp(-length((px-vec2(678.,470.))*vec2(1.,1.5))/52.)*f1,g2=exp(-length((px-vec2(765.,470.))*vec2(1.,1.5))/55.)*f2,g3=exp(-length((px-vec2(820.,470.))*vec2(1.,1.5))/48.)*f3;
 float lg=(g1+g2+g3)*.58;
 float openSide=smoothstep(590.,620.,px.x);
 land+=lamp*inside*openSide*(c*vec3(2.1,1.15,.45)+vec3(.04,.018,0.))*lg;
 float spill=exp(-length((px-vec2(745.,505.))*vec2(.6,2.4))/55.);
 land+=lamp*c*vec3(1.,.55,.22)*spill*.42*f1;
 // lightning on the garden
 land+=flash*(c*vec3(.55,.65,.9)+vec3(.02,.025,.045));
 vec2 q=px-vec2(80.,0.);
 float win=step(163.,q.x)*step(q.x,199.)*step(445.,q.y)*step(q.y,479.)*(1.-smoothstep(.0,.3,sw));
 win*=1.-.6*max(step(abs(q.x-181.),1.2),step(abs(q.y-457.),1.));
 land+=lamp*win*vec3(.85,.55,.2)*(1.-L*.8)*(1.-smoothstep(.18,.45,L));
 float seeA=texture2D(solid,uv).g;
 vec3 beyond=vec3(L)*vec3(.028,.048,.09)+vec3(.004,.007,.016);
 land=mix(land,beyond+gl*vec3(.0),seeA*(1.-smoothstep(-6.,6.,alt)));
 vec3 col=mix(land,skyc,skyA);
 // rain haze on the distance
 vec3 haze=mix(vec3(.05,.07,.11),vec3(.62,.67,.71),day);
 col=mix(col,haze,rain*.2*(1.-solidA)*smoothstep(600.,250.,px.y));
 // behind the posts: the warm haze of candlelight
 vec2 src=px-vec2(80.,0.);
 col+=lamp*seeA*openSide*vec3(.15,.068,.022)*lg;
 // story scene: children under mosquito nets, storyteller, candles
 vec2 su2=(src-vec2(528.,396.))/vec2(264.,108.);
 if(su2.x>0.&&su2.x<1.&&su2.y>0.&&su2.y<1.){
  float show=1.-smoothstep(-5.,3.,alt);
  // the storyteller's head and hand move a little as she speaks
  float tell=smoothstep(.56,.62,su2.x)*smoothstep(.78,.7,su2.x)*smoothstep(.72,.45,su2.y);
  vec2 mv=vec2(sin(t*1.7)+.5*sin(t*3.1),.4*sin(t*2.2))*tell*.0035;
  // candle glow that the silhouettes sit against
  float back=exp(-length((src-vec2(567.,468.))*vec2(1.,1.5))/19.)+exp(-length((src-vec2(638.,468.))*vec2(1.,1.5))/18.)+.8*exp(-length((src-vec2(690.,470.))*vec2(1.,1.4))/22.);
  col+=show*vec3(.5,.25,.085)*back*f1;
  vec4 s=texture2D(story,su2+mv);
  vec3 sc3=s.rgb*(.7+.5*lg)+flash*.08;
  col=mix(col,sc3,s.a*show);
  vec4 nn=texture2D(nets,su2+vec2(sin(t*.8+src.y*.08)*.0018*(su2.y-.3),0.));
  vec3 nc=nn.rgb*(vec3(.82,.55,.3)*(.3+back*.62)*f2+flash*.5);
  col=mix(col,nc,nn.a*show);
  for(int i=0;i<3;i++){
   vec2 cp=i==0?vec2(678.,481.):i==1?vec2(688.,483.):vec2(742.,479.);
   float fk=n(vec2(t*9.,float(i)*4.));
   vec2 d=src-cp-vec2((fk-.5)*1.1*step(src.y,cp.y),0.);
   float flame=smoothstep(1.,.45,length(d*vec2(.85,.36+.08*fk)));
   col+=show*(vec3(.95,.74,.4)*flame*.85+vec3(1.,.5,.14)*exp(-dot(d,d)/20.)*.28*(.9+.2*fk));
  }
 }
 // pola blinds, lowered on the weather side
 vec2 pu=(src-vec2(228.,396.))/vec2(304.,108.);
 if(pu.x>0.&&pu.x<1.&&pu.y>0.&&pu.y<1.&&src.y<410.+lower*92.){
  float sw2=sin(t*1.9+src.x*.045)*.0035*(pu.y-.1)*(.3+rain);
  vec4 pl=texture2D(pola,pu+vec2(sw2,0.));
  float pL=dot(pl.rgb,vec3(.3,.59,.11));
  vec3 pc=mix(vec3(pL)*vec3(.14,.19,.3),pl.rgb*(1.-wet*.18),day);
  pc*=mix(vec3(1.),vec3(1.15,.88,.66),gold*(1.-over*.6));
  pc+=flash*pl.rgb*vec3(.6,.7,.95);
  // candlelight from the open side catches the inner edge
  pc+=lamp*pl.rgb*vec3(1.,.5,.18)*exp(-max(600.-px.x,0.)/45.)*.34*f1;
  col=mix(col,pc,pl.a);
 }
 // drifting mist after rain
 float mist=fbm(vec2(px.x*.006-t*.025,px.y*.018));
 col=mix(col,haze,smoothstep(.45,.8,mist)*exp(-pow((px.y-500.)/55.,2.))*(.08+wet*.14)*(1.-solidA*.7));
 // vignette and film grain
 vec2 v=fc/res-.5;col*=1.-dot(v,v)*(.28+night*.25);
 col+=(h(fc+fract(t))-.5)*.014;
 gl_FragColor=vec4(col,1.);
}`;
  const RV = `precision highp float;
attribute vec4 a;uniform vec2 res;uniform vec3 cam;uniform float t,rain,wet,alt;
varying vec2 q,px;varying float al,far,len,wid;
float h(float n){return fract(sin(n*12.9898)*43758.5453);}
float eave(float x){if(x<260.)return mix(394.,404.,(x-185.)/75.);if(x<450.)return 402.;if(x<660.)return mix(403.,392.,(x-450.)/210.);return mix(392.,388.,(x-660.)/175.);}
void main(){
 float id=a.x,ly=a.y;vec2 pos,dir;float wind=-.11-.035*sin(t*.23)-.025*sin(t*.71)-.14*max(rain-.6,0.);far=0.;
 if(ly<2.5){
  float sp=ly<.5?430.:ly<1.5?720.:1150.;
  len=ly<.5?10.:ly<1.5?22.:52.;wid=ly<.5?.55:ly<1.5?.75:2.1;al=ly<.5?.22:ly<1.5?.27:.1;
  float v=.8+.4*h(id+.3);len*=v*(.7+.6*h(id+.7));
  float k=t*sp*v/820.+h(id);float cy=floor(k),f=fract(k);
  float x=h(id*1.37+cy*.731)*1200.-20.;pos=vec2(x,f*820.-90.);pos.x+=wind*pos.y;
  float ground=ly<.5?470.+90.*h(id+cy):ly<1.5?520.+130.*h(id+cy):900.;
  al*=step(pos.y,ground)*step(h(id+5.),.35+.65*rain)*smoothstep(0.,.12,rain)*(.5+.5*h(id+cy*3.1));
  far=step(ly,.5);dir=normalize(vec2(wind,1.));
 }else if(ly<3.5){ // splash flecks
  float k=t*(2.6+h(id))+h(id+2.);float cy=floor(k),f=fract(k);
  float gy=545.+100.*h(id*2.1+cy);vec2 c=vec2(h(id+cy*.37)*1060.,gy);
  float side=h(id+cy*1.9)-.5;
  pos=c+vec2(side*9.*f,-18.*f*(1.-f)*(.5+h(id+cy)));
  dir=vec2(0.,1.);len=1.6;wid=.75;al=.55*(1.-f)*rain*step(f,.6);far=2.;
 }else{ // beads falling off the thatch
  float x=190.+mod(id*37.7,640.)+h(id)*6.;float per=1.3+2.6*h(id+1.);
  float k=fract(t/per+h(id+2.));float fall=clamp((k-.6)/.4,0.,1.);
  float y0=eave(x)+1.;pos=vec2(x+80.,y0+fall*fall*(502.-y0));
  dir=vec2(0.,1.);len=2.2+fall*7.;wid=.8;al=wet*.7*smoothstep(.15,.6,k)*step(fall,.98);
 }
 vec2 nrm=vec2(-dir.y,dir.x);
 vec2 p=pos+dir*(a.w-.5)*len+nrm*a.z*wid;
 q=vec2(a.z,a.w);px=p;
 vec2 sp2=(p-cam.xy)*cam.z/res*2.;gl_Position=vec4(sp2.x,-sp2.y,0.,1.);
}`;
  const RF = `precision highp float;uniform sampler2D mask,solid;uniform float t,alt,flash;
varying vec2 q,px;varying float al,far,len,wid;
void main(){
 vec2 uv=px/vec2(1060.,648.);
 float day=smoothstep(-7.,9.,alt),lamp=1.-smoothstep(-6.,2.,alt);
 float along=smoothstep(0.,.55,q.y)*smoothstep(1.,.82,q.y);
 float a=al*exp(-q.x*q.x*3.2)*along;
 if(far>.5&&far<1.5)a*=1.-texture2D(solid,uv).r;
 if(far>1.5)a*=texture2D(mask,uv).b;
 // at night rain only really shows where lamp light catches it
 float g=0.;
 float openX=smoothstep(590.,630.,px.x);
 g+=.55*openX*exp(-length((px-vec2(678.,478.))*vec2(1.,1.4))/38.);
 g+=.55*openX*exp(-length((px-vec2(765.,478.))*vec2(1.,1.4))/40.);
 g+=.4*openX*exp(-length((px-vec2(820.,478.))*vec2(1.,1.4))/34.);
 g+=.8*exp(-length(px-vec2(180.,465.))/35.);
 g*=lamp;
 vec3 c=mix(vec3(.42,.5,.64),vec3(.84,.87,.9),day);
 c=mix(c,vec3(1.,.76,.46),clamp(g*1.6,0.,1.));
 a*=mix(.48,1.,day)+g*2.2+flash*2.5;
 a=clamp(a,0.,.75);
 gl_FragColor=vec4(c*a,a);
}`;

  /* Sun altitude (degrees) for the fixed place, right now. */
  function sunAlt() {
    const d = new Date();
    const n = d.getTime() / 86400000 - 10957.5, R = Math.PI / 180;
    const L = (280.46 + .9856474 * n) % 360, g = (357.528 + .9856003 * n) % 360 * R;
    const l = (L + 1.915 * Math.sin(g) + .02 * Math.sin(2 * g)) * R, e = 23.439 * R;
    const ra = Math.atan2(Math.cos(e) * Math.sin(l), Math.cos(l)), dec = Math.asin(Math.sin(e) * Math.sin(l));
    const H = ((280.46061837 + 360.98564736629 * n + PLACE.lon) % 360) * R - ra;
    return Math.asin(Math.sin(PLACE.lat * R) * Math.sin(dec) + Math.cos(PLACE.lat * R) * Math.cos(dec) * Math.cos(H)) / R;
  }

  const gl = cv.getContext("webgl", { antialias: false, preserveDrawingBuffer: false, powerPreference: "low-power" });
  const unavailable = () => { cv.hidden = true; document.body.classList.add("backdrop-unavailable"); };
  if (!gl) { unavailable(); return; }

  const load = s => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = s; });

  (async () => {
    const prog = (v, f) => {
      const p = gl.createProgram();
      for (const [ty, src] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) {
        const s = gl.createShader(ty); gl.shaderSource(s, src); gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s));
        gl.attachShader(p, s);
      }
      gl.linkProgram(p);
      return gl.getProgramParameter(p, gl.LINK_STATUS) ? p : null;
    };
    const pr = prog(VS, FS), rp = prog(RV, RF);
    if (!pr || !rp) { unavailable(); return; }
    gl.useProgram(pr);

    const quad = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(pr, "p");
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);

    try {
      const names = ["photo", "sky", "mask", "solid", "pola", "story", "nets"];
      const imgs = await Promise.all(names.map(k => load(SRC[k])));
      imgs.forEach((im, i) => {
        gl.activeTexture(gl.TEXTURE0 + i);
        gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
        for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
        const fm = i > 3 ? gl.RGBA : gl.RGB;
        gl.texImage2D(gl.TEXTURE_2D, 0, fm, fm, gl.UNSIGNED_BYTE, im);
        gl.uniform1i(gl.getUniformLocation(pr, names[i]), i);
      });
    } catch { unavailable(); return; }

    const counts = [2400, 900, 110, 520, 58], verts = [];
    let n = 0;
    counts.forEach((c, ly) => { for (let i = 0; i < c; i++, n++) for (const [x, y] of [[-1, 0], [1, 0], [-1, 1], [-1, 1], [1, 0], [1, 1]]) verts.push(ly === 4 ? i : (n * .6180339) % 97, ly, x, y); });
    const rb = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, rb);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW);
    const ra = gl.getAttribLocation(rp, "a"), R = Object.fromEntries(["res", "cam", "t", "alt", "rain", "wet", "flash", "mask", "solid"].map(k => [k, gl.getUniformLocation(rp, k)]));
    const U = Object.fromEntries(["res", "t", "alt", "rain", "wet", "cam", "met", "flash", "boltA", "brk", "lower"].map(k => [k, gl.getUniformLocation(pr, k)]));

    let last = 0, rain = null, wet = 0, alt = null, t0 = performance.now(), rafId = null, frozenT = 0;
    let strikeAt = -9, nextStrike = 4, metAt = -9, nextMet = 7, met = [600, 60];
    const env = aa => aa < 0 || aa > 1.1 ? 0 : Math.min(1, .55 * Math.exp(-aa * 22) + (aa > .16 ? Math.exp(-(aa - .16) * 14) : 0) + (aa > .42 ? .6 * Math.exp(-(aa - .42) * 6) : 0));

    function render(now, t) {
      const dt = Math.min(Math.max((now - last) / 1000, 0), .1); last = now;
      /* Passing showers: rain, ease off, clear, return (~7 min a cycle),
         softened for a backdrop that sits behind reading content. */
      const c = (t / 420) % 1, sm = (aa, b, x) => { const k = Math.min(Math.max((x - aa) / (b - aa), 0), 1); return k * k * (3 - 2 * k); };
      const want = .5 * (.65 * (1 - sm(.35, .5, c)) + .65 * sm(.8, .92, c) + .25);
      if (rain === null) { rain = want; wet = want > 0 ? 1 : 0; }
      rain += (want - rain) * Math.min(dt * .8, 1);
      wet += ((rain > .05 ? 1 : 0) - wet) * dt * (rain > .05 ? .15 : .012);
      const target = sunAlt();
      alt = alt === null ? target : alt + (target - alt) * Math.min(dt * 3, 1);
      /* Size from the canvas itself (it now sits in a hero media panel,
         not fullscreen); fall back to the viewport before first layout. */
      const vw = cv.clientWidth || innerWidth, vh = cv.clientHeight || innerHeight;
      const dpr = Math.min(devicePixelRatio || 1, 2), k = Math.min(1, 2560 / (vw * dpr));
      const w = Math.round(vw * dpr * k), h = Math.round(vh * dpr * k);
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); }
      if (t > nextStrike && rain > .55) { strikeAt = t; nextStrike = t + 14 + Math.random() * 20; }
      if (alt < -6 && t > nextMet) { metAt = t; met = [120 + Math.random() * 130, 30 + Math.random() * 50]; if (Math.random() < .4) met = [760 + Math.random() * 60, 30 + Math.random() * 60]; nextMet = t + 25 + Math.random() * 35; }
      const fa = env(t - strikeAt) * (reduced ? .25 : 1), mp = (t - metAt) / 1.1;
      const brk = Math.max(Math.min(Math.max(Math.sin(t / 14 + .9) * 2, 0), 1), t - metAt < 3 ? 1 : 0);
      const lower = Math.max(Math.min(rain * 3, 1), alt < 0 ? 1 : 0);
      const s0 = Math.max(w / 1060, h / 648), cam = [((1060 * s0 - w) * .5 + w / 2) / s0, ((648 * s0 - h) * .35 + h / 2) / s0, s0];
      gl.uniform3f(U.cam, ...cam); gl.uniform3f(U.met, met[0], met[1], mp); gl.uniform1f(U.flash, fa); gl.uniform1f(U.boltA, 0); gl.uniform1f(U.brk, brk); gl.uniform1f(U.lower, lower);
      gl.uniform2f(U.res, w, h); gl.uniform1f(U.t, t % 3600); gl.uniform1f(U.alt, alt); gl.uniform1f(U.rain, rain); gl.uniform1f(U.wet, Math.min(wet, 1));
      gl.disable(gl.BLEND); gl.disableVertexAttribArray(ra); gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.useProgram(rp); gl.disableVertexAttribArray(a); gl.bindBuffer(gl.ARRAY_BUFFER, rb); gl.enableVertexAttribArray(ra); gl.vertexAttribPointer(ra, 4, gl.FLOAT, false, 0, 0);
      gl.uniform2f(R.res, w, h); gl.uniform3f(R.cam, ...cam); gl.uniform1f(R.flash, fa); gl.uniform1f(R.t, t % 3600); gl.uniform1f(R.alt, alt); gl.uniform1f(R.rain, rain); gl.uniform1f(R.wet, Math.min(wet, 1)); gl.uniform1i(R.mask, 2); gl.uniform1i(R.solid, 3);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.drawArrays(gl.TRIANGLES, 0, verts.length / 4); gl.useProgram(pr);
    }

    function tick(now) {
      rafId = null;
      if (paused) return;
      if (now - last < 32) { rafId = requestAnimationFrame(tick); return; } // ~30fps is plenty behind content
      frozenT = (now - t0) / 1000;
      render(now, frozenT);
      rafId = requestAnimationFrame(tick);
    }

    const toggle = document.getElementById("backdropToggle");
    function syncToggle() {
      if (!toggle) return;
      toggle.setAttribute("aria-pressed", String(paused));
      const label = toggle.querySelector("[data-backdrop-label]");
      if (!label) return;
      const sm = document.documentElement.lang === "sm";
      label.textContent = paused
        ? (sm ? "Amata le gaioiga" : "Play motion")
        : (sm ? "Tāofi le gaioiga" : "Pause motion");
    }
    document.addEventListener("tp:language", syncToggle);
    function setPaused(value) {
      const next = Boolean(value);
      if (next === paused) return;
      paused = next;
      syncToggle();
      if (paused) {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = null;
      } else {
        t0 = performance.now() - frozenT * 1000;
        last = 0;
        if (!rafId) rafId = requestAnimationFrame(tick);
      }
    }
    if (toggle) toggle.addEventListener("click", () => setPaused(!paused));
    syncToggle();

    window.TPBackdrop = { setPaused, get paused() { return paused; } };
    document.body.classList.add("backdrop-ready");
    if (paused) { render(performance.now(), 0); }        // one still frame
    else { rafId = requestAnimationFrame(tick); }        // the loop
  })();
})();
